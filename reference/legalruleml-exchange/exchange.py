"""Offline G5 exchange for the narrow synthetic profile in README.md."""
import json
from pathlib import Path
import re
import subprocess
import sys
from xml.etree import ElementTree as ET

import schema

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CONTEXT = 'https://obligationfirst.org/v1/context.jsonld'
BASE = 'https://example.org/'
LR = '{http://docs.oasis-open.org/legalruleml/ns/v1.0/}'
RM = '{http://ruleml.org/spec}'
ET.register_namespace('lrml', LR[1:-1])
ET.register_namespace('ruleml', RM[1:-1])
MODES = {'Requirement': ('Obligation', 'must'), 'Restriction': ('Prohibition', 'must not'),
         'Permission': ('Permission', 'may')}
OPERATORS = {LR + op: mode for mode, (op, _) in MODES.items()}


def need(ok, where, reason):
    if not ok:
        raise ValueError(f'{where}: {reason}')


def iri(kind, slug):
    return BASE + kind + '/' + slug


def slug(value, kind, where):
    prefix = iri(kind, '')
    need(isinstance(value, str) and value.startswith(prefix) and
         re.fullmatch('[a-z]+(-[a-z]+)*', value[len(prefix):]), where, 'expected ' + prefix + 'slug')
    return value[len(prefix):]


def check_policy(source, rules):
    slug(source, 'policy', 'source')
    need(1 <= len(rules) <= 32, 'policy', 'expected 1 to 32 rules')
    terms, ids = set(), set()
    for i, row in enumerate(rules):
        loc = f'rule[{i}]'
        for kind in ('term', 'party', 'rule', 'condition', 'action'):
            slug(row[kind], kind, loc + '/' + kind)
        need(row['term'] != iri('term', 'source'), loc, 'reserved source key')
        need(row['term'] not in terms, loc, 'multi-rule Term')
        need(row['rule'] not in ids, loc, 'duplicate rule identifier')
        terms.add(row['term'])
        ids.add(row['rule'])
    return {'source': source, 'rules': rules}


def label(value):
    return value.rsplit('/', 1)[1].replace('-', ' ')


def to_records(policy):
    def record(kind, key, **fields):
        return {'@context': CONTEXT, '@type': 'of:' + kind, '@id': key, **fields}
    source = policy['source']
    records = [record('Instrument', source, title=label(source).capitalize())]
    parties = set()
    for row in policy['rules']:
        party, mode = row['party'], row['mode']
        actor = label(party).capitalize()
        if party not in parties:
            records.append(record('Party', party, name=actor))
            parties.add(party)
        action, condition = label(row['action']), label(row['condition'])
        summary = f'When {condition}, {actor} {MODES[mode][1]} {action}.'
        records.append(record('Term', row['term'], summary=summary, parent_instrument=source))
        records.append(record(mode, row['rule'], title=action.capitalize(), content=row['action'],
                              applicability=row['condition'], created_by=[row['term']], duty_holders=[party]))
    return records


def unique_object(pairs):
    data = {}
    for key, value in pairs:
        need(key not in data, key, 'duplicate JSON member')
        data[key] = value
    return data


def validate_of(records):
    result = subprocess.run(['node', '--import', './scripts/lib/conformance-network-guard.mjs',
                             HERE / 'validate-of.mjs'], cwd=ROOT, input=json.dumps(records),
                            text=True, capture_output=True, timeout=30)
    need(result.returncode == 0 and json.loads(result.stdout)['valid'] == len(records),
         'OF validation', result.stderr or 'validator unavailable')


def read_of(data):
    records = json.loads(data, object_pairs_hook=unique_object)
    need(isinstance(records, list) and 1 <= len(records) <= 97, 'records', 'expected a small flat record set')
    by_id, rules, sources = {}, [], []
    for i, record in enumerate(records):
        loc = f'record[{i}]'
        need(isinstance(record, dict), loc, 'expected object')
        key = record.get('@id')
        need(isinstance(key, str) and key not in by_id, loc, 'missing or duplicate @id')
        by_id[key] = record
        kind = record.get('@type')
        need(isinstance(kind, str) and kind.startswith('of:'), loc, 'unsupported type')
        if kind == 'of:Instrument':
            sources.append(key)
        elif kind in ('of:Term', 'of:Party'):
            continue
        else:
            mode = kind[3:]
            need(mode in MODES, loc + '/@type', 'unsupported operator ' + kind)
            for field in ('created_by', 'duty_holders'):
                items = record.get(field)
                need(isinstance(items, list) and len(items) == 1, loc + '/' + field, 'expected one reference')
            rules.append(dict(mode=mode, rule=key, term=record['created_by'][0],
                              party=record['duty_holders'][0], condition=record.get('applicability'),
                              action=record.get('content')))
    need(len(sources) == 1, 'policy', 'expected one Instrument')
    policy = check_policy(sources[0], rules)
    # Reject every extra record, qualification, changed label or unresolved link.
    expected = {r['@id']: r for r in to_records(policy)}
    need(by_id.keys() == expected.keys(), 'records', 'unrepresented or missing IDs ' +
         str(sorted(by_id.keys() ^ expected.keys())))
    for key, row in expected.items():
        for field in sorted(row.keys() | by_id[key].keys()):
            need(field in row and field in by_id[key] and row[field] == by_id[key][field],
                 key + '/' + field, 'unsupported or inconsistent value')
    validate_of(records)
    return policy


