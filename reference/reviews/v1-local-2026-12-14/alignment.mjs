// Synthetic structural tests. No XML translation or legal inference.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { OF_CONTEXT, loadSchemas, validateRecordShapes, validateRecordGraphDetailed } from '../../../scripts/lib/adopter-kit.mjs';
import { validateJsonLdRecord } from '../../../scripts/lib/jsonld-contract.mjs';

const schemas = await loadSchemas(fileURLToPath(new URL('../../../schema/', import.meta.url)));
const contextDocument = JSON.parse(await readFile(new URL('../../../schema/context.jsonld', import.meta.url)));
const id = key => 'https://example.org/library/' + key;
const of = 'https://w3id.org/of/v1/';
const entry = (key, type, fields) => ({ rel: key + '.json', record: {
  '@context': OF_CONTEXT, '@id': id(key), '@type': 'of:' + type, ...fields } });
const term = (key, summary, links = {}) => entry(key, 'Term', { parent_instrument: id('policy'), summary, ...links });
const duty = (key, type, title, source, fields = {}) => entry(key, type, { title, created_by: id(source), ...fields });
const records = [
  entry('policy', 'Instrument', { title: 'Synthetic library policy' }),
  term('default', 'Readers must return books within two weeks.'),
  term('archive', 'Archive loans take priority over the default rule.', { defeats: [id('default')] }),
  term('hold', 'Books on hold must not be renewed.'),
  term('staff', 'Staff may renew held books despite the hold rule.', { rebuts: [id('hold')] }),
  term('closure', 'The return deadline does not apply during a closure.', { undercuts: [id('default')] }),
  duty('return', 'Requirement', 'Return the book', 'default'),
  duty('no-renewal', 'Restriction', 'Do not renew', 'hold'),
  duty('renewal', 'Permission', 'Staff may renew', 'staff'),
  duty('repair', 'Reparation', 'Submit a late return notice', 'default', { triggers_on_violation_of: [id('return')] }),
  duty('unknown', 'Obligation', 'Operator undetermined', 'archive'),
];
const original = structuredClone(records);
assert.deepEqual(validateRecordShapes(records, schemas), []);
assert.deepEqual(validateRecordGraphDetailed(records), []);
for (const item of records) {
  const expectedIris = [of + item.record['@type'].slice(3)];
  for (const key of ['defeats','rebuts','undercuts']) if (item.record[key]) expectedIris.push(of + key);
  if (item.record.triggers_on_violation_of) expectedIris.push(of + 'triggersOnViolationOf');
  assert.deepEqual(await validateJsonLdRecord(item, { contextDocument, expectedIris }), []);
}
assert.deepEqual(records, original);
function change(key, update) {
  const copy = structuredClone(records);
  update(copy.find(item => item.rel === key + '.json').record);
  return copy;
}
const missing = validateRecordShapes(change('repair', r => delete r.triggers_on_violation_of), schemas);
assert.equal(missing.length, 1);
assert(missing[0].errors.some(e => e.params.missingProperty === 'triggers_on_violation_of'));
for (const [key, field, target, reason] of [
  ['repair', 'triggers_on_violation_of', 'repair', /cannot point to itself/],
  ['archive', 'defeats', 'absent', /missing local record/],
  ['hold', 'undercuts', 'staff', /defeats cycle/],
  ['default', 'rebuts', 'closure', /defeats cycle/],
  ['default', 'defeats', 'archive', /defeats cycle/],
]) {
  const errors = validateRecordGraphDetailed(change(key, r => { r[field] = [id(target)]; }));
  assert.equal(errors.length, 1);
  assert.match(errors[0].message, reason);
}
console.log('Passed 11 synthetic records, exact JSON-LD vocabulary and six rejection cases.');
