"""Run from the reviewed clean owner revisions with local tags and full history."""
import json
import subprocess
from pathlib import Path
from urllib.parse import urlsplit

from history import review
from surfaces import scan

snapshots = [
    ("every-ai-law", "docs/", "c81a3b62ff619077700f13fa92dd7d24b1958212", 753, 17, 14),
    ("publedge", "docs/", "e07a0713937e00da7b6ac7b1866424fd37f4467f", 130, 0, 0),
    ("ai-incident-law", "", "ab9e81a184167f477ac93bb6d87d184563aeedb1", 360, 15, 3),
]
withdrawn = "https://publedge.org/determination/us-ut-oaip-jia-2026-001-issuance.json"


def check(owner, public, revision, count, retired, edges):
    root = Path(__file__).resolve().parents[4] / owner
    rows = scan(owner, public or ".", revision, count)
    missing, lost = review(owner, revision, public)
    assert not lost
    assert missing == ({withdrawn} if owner == "publedge" else set())
    notices = {k: r for k, r in rows.items() if r["@type"] == "of:Tombstone"}
    assert len(notices) == retired
    links = 0
    for identifier, notice in notices.items():
        path = public + urlsplit(identifier).path.lstrip("/")
        # The first appearance of a new notice can follow a gap after a removal.
        revisions = subprocess.check_output(
            ["git", "-C", root, "log", "--format=%H", "--diff-filter=AM", revision, "--", path]
        ).decode().splitlines()
        for commit in revisions:
            prior = json.loads(subprocess.check_output(["git", "-C", root, "show", commit + ":" + path]))
            if prior["@type"] != "of:Tombstone":
                assert prior["@id"] == identifier
                assert prior["@type"] == notice["former_type"], identifier
                break
        else:
            raise AssertionError("Missing predecessor " + identifier)
        targets = notice.get("replaced_by", [])
        for target in targets if isinstance(targets, list) else [targets]:
            assert target in rows and target not in notices
            links += 1
        if "aiel-2026-039-" in identifier:
            assert targets == [identifier.replace("-039-", "-026-")]
            assert rows[targets[0]]["@type"] == notice["former_type"]
    assert links == edges
    print(owner, "records", count, "notices", retired, "replacement links", links)


if __name__ == "__main__":
    for snapshot in snapshots:
        check(*snapshot)
