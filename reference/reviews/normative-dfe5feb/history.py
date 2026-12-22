"""Offline review of the G8 owner snapshots and their local ancestor tags."""
import io
import json
import subprocess
from pathlib import Path

OWNERS = {
    "every-ai-law": ("224abf88814cf0ea205a529c0a3ad9724f82e85e", "docs/"),
    "publedge": ("095777641f17c3fe9cc7b87845653f87df68d064", "docs/"),
    "ai-incident-law": ("914bd0ebe148acd1d9e33e6c950fa1e38c1961d2", ""),
}
DIRS = "authority instrument term obligation obligation-category party proceeding allegation determination tombstone jurisdiction".split()


def review(owner, head, prefix):
    root = Path(__file__).resolve().parents[4] / owner

    def git(*args, data=None):
        return subprocess.check_output(["git", "-C", root, *args], input=data)

    cache = {}
    api = prefix + "api/v1/of/"
    companions = [prefix + d + "/" for d in DIRS]

    def snapshot(rev):
        tree = git("ls-tree", "-r", "-z", rev, "--", api, *companions)
        files = {}
        for line in tree.rstrip(b"\0").split(b"\0") if tree else []:
            info, path = line.decode().split("\t", 1)
            if path.endswith(".json") and (path.startswith(api) or path.rpartition("/")[0] + "/" in companions):
                files[path] = info.split()[2]
        needed = sorted(set(files.values()) - cache.keys())
        if needed:
            stream = io.BytesIO(git("cat-file", "--batch", data=("\n".join(needed) + "\n").encode()))
            for key in needed:
                oid, kind, size = stream.readline().decode().split()
                assert (oid, kind) == (key, "blob")
                cache[key] = json.loads(stream.read(int(size)))
                assert stream.read(1) == b"\n"
        inventory = {}
        for path, key in files.items():
            doc = cache[key]
            if path.startswith(api) and "/" not in path[len(api):]:
                if path == api + "index.json":
                    continue
                rows = doc[Path(path).stem]
            else:
                rows = [doc]
            for row in rows:
                types = row.get("@type", [])
                of = [t for t in ([types] if isinstance(types, str) else types) if t.startswith("of:")]
                if not of:
                    continue
                identifier = row["@id"]
                assert inventory.setdefault(identifier, of[0]) == of[0], (rev, path)
        return inventory

    baseline = json.loads(git("show", head + ":tests/fixtures/of-identifier-continuity.json"))
    ids = {row["id"]: row["type"] for row in baseline["identifiers"]}
    current = snapshot(head)
    tags = [line.split() for line in Path(__file__).with_name("tags.txt").read_text().splitlines()
            if line.split()[0] == owner]
    historical = {}
    retired = set()
    for _, tag, revision, count in tags:
        assert git("rev-parse", "refs/tags/" + tag + "^{commit}").decode().strip() == revision
        git("merge-base", "--is-ancestor", revision, head)
        rows = snapshot(revision)
        assert len(rows) == int(count), tag
        print(owner, tag, revision, len(rows))
        if tag == baseline["baseline_release"]:
            print("fixture additions", sorted(ids.keys() - rows.keys()))
            print("fixture omissions", sorted(rows.keys() - ids.keys()))
            print("fixture type differences", sorted(k for k in rows.keys() & ids.keys() if rows[k] != ids[k]))
        for identifier, kind in rows.items():
            historical.setdefault(identifier, []).append(tag)
            if kind == "of:Tombstone":
                retired.add(identifier)
    print(owner, "historical", len(historical), "current", len(current), "baseline", len(ids),
          "retired in tags", len(retired), "tagged outside baseline", len(historical.keys() - ids.keys()),
          "only in current", len(current.keys() - historical.keys()))
    for identifier in sorted(historical.keys() - current.keys()):
        print("absent", identifier, historical[identifier])
    lost = sorted(k for k in retired if current.get(k) != "of:Tombstone")
    print("lost or reactivated Tombstones", lost)
    return set(historical) - current.keys(), lost


if __name__ == "__main__":
    for name, (commit, publication) in OWNERS.items():
        review(name, commit, publication)
