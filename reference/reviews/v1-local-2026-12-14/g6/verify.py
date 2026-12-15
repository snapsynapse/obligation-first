"""Replay the frozen GuideCheck comparison. Never execute guide actions."""
from hashlib import sha256
import json
from pathlib import Path
import platform
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
VERIFIER = 'd7774eed91c5ca38a40eca39fc8cd406054cc7ed'
RELEASE = '10810e70540d6beceb78aba16b2c93ef64d7a45f'
GUIDE = 'assistant-guide.txt'
SIDECAR = 'assistant-guide-manifest.txt'
STRICT = ['--require-profile-version', '2.0.0', '--level', '3']


def digest(data):
    return sha256(data).hexdigest()


def git(repo, *args):
    return subprocess.check_output(['git', '-C', repo, *args])


def require(ok, detail):
    if not ok:
        raise ValueError(detail)


def prepare(work, checkout):
    require(git(checkout, 'rev-parse', 'v2.1.0^{}').decode().strip() == VERIFIER, 'wrong GuideCheck tag')
    modules = {}
    for name in git(checkout, 'ls-tree', '-r', '--name-only', VERIFIER, 'scripts').decode().splitlines():
        if name.startswith('scripts/guidecheck_') and name.endswith('.py'):
            data = git(checkout, 'show', VERIFIER + ':' + name)
            (work / Path(name).name).write_bytes(data)
            modules[name] = digest(data)
    return modules


def evaluate(work, guide, manifest=None, strict=True):
    (work / GUIDE).write_bytes(guide)
    args = ['-B', 'guidecheck_verify.py', GUIDE]
    if manifest is not None:
        (work / SIDECAR).write_bytes(manifest)
        args += ['--manifest', SIDECAR]
    args += STRICT if strict else ['--level', '3']
    run = subprocess.run([sys.executable, *args], cwd=work, capture_output=True, text=True)
    result = json.loads(run.stdout) if run.stdout else None
    if result:
        require(result['guide']['sha256'] == digest(guide), 'guide identity mismatch')
    return dict(argv=['python3', *args], guide_sha256=digest(guide),
                manifest_sha256=digest(manifest) if manifest else None,
                exit=run.returncode, stdout=run.stdout, stderr=run.stderr)


def inspect(run, level, expected):
    result = json.loads(run['stdout'])
    errors = sorted(f['id'] for f in result['findings'] if f['severity'] != 'info')
    require(result['guide']['achieved_level'] == level and errors == sorted(expected), result['findings'])
    require(run['exit'] == int(bool(errors)), run['stderr'])


def baseline(work):
    guide, manifest = (git(ROOT, 'show', RELEASE + ':' + p) for p in (GUIDE, SIDECAR))
    require(digest(guide) == '3953f5a26e64a0510183618aa6bffad3cba9c3c254277cf4d9db7d24ce1db841', 'baseline changed')
    legacy = evaluate(work, guide, manifest, False)
    inspect(legacy, 2, ['prohibited.encoded-execution', 'anchor.independent.missing'])
    refusal = evaluate(work, guide, manifest)
    require(refusal['exit'] == 2 and 'profile-version-requirement-mismatch' in refusal['stderr'], refusal)
    diagnostic = evaluate(work, guide.replace(b'profile-version: 0.2.0', b'profile-version: 2.0.0'))
    inspect(diagnostic, 2, ['action.exec-unbounded'] * 9 + ['anchor.independent.missing'])
    return dict(revision=RELEASE, legacy=legacy, required_profile=refusal, selector_only=diagnostic)


def main():
    with tempfile.TemporaryDirectory() as directory:
        work = Path(directory)
        report = dict(python=platform.python_version(), verifier=VERIFIER,
                      modules=prepare(work, Path(sys.argv[1])), baseline=baseline(work))
        print(json.dumps(report, indent=2))


if __name__ == '__main__':
    main()
