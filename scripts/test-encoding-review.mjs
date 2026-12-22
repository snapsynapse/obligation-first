import assert from 'node:assert/strict';
import { reviewOtherEngines } from './lib/encoding-review.mjs';
import { recordReviewDigest } from './lib/conformance.mjs';

const record = { '@id': 'https://example.org/term/a.json', executableEncoding:
  ['a', 'b'].map(key => ({ kind: 'other', uri: 'https://example.org/' + key })) };
const review = { id: record['@id'], recordSha256: recordReviewDigest(record),
  references: record.executableEncoding.map(({ uri }, i) => ({ uri, engine: 'engine-' + i, evidence: 'fixture-' + i })) };
assert.equal(reviewOtherEngines(record), 'pending');
assert.equal(reviewOtherEngines(record, review), 'supported');
assert.equal(reviewOtherEngines({ ...record, notes: 'changed' }, review), 'pending');
for (const edit of [{ evidence: '' }, { uri: review.id }, { engine: '' }]) {
  const changed = structuredClone(review);
  Object.assign(changed.references[0], edit);
  assert.equal(reviewOtherEngines(record, changed), 'pending');
}
review.references[1].engine = ' ENGINE-0 ';
assert.equal(reviewOtherEngines(record, review), 'rejected');
assert.equal(reviewOtherEngines({ ...record, executableEncoding: record.executableEncoding[0] }), 'not-applicable');
