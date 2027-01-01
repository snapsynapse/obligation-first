import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

// The owners retain the targets, admission records and reference evidence.
// Each seal covers one complete migration including its immutable Git base.
const reviewed = {
  "https://aiincidentlaw.org/": {
    "before": "de133f2844fe0fbeeb5598342628fa8c75c86166af96749eba33e00b7b8bb9d9",
    "receipt": "aebf339c088bd0160c96f1d8746adb8ab31a2f21423836e882b527c035422e8a",
    "predicate": "sameAs",
    "count": 34
  },
  "https://publedge.org/": {
    "before": "8f28b4750e6b029f66395ee0fd0176fe9020420006901af4c79e958ebe4c219f",
    "receipt": "49ebcf13e4dda7f2efb9ba6aaa10e3726154268a2567ea54d026bc9ab1a988db",
    "predicate": "sameAs",
    "count": 1
  },
  "https://everyailaw.com/": {
    "before": "f286097367c5ad5e360540a94fe15e599545aa992bcf2b65a2dd9c11c62e8eea",
    "receipt": "989f0fcdb5df8692681e00993d80d2048a61063d8dee539754fd590faaf921f2",
    "predicate": "exactMatch",
    "count": 1
  }
};

export function isIdentityWithdrawal(before, changes, digest) {
  return changes.some(change => change.predicate === reviewed[before.adopter]?.predicate)
    && reviewed[before.adopter]?.before === digest(before);
}

export function verifyRemovalSet({ before, actual, changes, records, predicate, count }) {
  assert.equal(changes.length, count, 'Incomplete identity withdrawal');
  const subjects = new Map(records.map(record => [record['@id'], record]));
  const removed = new Set();
  for (const change of changes) {
    assert.equal(change.kind, 'top');
    assert.equal(change.predicate, predicate);
    assert.equal(change.old_targets.length, 1);
    assert.deepEqual(change.new_targets, []);
    const subject = subjects.get(change.subject);
    assert.ok(subject && !subject.deprecated && !Object.hasOwn(subject, predicate),
      'Withdrawal must retain its active subject without the withdrawn relationship');
    removed.add(JSON.stringify([change.subject, predicate, change.old_targets[0]]));
  }
  const retained = before.exact_edges.filter(edge => !removed.has(JSON.stringify(edge)));
  assert.equal(before.exact_edges.length - retained.length, count);
  assert.deepEqual(actual.exact_edges, retained, 'Unrelated relationship change');
  assert.deepEqual(actual.nested_edges, before.nested_edges);
  assert.deepEqual(actual.provenance_dates, before.provenance_dates);
}

export async function checkIdentityWithdrawal({ base, before, actual, records, changes, digest, readOwner }) {
  const pin = reviewed[before.adopter];
  const receipt = JSON.parse(await readOwner('tests/fixtures/of-identity-withdrawal.json'));
  assert.equal(digest(receipt), pin.receipt, 'Unreviewed identity migration receipt');
  assert.equal(base, receipt.base, 'Wrong identity migration receipt base');
  assert.equal(digest(before), receipt.before);
  assert.equal(digest(actual), receipt.after, 'Identity migration receipt differs from candidate');
  assert.deepEqual(changes, receipt.changes);
  verifyRemovalSet({ before, actual, records, changes, count: pin.count, predicate: pin.predicate });
  for (const [file, expected] of Object.entries(receipt.inputs)) {
    const bytes = await readOwner(file);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), expected, 'Changed identity evidence: ' + file);
  }
}

// A body may remain associated with the instrument for other functions.
// Match both signed pre-correction inventories independently of editable files.
const enforcementBases = new Set([
  '8e68e27d410df8c0918c686bb4532d840505e2c3fee568b6f2e1f2f8f49bcc8f',
  'f31b9726c6d7100a86b83c3e461af369bc00e9a9a9debe40e1503844d74acad2'
]);

export function isEnforcementWithdrawal(before, changes, digest) {
  return before.adopter === 'https://everyailaw.com/' && changes.some(c => c.predicate === 'enforcedBy')
    && enforcementBases.has(digest(before));
}

export async function checkEnforcementWithdrawal({ base, before, actual, records, changes, digest, readOwner }) {
  const receipt = JSON.parse(await readOwner('tests/fixtures/of-enforcement-review.json'));
  // The successor adds two administrative revisions with identical enforcement
  // inputs and baseline. Keep both exact receipts replayable.
  assert.ok([
    'b0ff23ecb8df092e24c845f0cf51f328334543d485f58cd2a5156fc7d3070cb1',
    '62c20536353ff0dd9320ef7d3bb61dc0273d5d0a0bb697d9db8217c9c2074da0'
  ].includes(digest(receipt)), 'Unreviewed enforcement migration receipt');
  assert.ok(Object.hasOwn(receipt.bases, base), 'Wrong enforcement migration base');
  assert.equal(receipt.bases[base], digest(before));
  assert.equal(receipt.after, digest(actual), 'Unexpected enforcement migration output');
  assert.deepEqual(changes, receipt.changes);
  verifyRemovalSet({ before, actual, changes, records, count: 5, predicate: 'enforcedBy' });
  for (const [file, expected] of Object.entries(receipt.inputs)) {
    const data = await readOwner(file);
    assert.equal(createHash('sha256').update(data).digest('hex'), expected, 'Changed function evidence: ' + file);
  }
}
