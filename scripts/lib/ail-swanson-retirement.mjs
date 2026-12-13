// One editorial withdrawal, not a source admission adapter. The owner decided
// that this legacy matter is historical only. No new native fact is accepted.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const owner = 'https://aiincidentlaw.org/';
const allegation = owner + 'allegation/aiel-2026-019-allegation.json';
const party = owner + 'party/aiel-2026-019-deployer.json';
const proceeding = owner + 'proceeding/aiel-2026-019-proceeding.json';
const court = owner + 'authority/u-s-district-court-western-district-of-texas.json';
const previous = owner + 'determination/aiel-2026-019-determination.json';
const retired = new Map([
  [allegation, 'of:Allegation'], [party, 'of:Party'],
  [proceeding, 'of:Proceeding'], [court, 'of:Authority']
]);
const withdrawals = [
  [allegation, 'related_to', owner + 'incident/aiel-2026-019#ai-system'],
  [allegation, 'related_to_party', party],
  [court, 'sameAs', 'https://wikidata.org/entity/Q7891837'],
  [proceeding, 'hasAllegation', allegation],
  [proceeding, 'heardBy', court],
  [proceeding, 'parties', party]
].map(([subject, predicate, target]) => ({
  kind: 'top', subject, predicate, old_targets: [target], new_targets: []
}));

const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// No grant on an archive, a replay, or a later migration. An already-retired
// identity cannot be restored through an addition-only diff or --write.
export function checkSwansonState(before, records) {
  if (before.adopter !== owner) return false;
  const claims = before.provenance_claims ?? {};
  const wasRetired = id => claims[id]?.projection_basis === 'curated-retirement';
  const transitioning = [...retired.keys()].some(id =>
    claims[id] && !wasRetired(id) && records.some(r => r['@id'] === id && r['@type'] === 'of:Tombstone'));
  for (const [id, type] of [...retired, [previous, 'of:Determination']]) {
    if (!wasRetired(id) && !transitioning) continue;
    const matches = records.filter(r => r['@id'] === id);
    assert.equal(matches.length, 1, 'Swanson notice must resolve exactly once: ' + id);
    const notice = matches[0];
    assert.ok(notice['@type'] === 'of:Tombstone' && notice.former_type === type &&
      notice.deprecated === true && notice.projection_basis === 'curated-retirement',
      'Invalid or reactivated Swanson notice: ' + id);
  }
  return transitioning;
}

export async function checkSwansonWithdrawal({ before, actual, changes, entries, base, git, readOwner, digest }) {
  assert.ok(base, 'Swanson withdrawal requires a committed owner comparison');
  assert.deepEqual(changes, withdrawals, 'Only the six reviewed Swanson withdrawals are allowed');
  assert.equal(digest(before), 'e000247d7b17fe9ee9705030e2ee09b0b7ca33647a1413ce690685fc45fb050d', 'Unreviewed prior AIL fingerprint');
  const tree = git(['rev-parse', '--verify', base + ':api/v1/of/records']);
  assert.equal(tree.status, 0, 'Missing committed AIL records');
  assert.equal(tree.stdout.trim(), '77e6a18f8264c8f8f318f4da675c392f7fc7d1f4', 'Prior AIL records differ from v0.4.5');

  // The plan pins the exact paths, reasons, previous raw hashes and the
  // pre-existing determination notice. It cannot authorize a source change.
  const plan = JSON.parse(await readOwner('ops/q3-retirements.json'));
  assert.equal(digest(plan), '4fb7781ccfe810f4b1d4a27b049c693aac11077a7e39abca44eac554c7c39ab5', 'Swanson retirement plan changed');
  for (const [file, expected] of [
    ['data/data.json', '632c4491587c6bfe833a0be1c9ff2c88e2da0e8fdcd0be943a4bb95d3143a8a0'],
    ['data/admission/receipts.json', '147daece6b060ed975df0b034a148935ada2ba36be9fdda85b9cd45d5ceeb244'],
    ['tests/fixtures/of-relationship-migrations.json', 'cfb4c9f5a95a2e3dc2d3cb2dd795e407415ea3e72ee625b717c4d9e401f9eb0d']
  ]) {
    const prior = git(['show', base + ':' + file]);
    assert.ok(prior.status === 0 && sha(prior.stdout) === expected, 'Unreviewed prior input: ' + file);
    assert.equal(sha(await readOwner(file)), expected, 'Swanson withdrawal cannot change ' + file);
  }

  // Fingerprints omit some content (e.g. notes). Bind all 357 parsed records
  // and their paths too, including the unchanged fifth notice and shared links.
  const inventory = entries.map(e => [e.rel, e.record]).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  assert.equal(digest(inventory), '347ab855c090363389037aeaf5c03fb97010b49c6bc683edf59cc9b865fa5fc8', 'Unreviewed AIL record content or path');
  assert.equal(digest(actual), 'ce00ed088b845d3833fada0aa096ff91df8d5981e90af9c145cbc4a5ade3b6c4', 'Unreviewed AIL candidate fingerprint');
}
