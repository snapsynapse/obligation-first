import assert from 'node:assert/strict';
import { digest } from './eal-category-retirement.mjs';

export const LEGISLATURE_LINK = 'publedge-legislature-wikidata-withdrawal-v1';
const unit = 'metadata:wikidata_qid';
const identities = new Map([
  ['utah-legislature', ['Q7892726', '2026-04-21']],
  ['colorado-legislature', ['Q515231', '2026-05-21']],
]);

// Bind both withdrawals to the prior identifiers and their native admission units.
export async function legislatureOwners({ changes, entries, records, readAdmission }) {
  const owners = new Map();
  assert.equal(changes.length, identities.size);
  for (const [id, [qid, verified]] of identities) {
    const subject = 'https://publedge.org/authority/' + id + '.json';
    const file = 'data/examples/authorities/' + id + '.md';
    const change = changes.find(item => item.subject === subject);
    assert.deepEqual(change, { kind: 'top', subject, predicate: 'sameAs',
      old_targets: ['https://wikidata.org/wiki/' + qid], new_targets: [] });
    const matches = records.filter(record => record['@id'] === subject);
    assert.equal(matches.length, 1);
    const [record] = matches;
    assert.equal(record['@type'], 'of:Authority');
    assert.equal(record['pub:id'], id);
    assert.equal(record.verified, verified);
    assert.equal(Object.hasOwn(record, 'sameAs'), false);
    const ref = entries.find(entry => entry.change.subject === subject).source_admission;
    assert.deepEqual(ref.adapter, { name: LEGISLATURE_LINK });
    assert.equal(ref.pointer, '/records/' + file.replaceAll('/', '~1'));
    assert.deepEqual(ref.reviewed_units, [unit]);
    const admitted = await readAdmission(ref);
    assert.deepEqual(Object.keys(admitted.units), [unit]);
    assert.equal(admitted.units[unit].before_sha256, digest(qid));
    assert.equal(admitted.units[unit].after_sha256, null);
    assert.equal(admitted.units[unit].candidate_content, null);
    const inputs = record['pub:evidence_inputs'].filter(x => x.kind === 'authority' && x.native_path === file && x.canonical_unit === null);
    assert.equal(inputs.length, 1);
    assert.equal(inputs[0].canonical_sha256, admitted.record_sha256);
    assert.equal(inputs[0].review_packet_sha256, admitted.review.packet_sha256);
    assert.equal(inputs[0].admission_status, 'reviewed-changes');
    owners.set(subject, file);
  }
  return owners;
}
