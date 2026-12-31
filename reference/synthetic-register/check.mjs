import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8');
const records = readdirSync(new URL('records/', import.meta.url)).sort()
  .map(file => JSON.parse(read('records/' + file)));
const quote = read('README.md').split('\n').find(line => line.startsWith('> ')).slice(2);
function inspect(rows) {
  assert.equal(rows.length, 4);
  const byId = new Map(rows.map(row => [row['@id'], row]));
  assert.equal(byId.size, rows.length);
  const duty = rows.find(row => row['@type'] === 'of:Requirement');
  const term = byId.get(duty.created_by[0]);
  assert.equal(term['@type'], 'of:Term');
  const rule = byId.get(term.parent_instrument);
  assert.equal(rule?.['@type'], 'of:Instrument', 'missing instrument');
  const board = byId.get(rule.issuedBy[0]);
  assert.equal(board['@type'], 'of:Authority');
  assert.equal(term.text, quote, 'quotation mismatch');
  assert.equal(rule.enacted, '2026-09-20');
  assert.equal(rule.effective, '2026-10-15');
  assert.ok(rule.enacted <= '2026-09-30' && '2026-09-30' < rule.effective);
  assert.equal(rule.enforcedBy, undefined);
  const csv = [duty, term, rule, board].map((row, i, all) =>
    [row['@id'], row['@type'], all[i + 1]?.['@id'] ?? ''].join(','));
  assert.equal(read('links.csv'), ['id,type,follow', ...csv, ''].join('\n'));
}
inspect(records);
for (const [field, value, error] of [
  ['parent_instrument', 'https://example.org/missing', /missing instrument/],
  ['text', 'Give advance notice.', /quotation mismatch/],
]) {
  const copy = structuredClone(records);
  copy.find(row => row['@type'] === 'of:Term')[field] = value;
  assert.throws(() => inspect(copy), error);
}
console.log('4 records, future start, unknown enforcement, 2 rejected mutations.');
