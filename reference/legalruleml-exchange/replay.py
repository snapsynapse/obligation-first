"""Test each translation against a separately authored target before round trips."""
from hashlib import sha256
import json
from pathlib import Path
import platform
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from xml.etree import ElementTree as ET

import exchange as ex
import schema

CACHE = Path(sys.argv[1])
FIX = ex.HERE / 'fixtures'
OF = (FIX / 'library.jsonld').read_bytes()
XML = (FIX / 'library.lrml').read_bytes()
controls = {}


def check(ok, why):
    if not ok:
        raise AssertionError(why)


def of_records(data):
    rows = json.loads(data)
    check(len(rows) == 9, 'record count')
    return sorted(rows, key=lambda r: r['@id'])


def xml_tree(data):
    # Ignore namespace spelling and presentation order of complete statement/link pairs.
    root = ET.fromstring(data)
    for group in root:
        if group.tag.endswith('}Statements'):
            group[:] = sorted(group, key=lambda node: node.attrib['key'])
        if group.tag.endswith('}Associations'):
            group[:] = sorted(group, key=lambda node: node[1].attrib['keyref'])
    return ET.canonicalize(ET.tostring(root), strip_text=True)


def rejects(name, callback, diagnostic):
    try:
        callback()
    except ValueError as exc:
        check(diagnostic in str(exc), f'{name} failed for another reason: {exc}')
        controls[name] = str(exc).splitlines()[0].split(' Schemas validity error')[0].replace(ex.RM, 'ruleml:').replace(ex.LR, 'lrml:')
        return
    raise AssertionError('unexpected acceptance: ' + name)


def change(key, **fields):
    rows = json.loads(OF)
    record = next(r for r in rows if r['@id'].endswith('/' + key))
    record.update(fields)
    return json.dumps(rows).encode()


def mutate(old, new, count=1):
    check(old in XML, old)
    return XML.replace(old, new, count)


EXPECTED = {
    'one': ('Requirement', 'returns', 'alex', 'a-loan-is-due', 'return-the-book'),
    'two': ('Restriction', 'holds', 'alex', 'a-hold-is-active', 'renew-the-loan'),
    'three': ('Permission', 'access', 'sam', 'the-library-is-open', 'use-the-archive'),
}
def answer(policy):
    check(policy['source'] == 'https://example.org/policy/library', 'source')
    short = lambda row, key: row[key].rsplit('/', 1)[1]
    actual = {short(r, 'rule'): (r['mode'], short(r, 'term'), short(r, 'party'),
                                short(r, 'condition'), short(r, 'action')) for r in policy['rules']}
    check(actual == EXPECTED and len(policy['rules']) == 3, 'expected three distinct answers')


answer(ex.read_of(OF))
answer(ex.read_xml(XML, CACHE))
xml_out = ex.convert(OF, 'to-xml', CACHE)
of_out = ex.convert(XML, 'to-of', CACHE)
check(xml_tree(xml_out) == xml_tree(XML), 'OF to independently authored XML')
check(of_records(of_out) == of_records(OF), 'XML to independently authored OF')
check(of_records(ex.convert(xml_out, 'to-of', CACHE)) == of_records(OF), 'OF round trip')
check(xml_tree(ex.convert(of_out, 'to-xml', CACHE)) == xml_tree(XML), 'XML round trip')

for name, data, diagnostic in [
    ('unknown', change('one', **{'@type': 'of:Obligation'}), 'unsupported operator of:Obligation'),
    ('conditional reparation', change('one', **{'@type': 'of:Reparation',
        'triggers_on_violation_of': ['https://example.org/rule/two']}), 'unsupported operator of:Reparation'),
    ('multi-rule Term', change('two', created_by=['https://example.org/term/returns']), 'multi-rule Term'),
    ('rebuttal', change('access', rebuts=['https://example.org/term/holds']), '/rebuts'),
    ('undercut', change('access', undercuts=['https://example.org/term/returns']), '/undercuts'),
    ('lost qualification', change('returns', operative_status='unknown'), '/operative_status'),
    ('unrepresented text', change('one', title='Different duty'), '/title'),
    ('missing actor', change('one', duty_holders=[]), '/duty_holders'),
    ('unstructured condition', change('three', applicability='Probably applicable'), '/condition'),
    ('duplicate field', OF.replace(b'"title": "Library"', b'"title":"x","title":"Library"'), 'duplicate JSON'),
]:
    rejects(name, lambda: ex.convert(data, 'to-xml', CACHE), diagnostic)

