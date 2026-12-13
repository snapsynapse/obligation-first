// Local fixtures exercise the one-way transition independently of an owner checkout.
import assert from 'node:assert/strict';
import { checkSwansonState, checkSwansonWithdrawal } from './lib/ail-swanson-retirement.mjs';
import { digest, relationshipChanges } from './lib/relationship-migrations.mjs';

const adopter = 'https://aiincidentlaw.org/';
const notices = [
  ['allegation/aiel-2026-019-allegation', 'Allegation'],
  ['party/aiel-2026-019-deployer', 'Party'],
  ['proceeding/aiel-2026-019-proceeding', 'Proceeding'],
  ['authority/u-s-district-court-western-district-of-texas', 'Authority'],
  ['determination/aiel-2026-019-determination', 'Determination']
].map(([path, type]) => ({
  '@id': adopter + path + '.json', '@type': 'of:Tombstone', former_type: 'of:' + type,
  deprecated: true, projection_basis: 'curated-retirement'
}));
const original = notices.map((r, i) => i === 4 ? r : {
  '@id': r['@id'], '@type': r.former_type, projection_basis: 'native-record-projection'
});
const state = records => ({ adopter, provenance_claims: Object.fromEntries(
  records.map(r => [r['@id'], { projection_basis: r.projection_basis }])) });
const before = state(original);
assert.equal(checkSwansonState(before, original), false);
assert.equal(checkSwansonState(before, notices), true);
assert.equal(checkSwansonState({ ...before, adopter: 'https://example.org/' }, notices), false);
assert.equal(checkSwansonState(state(notices), notices), false);
for (const prior of [before, state(notices)]) {
  for (const [i, notice] of notices.entries()) {
    for (const patch of [{ '@type': notice.former_type }, { deprecated: false },
      { former_type: 'of:Other' }, { projection_basis: 'native-record-projection' }]) {
      assert.throws(() => checkSwansonState(prior, notices.with(i, { ...notice, ...patch })), /Invalid or reactivated/);
    }
    assert.throws(() => checkSwansonState(prior, notices.filter(r => r !== notice)), /exactly once/);
    assert.throws(() => checkSwansonState(prior, [...notices, notice]), /exactly once/);
  }
}
const [allegation, party, proceeding, court] = notices.map(n => n['@id']);
const exact_edges = [
  [allegation, 'related_to', adopter + 'incident/aiel-2026-019#ai-system'],
  [allegation, 'related_to_party', party],
  [court, 'sameAs', 'https://wikidata.org/entity/Q7891837'],
  [proceeding, 'hasAllegation', allegation],
  [proceeding, 'heardBy', court],
  [proceeding, 'parties', party]
];
const changes = relationshipChanges({ exact_edges }, {});
const check = (delta, base = 'fixture') => checkSwansonWithdrawal({ before, changes: delta, base, digest });
await assert.rejects(check(changes, ''), /committed owner comparison/);
// Correct edges alone cannot grant a withdrawal with a synthetic baseline.
await assert.rejects(check(changes), /Unreviewed prior AIL fingerprint/);
for (const delta of [changes.slice(1), [...changes, changes[0]],
  ...[{ kind: 'nested' }, { subject: party }, { predicate: 'sameAs' },
    { old_targets: [party] }, { new_targets: [court] }].map(patch => changes.with(0, { ...changes[0], ...patch }))]) {
  await assert.rejects(check(delta), /Only the six reviewed/);
}
console.log('AIL Swanson retirement checks passed (identity continuity, reactivation and exact withdrawals).');
