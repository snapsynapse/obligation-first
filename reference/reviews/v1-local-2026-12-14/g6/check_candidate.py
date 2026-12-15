"""Evaluate frozen G6 bytes and local pins. No guide command is executed."""
from hashlib import sha1
import json
from pathlib import Path
import platform
import re
import sys
from tempfile import TemporaryDirectory

from verify import (GUIDE, HERE, ROOT, SIDECAR, VERIFIER, digest, evaluate,
                    git, inspect, prepare, require)

SOURCE = '582e76e5f8de58afe4e6cdfa693d27f703a1785b'
INVENTORY = '75f1eb710ea59b37e68949fbafc58cfb3671b52d26ac81ad1fb45f055d356728'
CANDIDATE = 'cb292193bfcc6e7e71f521627ce7a7e5796820d5f4c1d838a60735a393fc691c'
INTEGRATED = '0c6a2c58d02f306a8063e5744f9bb68fc74a0c3dd673787134e5b647c526da4f'
MIRROR = Path('docs/.well-known')


def reviewed_inventory():
    data = (HERE / 'dispatch.json').read_bytes()
    require(digest(data) == INVENTORY, 'dispatch inventory changed')
    inventory = json.loads(data)
    actions = {k: row for k, row in inventory['actions'].items() if 'static_modules' in row}
    files = {name for row in actions.values() for name in row['static_modules']}
    require(len(actions) == 6 and len(files) == 15, 'review scope')
    pins = inventory['sha256']
    require(set(pins) == files | {'package.json', 'package-lock.json'}, 'pin coverage')
    for name, pin in pins.items():
        require(digest(git(ROOT, 'show', SOURCE + ':' + name)) == pin, 'source mismatch: ' + name)
    return actions, pins


def check_files(root, pins):
    for name, pin in pins.items():
        file = root
        for part in Path(name).parts:
            file /= part
            require(not file.is_symlink(), 'linked path: ' + name)
        require(file.is_file() and digest(file.read_bytes()) == pin, 'file mismatch: ' + name)


def check_actions(guide, actions, pins, expected):
    text = guide.decode('ascii')
    require('manifest-url:' not in text, 'provenance claim')
    blocks = re.findall(r'^\[action\]\n(.*?)^\[/action\]$', text, re.M | re.S)
    require(len(blocks) == 8, 'action count')
    remaining = pins.copy()
    for block, (key, row) in zip(blocks[2:], actions.items()):
        fields = dict(line.split(': ', 1) for line in block.splitlines())
        command = row['npm_script']
        target = command.removeprefix('node ')
        require(fields['id'] == key and fields['command'] == command and
                fields['runner'] == 'argv' and fields['cwd'] == '.' and
                fields['approval'] == 'required' and 'code-executing' in fields['class'].split(', '),
                'action boundary: ' + key)
        require(fields['exec-sha256'] == remaining.pop(target), 'entry pin: ' + key)
    additional = text.split('Additional SHA-256 pins\n', 1)[1].split('\n\n', 1)[0]
    require(additional.splitlines() == [f'{pin}  {name}' for name, pin in sorted(remaining.items())],
            'import or package pin')
    # Freeze the rest too, including inspection commands, notes and stop rules.
    require(digest(guide) == expected, 'unreviewed guide bytes')


def check_package(root):
    guide = (root / GUIDE).read_bytes()
    manifest = (root / SIDECAR).read_bytes()
    for name, expected in [(GUIDE, guide), (SIDECAR, manifest)]:
        require((root / MIRROR / name).read_bytes() == expected, 'mirror mismatch: ' + name)
    blob = sha1(f'blob {len(guide)}\0'.encode() + guide).hexdigest()
    fields = manifest.decode('ascii').splitlines()
    expected = {'guide-path': '/.well-known/assistant-guide.txt', 'guide-version': '0.2.0',
                'guide-sha256': digest(guide), 'guide-bytes': str(len(guide)),
                'immutable-release-url': 'https://api.github.com/repos/snapsynapse/obligation-first/git/blobs/' + blob,
                'profile': 'human-verifiable-assistant-guide', 'profile-version': '2.0.0',
                'canonical-url': 'https://obligationfirst.org/.well-known/assistant-guide.txt',
                'repository-url': 'https://github.com/snapsynapse/obligation-first'}
    require(len(fields) == len(expected) and dict(line.split(': ', 1) for line in fields) == expected,
            'sidecar identity')
    return guide, manifest