for name, data, diagnostic in [
    ('malformed vocabulary', mutate(b'l:Permission', b'l:NoSuchOperator', -1), 'Compact XSD:'),
    ('mixed actor', mutate(b'party/sam', b'party/alex'), '/@iri'),
    ('wrong source link', mutate(b'#source', b'#other'), '/@keyref'),
    ('duplicate rule key', mutate(b'rule/two', b'rule/one'), 'duplicate XML key'),
    ('extra operator metadata', mutate(b'<l:Permission>', b'<l:Permission key="additional">'), '/@key'),
    ('missing condition', mutate(XML[XML.index(b'<r:if>'):XML.index(b'</r:if>') + 7], b''), 'expected one'),
    ('unresolved prefix', mutate(b'https://example.org/action/use-the-archive', b'x:use'), '/action'),
    ('directive', b'<!DOCTYPE x>' + XML, 'without declarations'),
]:
    rejects(name, lambda: ex.convert(data, 'to-of', CACHE), diagnostic)

# These are valid but different policies. A polarity swap or retargeting
# must be observable, even when the changed document passes its own checks.
for name, data, key, field, expected in [
    ('polarity', mutate(b'l:Permission', b'l:Prohibition', -1), 'three', '@type', 'of:Restriction'),
    ('actor', mutate(b'party/sam', b'party/lee', -1), 'three', 'duty_holders', ['https://example.org/party/lee']),
    ('action', mutate(b'/renew-the-loan', b'/extend-the-loan'), 'two', 'content', 'https://example.org/action/extend-the-loan'),
    ('condition', mutate(b'/a-loan-is-due', b'/a-loan-is-late'), 'one', 'applicability', 'https://example.org/condition/a-loan-is-late'),
]:
    revised = ex.convert(data, 'to-of', CACHE)
    row = next(r for r in of_records(revised) if r['@id'].endswith('/' + key))
    check(row[field] == expected, name)
    check(xml_tree(ex.convert(revised, 'to-xml', CACHE)) == xml_tree(data), name + ' replay')
    controls[name] = 'changed meaning detected and retained'

with TemporaryDirectory() as tmp:
    cache = Path(tmp)
    for path in schema.PINS:
        (cache / path).parent.mkdir(exist_ok=True)
        shutil.copyfile(CACHE / path, cache / path)
    (cache / schema.MAIN).write_bytes(b'changed')
    rejects('changed schema', lambda: ex.convert(XML, 'to-of', cache), 'schema digest mismatch')

digest = lambda data: sha256(data).hexdigest()
inputs = ['exchange.py', 'schema.py', 'validate-of.mjs', 'replay.py',
          'fixtures/library.jsonld', 'fixtures/library.lrml']
of_files = [ex.ROOT / p for p in ['package-lock.json', 'reference/v1-acceptance-contract.md',
    'scripts/lib/adopter-kit.mjs', 'scripts/lib/jsonld-contract.mjs', 'scripts/lib/record-warnings.mjs',
    'scripts/lib/causal-dates.mjs', 'scripts/lib/conformance-network-guard.mjs']]
of_files += sorted((ex.ROOT / 'schema').glob('*.json*'))
print(json.dumps(dict(
    of_inputs={p.relative_to(ex.ROOT).as_posix(): digest(p.read_bytes()) for p in of_files},
    expected=EXPECTED, profile='OF library exchange 1', spec=json.loads((ex.ROOT / 'package.json').read_bytes())['version'],
    python=platform.python_version(), node=subprocess.check_output(['node', '--version'], text=True).strip(),
    xml=subprocess.check_output(['xmllint', '--version'], stderr=subprocess.STDOUT, text=True).splitlines()[0],
    schemas=schema.PINS, inputs={name: digest((ex.HERE / name).read_bytes()) for name in inputs},
    outputs={'xml_sha256': digest(xml_out), 'of_sha256': digest(of_out)},
    results={'to_expected_xml': 'pass', 'to_expected_of': 'pass', 'of_round_trip': 'pass',
             'xml_round_trip': 'pass', 'records': 9, 'rules': 3}, controls=controls,
    scope='Synthetic three-operator profile only. Final release replay required.'), indent=2))
