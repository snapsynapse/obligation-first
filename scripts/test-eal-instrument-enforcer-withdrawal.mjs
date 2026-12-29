import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { enforcerWithdrawalOwners } from './lib/eal-instrument-enforcer-withdrawal.mjs';
import { digest, relationshipChanges, validateMigrationReceipts } from './lib/relationship-migrations.mjs';

const base = 'https://everyailaw.com/';
const name = 'every-ai-law-instrument-enforcer-withdrawal-v1';
const notes = 'section:Notes/text';
const sources = 'section:Prohibition on Discriminatory AI in Employment/subsection:Sources/text';
const tuple = [
  ['california-ab3030', 'california-dmhc', notes, '34183e19a8e0c2056d771d709197f98c39453a1efd9bc889a92c9813190050e4'],
  ['illinois-hb3773', 'illinois-dol', sources, '979cbfbce1b4c5da8a594e31262deb0c6be084466edd974ccc6d34039bec5d3c'],
  ['oregon-sb1546', 'oregon-ag', notes, '99d04c29d949c6c79d29e5c16ee29bc984180816233d37b1edbd0bfe98ee6f83'],
];

function fixture() {
  const entries = [], records = [];
  const actual = {
    adopter: base, fingerprint_version: 3, nested_edges: [], actor_roles: { roles: { enforcer: 3 } },
    id_inventory: {}, provenance_claims: {}, provenance_dates: {},
    exact_edges: [[base + 'instrument/california-sb1120.json', 'enforcedBy', base + 'authority/california-dmhc.json']],
  };
  const before = structuredClone(actual);
  for (const [law, body, unit, sha256] of tuple) {
    const subject = base + 'instrument/' + law + '.json', target = base + 'authority/' + body + '.json';
    const instrument = 'data/instruments/' + law + '.md', authority = 'data/authorities/' + body + '.md';
    records.push(
      { '@id': subject, '@type': 'of:Instrument', 'eal:id': law, 'eal:source_review_record': instrument },
      { '@id': target, '@type': 'of:Authority', 'eal:id': body, 'eal:source_review_record': authority, roles: ['enforcer'] },
    );
    before.exact_edges.push([subject, 'enforcedBy', target]);
    const packet = {
      reason: 'Withdraw one unsupported instrument association.',
      change: { kind: 'top', subject, predicate: 'enforcedBy', old_targets: [target], new_targets: [] },
      source_admission: {
        path: 'data/admission/receipts.json', pointer: '/records/' + (unit === notes ? authority : instrument).replaceAll('/', '~1'),
        sha256, reviewed_units: [unit], relationship_unit: 'adapter:' + name,
        adapter: { name, instrument_id: law, authority_id: body },
      },
    };
    entries.push({ ...packet, review: {
      actor_type: 'agent', actor: 'fixture', decision: 'source-consistency-reviewed',
      reviewed_at: '2026-01-01T00:00:00Z', packet_sha256: digest(packet),
    } });
  }
  return { before, actual, entries, records };
}

const valid = fixture();
assert.deepEqual(relationshipChanges(valid.before, valid.actual), valid.entries.map(e => e.change));
assert.deepEqual([...enforcerWithdrawalOwners(valid).values()].sort(), [
  'data/authorities/california-dmhc.md', 'data/authorities/oregon-ag.md', 'data/instruments/illinois-hb3773.md',
]);
for (const [alter, message] of [
  [f => f.entries.pop(), /exactly three/],
  [f => f.entries.push(f.entries[0]), /exactly three/],
  [f => { f.entries[2] = f.entries[0]; }, /Missing enforcer/],
  [f => { f.entries[0].change.kind = 'nested'; }, /reviewed enforcedBy/],
  [f => { f.entries[1].change.predicate = 'issuedBy'; }, /reviewed enforcedBy/],
  [f => { f.entries[0].change.old_targets = f.entries[1].change.old_targets; }, /reviewed enforcedBy/],
  [f => { f.entries[2].change.new_targets = [base + 'authority/other.json']; }, /reviewed enforcedBy/],
  [f => { f.entries[0].source_admission.pointer = f.entries[2].source_admission.pointer; }, /binding drifted/],
  [f => { f.entries[1].source_admission.reviewed_units = [notes]; }, /binding drifted/],
  [f => { f.entries[2].source_admission.sha256 = '0'.repeat(64); }, /binding drifted/],
  [f => { f.entries[0].source_admission.adapter.authority_id = 'other'; }, /binding drifted/],
  [f => { f.records[0].enforcedBy = []; }, /retains enforcedBy/],
  [f => { f.records[1].roles = []; }, /role drifted/],
  [f => { f.records[2]['eal:source_review_record'] = 'other'; }, /Wrong native source/],
  [f => { f.records[3]['eal:id'] = 'other'; }, /Wrong native identity/],
  [f => { f.records[4]['@type'] = 'of:Tombstone'; }, /Wrong record type/],
  [f => f.records.pop(), /Expected one/],
  [f => f.records.push(f.records[1]), /Expected one/],
  [f => f.before.exact_edges.pop(), /comparison edges/],
  [f => f.actual.exact_edges.pop(), /Unexpected edge/],
  [f => f.actual.exact_edges.push([base + 'instrument/other.json', 'issuedBy', f.records[1]['@id']]), /Unexpected edge/],
  [f => f.actual.nested_edges.push(['a', 'b', 'c']), /changed nested_edges/],
  [f => { delete f.actual.id_inventory; delete f.before.id_inventory; }, /Missing enforcer comparison field/],
  [f => { f.actual.provenance_dates = { other: '2025-01-01' }; }, /changed provenance_dates/],
]) {
  const f = fixture();
  alter(f);
  assert.throws(() => enforcerWithdrawalOwners(f), message);
}

// The fixed adapter passes structural validation but cannot stand in for the
// owner inventory. A substituted packet must fail the shared on-disk verifier.
const root = await mkdtemp(path.join(tmpdir(), 'of-enforcer-'));
try {
  const { entries, records, before, actual } = valid;
  const changes = relationshipChanges(before, actual);
  const receipts = { schema_version: 1, entries };
  await mkdir(path.join(root, 'data/admission'), { recursive: true });
  await writeFile(path.join(root, 'data/admission/receipts.json'), JSON.stringify({
    records: { 'data/authorities/california-dmhc.md': { units: {} } },
  }));
  await assert.rejects(validateMigrationReceipts({ root, receipts, changes, records, before, actual }),
    /Source admission receipt digest is stale/);
  const other = { change: { kind: 'top', subject: 'other', predicate: 'anchors', old_targets: ['a'], new_targets: [] } };
  await assert.rejects(validateMigrationReceipts({
    root, receipts: { ...receipts, entries: [...entries, other] },
    changes: [...changes, other.change], records, before, actual,
  }), /exactly three/);
  const first = entries[0];
  first.source_admission.sha256 = digest({ units: {} });
  const { review, ...packet } = first;
  review.packet_sha256 = digest(packet);
  await assert.rejects(validateMigrationReceipts({ root, receipts, changes, records, before, actual }),
    /binding drifted/);
} finally {
  await rm(root, { recursive: true, force: true });
}
console.log('EveryAILaw instrument enforcer withdrawal checks passed.');