def controls(work, root, actions, pins, expected):
    guide, manifest = check_package(root)
    results = []

    def reject(reason, check):
        try:
            check()
        except ValueError as error:
            require(str(error) == reason, str(error))
            results.append(reason)
        else:
            raise AssertionError('accepted ' + reason)

    for name in pins:
        file = root / name
        original = file.read_bytes()
        file.write_bytes(original + b'\n')
        reject('file mismatch: ' + name, lambda: check_files(root, pins))
        file.write_bytes(original)
    for name in (GUIDE, SIDECAR):
        file = root / MIRROR / name
        file.write_bytes((root / name).read_bytes() + b'\n')
        reject('mirror mismatch: ' + name, lambda: check_package(root))
        file.write_bytes((root / name).read_bytes())

    stale = manifest.replace(digest(guide).encode(), b'0' * 64)
    for base in (root, root / MIRROR):
        (base / SIDECAR).write_bytes(stale)
    reject('sidecar identity', lambda: check_package(root))
    for base in (root, root / MIRROR):
        (base / SIDECAR).write_bytes(manifest)
    inspect(evaluate(work, guide, stale), 3, ['manifest.hash-mismatch'])

    pin = pins['scripts/validate-examples.mjs'].encode()
    wrong = guide.replace(pin, b'0' * 64)
    # GuideCheck tests the declaration. Only the separate comparison reads the target.
    inspect(evaluate(work, wrong), 3, [])
    reject('entry pin: validate-examples', lambda: check_actions(wrong, actions, pins, expected))
    missing = guide.replace(pins['scripts/lib/causal-dates.mjs'].encode(), b'0' * 64)
    reject('import or package pin', lambda: check_actions(missing, actions, pins, expected))
    changed = guide.replace(b'approval: required', b'approval: not-required', 1)
    reject('action boundary: validate-examples', lambda: check_actions(changed, actions, pins, expected))
    unbounded = guide.replace(b'node scripts/validate-examples.mjs', b'npm run validate')
    unbounded = unbounded.replace(b'exec-sha256: ' + pin + b'\n', b'')
    inspect(evaluate(work, unbounded), 2, ['action.exec-unbounded'])
    claim = guide.replace(b'[/assistant-guide-metadata]',
                          b'manifest-url: https://obligationfirst.org/.well-known/assistant-guide-manifest.txt\n'
                          b'[/assistant-guide-metadata]')
    inspect(evaluate(work, claim), 3, ['anchor.independent.missing'])
    reject('provenance claim', lambda: check_actions(claim, actions, pins, expected))
    return results


def main():
    actions, pins = reviewed_inventory()
    require(sys.argv[2:] in ([], ['--v0.6.9']), 'usage: check_candidate.py GUIDE_CHECK_REPO [--v0.6.9]')
    integrated = bool(sys.argv[2:])
    expected = INTEGRATED if integrated else CANDIDATE
    if integrated:
        check_package(ROOT)
        pins = {name: digest((ROOT / name).read_bytes()) for name in pins}
        check_files(ROOT, pins)
    with TemporaryDirectory() as directory:
        work = Path(directory)
        modules = prepare(work, Path(sys.argv[1]))
        root = work / 'projection'
        (root / MIRROR).mkdir(parents=True)
        for name in pins:
            (root / name).parent.mkdir(exist_ok=True, parents=True)
            data = (ROOT / name).read_bytes() if integrated else git(ROOT, 'show', SOURCE + ':' + name)
            (root / name).write_bytes(data)
        check_files(root, pins)
        for name in (GUIDE, SIDECAR):
            data = ((ROOT if integrated else HERE / 'candidate') / name).read_bytes()
            (root / name).write_bytes(data)
            (root / MIRROR / name).write_bytes(data)
        guide, manifest = check_package(root)
        check_actions(guide, actions, pins, expected)
        run = evaluate(work, guide, manifest)
        inspect(run, 3, [])
        result = json.loads(run['stdout'])
        require(result['verifier']['version'] == '2.1.0' and
                result['verifier']['guide_profile_version'] == '2.0.0', 'verifier identity')
        require(result['manifest']['valid'] and result['manifest']['sha256'] == digest(manifest),
                'manifest verification')
        infos = [(f['id'], f.get('evidence')) for f in result['findings']]
        require(infos == [('metadata.last-reviewed.age', None)] +
                [('exec-sha256.unverified', key) for key in actions], infos)
        rejected = controls(work, root, actions, pins, expected)
        check_files(root, pins)
        if integrated:
            check_files(ROOT, pins)
            require(check_package(ROOT) == (guide, manifest), 'source changed')
        require(check_package(root) == (guide, manifest), 'projection changed')
        print(json.dumps(dict(python=platform.python_version(), verifier=VERIFIER, modules=modules,
                              source='v0.6.9 working tree' if integrated else SOURCE,
                              inventory_sha256=INVENTORY, checked_files=pins,
                              candidate=run, rejected=rejected, mirror_scope=(
                                  'repository and projection' if integrated else 'temporary projection'),
                              guide_actions_executed=False), indent=2))


if __name__ == '__main__':
    main()