def to_tree(policy):
    def atom(parent, predicate, actor):
        node = ET.SubElement(parent, RM + 'Atom')
        ET.SubElement(node, RM + 'Rel', iri=predicate)
        ET.SubElement(node, RM + 'Ind', iri=actor)
    root = ET.Element(LR + 'LegalRuleML')
    sources = ET.SubElement(root, LR + 'LegalSources')
    ET.SubElement(sources, LR + 'LegalSource', key='source', sameAs=policy['source'])
    links = ET.SubElement(root, LR + 'Associations')
    statements = ET.SubElement(root, LR + 'Statements')
    for row in policy['rules']:
        key = row['term'].rsplit('/', 1)[1]
        link = ET.SubElement(links, LR + 'Association')
        ET.SubElement(link, LR + 'appliesSource', keyref='#source')
        ET.SubElement(link, LR + 'toTarget', keyref='#' + key)
        statement = ET.SubElement(statements, LR + 'PrescriptiveStatement', key=key)
        rule = ET.SubElement(statement, RM + 'Rule', key=row['rule'])
        atom(ET.SubElement(rule, RM + 'if'), row['condition'], row['party'])
        then = ET.SubElement(rule, RM + 'then')
        modal = ET.SubElement(then, LR + MODES[row['mode']][0])
        slot = ET.SubElement(modal, RM + 'slot')
        ET.SubElement(slot, LR + 'Bearer')
        ET.SubElement(slot, RM + 'Ind', iri=row['party'])
        atom(modal, row['action'], row['party'])
    return root


def compare_tree(actual, expected, loc='LegalRuleML'):
    need(actual.tag == expected.tag, loc, 'unsupported element ' + actual.tag)
    need(not (actual.text or '').strip() and not (actual.tail or '').strip(), loc, 'unexpected text')
    for attr in sorted(actual.attrib.keys() | expected.attrib.keys()):
        need(actual.get(attr) == expected.get(attr), loc + '/@' + attr, 'unsupported or inconsistent attribute')
    need(len(actual) == len(expected), loc, 'missing or additional elements')
    for index, (child, other) in enumerate(zip(actual, expected)):
        compare_tree(child, other, loc + '/' + child.tag.split('}')[-1] + f'[{index}]')


def read_xml(data, cache):
    need(data.isascii() and b'\0' not in data and b'<!' not in data and b'<?' not in data,
         'XML', 'only plain ASCII markup without declarations or directives is supported')
    root = ET.fromstring(data)
    schema.validate(data, cache)
    keys = set()
    for elem in root.iter():
        key = elem.get('key')
        if key is not None:
            need(key not in keys, elem.tag + '/@key', 'duplicate XML key ' + key)
            keys.add(key)

    def child(node, tag, loc):
        matches = node.findall(tag)
        need(len(matches) == 1, loc, 'expected one ' + tag.split('}')[-1])
        return matches[0]

    def predicate(node, loc):
        return child(child(node, RM + 'Atom', loc), RM + 'Rel', loc).get('iri')

    sources = child(root, LR + 'LegalSources', 'LegalRuleML')
    source = child(sources, LR + 'LegalSource', 'LegalSources').get('sameAs')
    rules = []
    for i, statement in enumerate(child(root, LR + 'Statements', 'LegalRuleML')):
        loc = f'Statements[{i}]'
        need(statement.tag == LR + 'PrescriptiveStatement', loc, 'unsupported statement')
        rule = child(statement, RM + 'Rule', loc)
        then = child(rule, RM + 'then', loc)
        need(len(then) == 1 and then[0].tag in OPERATORS, loc + '/then', 'unsupported conclusion')
        modal = then[0]
        holder = child(child(modal, RM + 'slot', loc), RM + 'Ind', loc)
        rules.append(dict(term=iri('term', statement.get('key', '')), rule=rule.get('key'),
                          mode=OPERATORS[modal.tag], party=holder.get('iri'), action=predicate(modal, loc),
                          condition=predicate(child(rule, RM + 'if', loc), loc)))
    policy = check_policy(source, rules)
    # Exact comparison enforces source references, bearer equality and the closed subset.
    compare_tree(root, to_tree(policy))
    return policy


def convert(data, direction, cache):
    need(len(data) <= 131072, 'input', 'profile size bound exceeded')
    if direction == 'to-xml':
        original = read_of(data)
        tree = to_tree(original)
        ET.indent(tree)
        output = ET.tostring(tree) + b'\n'
        restored = read_xml(output, cache)
    else:
        need(direction == 'to-of', 'direction', 'expected to-of or to-xml')
        original = read_xml(data, cache)
        output = (json.dumps(to_records(original), indent=2) + '\n').encode()
        restored = read_of(output)
    need(original == restored, 'exchange', 'meaning changed')
    return output


if __name__ == '__main__':
    if len(sys.argv) != 4:
        sys.exit('Usage: exchange.py to-of|to-xml INPUT SCHEMA_DIRECTORY')
    try:
        with Path(sys.argv[2]).open('rb') as f:
            result = convert(f.read(131073), sys.argv[1], Path(sys.argv[3]))
        sys.stdout.buffer.write(result)
    except (ValueError, ET.ParseError, OSError, subprocess.SubprocessError) as error:
        sys.exit(str(error))
