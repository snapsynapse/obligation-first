import assert from 'node:assert/strict';
import { digest } from './lib/eal-category-retirement.mjs';
import { legislatureOwners, LEGISLATURE_LINK } from './lib/publedge-legislature-withdrawal.mjs';

const unit = 'metadata:wikidata_qid';
const params = { changes: [], records: [], entries: [] };
const sources = new Map();
for (const [id, qid, verified] of [['utah-legislature', 'Q7892726', '2026-04-21'], ['colorado-legislature', 'Q515231', '2026-05-21']]) {
  const subject = 'https://publedge.org/authority/' + id + '.json';
  const file = 'data/examples/authorities/' + id + '.md';
  const pointer = '/records/' + file.replaceAll('/', '~1');
  const change = { kind: 'top', subject, predicate: 'sameAs', old_targets: ['https://wikidata.org/wiki/' + qid], new_targets: [] };
  params.changes.push(change);
  params.entries.push({ change, source_admission: { pointer, adapter: { name: LEGISLATURE_LINK }, reviewed_units: [unit] } });
  params.records.push({ '@id': subject, '@type': 'of:Authority', 'pub:id': id, verified,
    'pub:evidence_inputs': [{ kind: 'authority', native_path: file, canonical_unit: null, canonical_sha256: digest(file),
      review_packet_sha256: digest(pointer), admission_status: 'reviewed-changes' }] });
  sources.set(pointer, { record_sha256: digest(file), review: { packet_sha256: digest(pointer) },
    units: { [unit]: { before_sha256: digest(qid), after_sha256: null, candidate_content: null } } });
}
const check = (input, db) => legislatureOwners({ ...input, readAdmission: async ref => db.get(ref.pointer) });
assert.equal((await check(params, sources)).size, 2);
for (const mutate of [
  p => p.changes.pop(),
  p => p.changes[0].old_targets.push('https://example.org/'),
  p => p.changes[0].new_targets.push('https://example.org/'),
  p => { p.changes[1].predicate = 'issuedBy'; },
  p => { p.records[0].sameAs = []; },
  p => { p.records[1].verified = '2026-12-30'; },
  p => { p.entries[0].source_admission.pointer = p.entries[1].source_admission.pointer; },
  (p, source) => { source.units[unit].before_sha256 = digest('Q1'); },
  (p, source) => { source.units['metadata:name'] = {}; },
  (p, source) => { source.record_sha256 = digest('unbound'); }
]) {
  const input = structuredClone(params), db = structuredClone(sources);
  mutate(input, db.values().next().value);
  await assert.rejects(check(input, db));
}
console.log('PubLedge legislature identity withdrawal passed (11 cases).');
