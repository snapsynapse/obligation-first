import assert from 'node:assert/strict';
import { checkEnforcementWithdrawal, checkIdentityWithdrawal, verifyRemovalSet } from './lib/identity-withdrawal.mjs';
import { digest } from './lib/relationship-migrations.mjs';

for (const predicate of ['sameAs', 'exactMatch', 'enforcedBy']) {
  const subject = 'local';
  const retained = ['case', 'issuedBy', subject];
  const input = {
    predicate, count: 1, records: [{ '@id': subject }],
    before: { exact_edges: [[subject, predicate, 'wrong'], retained] },
    actual: { exact_edges: [retained] },
    changes: [{ subject, kind: 'top', predicate, old_targets: ['wrong'], new_targets: [] }]
  };
  verifyRemovalSet(input);
  for (const mutate of [
    x => x.changes[0].new_targets.push('replacement'),
    x => x.changes[0].old_targets[0] = 'other',
    x => x.records[0].deprecated = true,
    x => x.records[0][predicate] = ['wrong'],
    x => x.actual.exact_edges.pop(),
    x => x.actual.nested_edges = [['unexpected']],
    x => x.actual.provenance_dates = ['renewed'],
    x => x.changes.length = 0
  ]) {
    const copy = structuredClone(input);
    mutate(copy);
    assert.throws(() => verifyRemovalSet(copy), assert.AssertionError);
  }
  await assert.rejects(checkIdentityWithdrawal({
    ...input, before: { adopter: 'https://publedge.org/' }, digest,
    readOwner: async () => JSON.stringify({ changes: input.changes })
  }), /Unreviewed identity migration receipt/);
}

await assert.rejects(checkEnforcementWithdrawal({
  digest, readOwner: async () => JSON.stringify({ changes: [], bases: {} })
}), /Unreviewed enforcement migration receipt/);
