"""Independent G8 snapshot inventory. Does not read the invocation or export index."""
import json
import subprocess
from pathlib import Path
from urllib.parse import urlsplit

owners = [
    ("every-ai-law", "docs", "224abf88814cf0ea205a529c0a3ad9724f82e85e", 753),
    ("publedge", "docs", "095777641f17c3fe9cc7b87845653f87df68d064", 130),
    ("ai-incident-law", ".", "914bd0ebe148acd1d9e33e6c950fa1e38c1961d2", 357),
]


def is_record(obj):
    if not isinstance(obj, dict) or "@id" not in obj:
        return False
    types = obj.get("@type", [])
    return any(t.startswith("of:") for t in ([types] if isinstance(types, str) else types))


def scan(name, public, revision, expected):
    root = Path(__file__).resolve().parents[4] / name
    def git(*args):
        return subprocess.check_output(["git", "-C", root, *args]).decode()

    assert git("rev-parse", "HEAD").strip() == revision
    assert not git("status", "--porcelain")
    groups = {"aggregate": {}, "individual": {}, "companion": {}}
    files = set()
    for path in git("ls-files", "-z", "--", public).split("\0"):
        if not path.endswith((".json", ".jsonld")):
            continue
        rel = Path(path).relative_to(public).as_posix()
        obj = json.loads((root / path).read_bytes())
        if is_record(obj):
            if rel.startswith("api/v1/of/records/"):
                surface = "individual"
            else:
                assert rel == urlsplit(obj["@id"]).path.lstrip("/"), rel
                surface = "companion"
            rows = [obj]
        else:
            values = obj.values() if isinstance(obj, dict) else [obj]
            rows = [r for value in values if isinstance(value, list) for r in value if is_record(r)]
            if not rows:
                continue
            surface = "aggregate"
            files.add(rel)
        for row in rows:
            assert row["@id"] not in groups[surface], (surface, row["@id"])
            groups[surface][row["@id"]] = row
    assert groups["aggregate"] == groups["individual"] == groups["companion"]
    assert len(groups["individual"]) == expected
    print(name, sorted(files), {k: len(v) for k, v in groups.items()})
    print("literal violationOf keys on records:", sum("violationOf" in r for r in groups["individual"].values()))
    return groups["individual"]


if __name__ == "__main__":
    for owner in owners:
        scan(*owner)
