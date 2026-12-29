// The owner withdrew three examples. Only this one complete transition can
// replace their 25 relationships with 15 notices. No live assertion is added.
import assert from 'node:assert/strict';

export function isPubledgeRetirement(before, records) {
  return before.adopter === 'https://publedge.org/' &&
    records.some(r => r['@type'] === 'of:Tombstone' && before.provenance_dates?.[r['@id'] + '|verified']);
}

export async function checkPubledgeRetirement({before, actual, changes, entries, base, git, readOwner, digest}) {
  assert.ok(base, 'PubLedge retirement needs a committed comparison');
  const tree = git(['rev-parse', '--verify', base + ':docs/api/v1/of/records']);
  assert.equal(tree.status, 0, 'Missing PubLedge records');
  assert.equal(tree.stdout.trim(), 'af45a8a0987cb6555978b53fbb0fa9856fd05d98', 'Unexpected prior PubLedge tree');
  assert.equal(digest(before), '674b946b7ef84e52ce9775762cfb185a72740fd8f01c5afa280ac42f0d5a7167', 'Unexpected prior PubLedge fingerprint');
  assert.equal(digest(changes), '05aa06ef83ad42a101ffaf7c4c927f6aa400f0ff8fe815b3479cefa2e6f2fae8', 'Unreviewed PubLedge edge change');
  for (const [file, pin] of [
    ['data/admission/sources/publedge-catalog/retirements-2026-12-29.json', '1163004dd0712be5b613bacc35424254c89420c2b9c821f20e3e21ff6347d6e4'],
    ['data/admission/receipts.json', '51942c69cf87b4d353f2783edee4279223deebe1f07358817f8b7c2a710764f7'],
    ['data/examples/mapping/index.yml', 'fea74595a731f46cb86e02ca1210fba86d1e73721d813063398692ae07f399e1'],
    ['tests/fixtures/of-relationship-migrations.json', 'b68538dad408eac65256e409c9d545dba4ff259557c69f82e3fe2871b535bb41']
  ]) assert.equal(digest((await readOwner(file)).toString('utf8')), pin, 'Unexpected PubLedge input: ' + file);

  // Include paths and the complete content of all 115 survivors and 15
  // notices, even fields outside the structural fingerprint.
  const inventory = entries.map(e => [e.rel, e.record]).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  assert.equal(digest(inventory), '0f9e1fc7f8a39f50fadd871d6b9453851c51bfff5cbfa6c7b1643a27b1ebfc9a', 'Unexpected PubLedge record or path');
  assert.equal(digest(actual), 'e008549df46e65b4eb5e0d3f8db2762099edfb4d29e1909d25df53156f4db766', 'Unreviewed PubLedge fingerprint');
}
