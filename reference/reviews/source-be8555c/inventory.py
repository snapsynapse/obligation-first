"""Offline MR-SOURCE triage. Reads pinned Git objects and prints counts only."""
import hashlib
import json
import subprocess
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

owners = [
    ("every-ai-law", "docs/", "c81a3b62ff619077700f13fa92dd7d24b1958212", 753),
    ("publedge", "docs/", "e07a0713937e00da7b6ac7b1866424fd37f4467f", 130),
    ("ai-incident-law", "", "ab9e81a184167f477ac93bb6d87d184563aeedb1", 360),
]


class PageText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)


def inventory(owner, prefix, revision, expected):
    root = Path(__file__).resolve().parents[4] / owner

    def read(path):
        return subprocess.check_output(["git", "-C", root, "show", revision + ":" + path])

    api = prefix + "api/v1/of/"
    index = json.loads(read(api + "index.json"))
    rows = []
    for kind, file in index["files"].items():
        group = json.loads(read(api + file))[kind]
        assert len(group) == index["counts"][kind]
        rows.extend(group)
    assert len(rows) == len({r["@id"] for r in rows}) == expected
    active = [r for r in rows if r["@type"] != "of:Tombstone"]
    legacy = [r for r in active if r.get("admission_status") == "legacy-unreviewed"]
    reviewed = [r for r in active if r.get("admission_status") == "source-consistency-reviewed-changes"]
    assert len(active) == len(legacy) + len(reviewed)
    sources = Counter(r["source"] for r in active if r.get("source"))
    missing = Counter(str(r["@type"]) for r in active if not r.get("source"))
    print(owner, "active", len(active), "retired", len(rows) - len(active),
          "reviewed changes", len(reviewed), "legacy", len(legacy),
          "legacy with verified", sum(bool(r.get("verified")) for r in legacy))
    print("source values", len(sources), "shared", sum(n > 1 for n in sources.values()),
          "max records per value", max(sources.values()), "missing", dict(missing))
    terms = [r for r in active if "of:Term" in (r["@type"] if isinstance(r["@type"], list) else [r["@type"]])]
    forms = Counter(("text" in r, "summary" in r) for r in terms)
    print("Terms", len(terms), "text only", forms[True, False], "summary only", forms[False, True],
          "both", forms[True, True], "non-Term text", sum("text" in r for r in active) - sum("text" in r for r in terms))
    if owner == "ai-incident-law":
        allegations = [r for r in active if r["@type"] == "of:Allegation"]
        records = json.loads(read("data/data.json"))["datasets"]["included"]["records"]
        native = {r["error_id"]: r for r in records}
        assert len(native) == len(records)
        matches = sum(r["text"] == native[r["ai_incident_law_record_id"]]["error_description"]
                      for r in allegations)
        sample, = (r for r in allegations if r["ai_incident_law_record_id"] == "AIEL-2024-001")
        retained = read("data/admission/raw/aiel-2024-001/bccrt-final-decision.txt").decode()
        contiguous = " ".join(sample["text"].split()) in " ".join(retained.split())
        print("Allegations", len(allegations), "matching native description", matches,
              "with summary", sum("summary" in r for r in allegations),
              "AIEL-2024-001 contiguous match in retained decision", contiguous)
    if owner == "publedge":
        draft, = (r for r in terms if "text" in r)
        native = "data/examples/instruments/us-ut-oaip-jia-2026-001.md"
        assert draft["pub:source_file"] == native and draft["lifecycle_status"] == "draft"
        assert draft["source"] == "https://publedge.org/us/utah/oaip/jia/2026-001/"
        lines = read(native).decode().splitlines()
        assert json.loads(lines[32].strip().removeprefix("text: ")) == draft["text"]
        page = PageText()
        page.feed(read("docs/us/utah/oaip/jia/2026-001/index.html").decode())
        page.close()
        match = " ".join(draft["text"].split()) in " ".join("".join(page.parts).split())
        print("draft native line 33 matched, contiguous text in pinned HTML character data", match)
    generic = [r for r in active if r["@type"] == "of:Obligation"]
    fields = ("created_by", "duty_holder_roles", "source_locator", "isCategorizedBy")
    print("generic Obligations", len(generic),
          "with all four review fields", sum(all(r.get(k) for k in fields) for r in generic),
          "admission", dict(Counter(r["admission_status"] for r in generic)))
    categorized = [r for r in active if r.get("isCategorizedBy")]
    groups = {}
    for row in categorized:
        term, = row["created_by"]
        groups.setdefault(term, []).append(row)
    shared = [group for group in groups.values() if len(group) > 1]
    metadata = {"@id", "eal:id", "title", "isCategorizedBy", "eal:category_id",
                "eal:group", "eal:search_terms"}
    for group in shared:
        assert len({tuple(r["isCategorizedBy"]) for r in group}) == len(group)
        common = [{k: v for k, v in r.items() if k not in metadata} for r in group]
        assert all(item == common[0] for item in common)
    print("categorized records", len(categorized), "Terms", len(groups),
          "records per Term", dict(Counter(map(len, groups.values()))),
          "shared Terms with matching non-category fields", len(shared))
    authorities = [r for r in active if r["@type"] == "of:Authority"]
    print("authorities", len(authorities), "jurisdiction", sum(bool(r.get("jurisdiction")) for r in authorities),
          "basis", sum(bool(r.get("authority_basis")) for r in authorities))
    print("authority projection basis", dict(Counter(r["projection_basis"] for r in authorities)))
    if owner != "every-ai-law":
        return

    # Trace one field to a retained passage. No interpretation or source renewal.
    native = "data/instruments/utah-sb149.md"
    packets = json.loads(read("data/admission/receipts.json"))["records"]
    traced = Counter()
    for row in authorities:
        if row.get("source"):
            continue
        path = row["eal:source_review_record"]
        receipt = packets[path]
        assert receipt["review"]["packet_sha256"] == row["eal:source_review_receipt_sha256"]
        assert receipt["record_sha256"] == row["eal:source_record_sha256"]
        for field in ("name", "jurisdiction", "roles"):
            if field == "roles" and not row.get("roles"):
                continue
            unit = receipt["units"]["metadata:" + field]
            assert unit["evidence"]
            for key in unit["evidence"]:
                item = receipt["evidence"][key]
                data = read(item["path"])
                assert hashlib.sha256(data).hexdigest() == item["sha256"]
                assert item["excerpt"] and item["excerpt"] in data.decode()
            traced[field] += 1
    print("authorities without source, units with retained passages", dict(traced))
    packet = packets[native]
    unit = packet["units"]["section:Mental Health Chatbot Safety Policy/property:Deontic"]
    assert unit["candidate_content"] == "permission"
    evidence, = unit["evidence"]
    source = packet["evidence"][evidence]
    raw = read(source["path"])
    assert hashlib.sha256(raw).hexdigest() == source["sha256"]
    assert source["excerpt"] and source["excerpt"] in raw.decode()
    linked = [r for r in active if r.get("eal:source_review_receipt_sha256") == packet["review"]["packet_sha256"]]
    scoped = [r for r in linked if r["@id"].startswith("https://everyailaw.com/obligation/utah-sb149-chatbot-safety-policy-")]
    assert len(scoped) == 3
    for row in scoped:
        assert row["@type"] == "of:Permission"
        assert row["eal:source_review_record"] == native
        assert row["eal:source_record_sha256"] == packet["record_sha256"]
        assert row["source_review_unresolved"] == packet["unresolved"]
        assert any(item["sha256"] == source["sha256"] for item in row["eal:source_review_evidence"])
    print("Utah packet", len(linked), "selected projections", len(scoped),
          "review actor", packet["review"]["actor_type"], "retained excerpt matched")


for args in owners:
    inventory(*args)
