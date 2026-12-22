// Compare committed owner evidence only. No live retrieval or baseline writes.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { validateIdentifierContinuityDetailed } from '../../../scripts/lib/identifier-continuity.mjs';

const root = fileURLToPath(new URL('../../../../every-ai-law/', import.meta.url));
const before = '87d1611e4dfb9c477cc579d1443fd121a71bcda0';
const after = 'eaf7e4db470560a4511728defe5c6dcbfedb0f1f';
const candidate = '224abf88814cf0ea205a529c0a3ad9724f82e85e';
const bytes = (rev, file) => execFileSync('git', ['-C', root, 'show', rev + ':' + file], { maxBuffer: 16 * 1024 * 1024 });
const read = (rev, file) => JSON.parse(bytes(rev, file));
const delta = read(after, 'design/evidence/source-admission-projection-delta-2026-09-08.json');
const baseline = 'tests/fixtures/of-identifier-continuity.json';
const api = 'docs/api/v1/of/';
function inventory(rev) {
  const index = read(rev, api + 'index.json');
  return Object.entries(index.files).flatMap(([kind, file]) => {
    const rows = read(rev, api + file)[kind];
    assert.equal(rows.length, index.counts[kind]);
    return rows.map((record, i) => ({ record, rel: file + ':' + i }));
  });
}
const ids = [];
for (const category of ['human-oversight', 'record-keeping', 'risk-assessment']) {
  const slug = 'utah-sb149-chatbot-safety-policy-' + category;
  const path = api + 'records/obligations-' + slug + '.json';
  const evidence = delta.find(item => item.path === path);
  const id = 'https://everyailaw.com/obligation/' + slug + '.json';
  ids.push(id);
  for (const [key, rev] of [['before', before], ['after', after]]) {
    assert.equal(createHash('sha256').update(bytes(rev, path)).digest('hex'), evidence[key + '_sha256']);
    const row = read(rev, path);
    for (const [field, change] of Object.entries(evidence.changes)) {
      assert.deepEqual(row[field], change[key], field);
    }
  }
  const [old, corrected, now] = [before, after, candidate].map(rev => read(rev, path));
  assert.equal(old['@type'], 'of:Obligation');
  assert.notEqual(old.source, corrected.source);
  assert.notDeepEqual(old.applicability, corrected.applicability);
  assert.notEqual(old.content, corrected.content);
  for (const row of [corrected, now]) {
    assert.equal(row['@type'], 'of:Permission');
    assert.equal(row['@id'], id);
    for (const field of ['@id', 'eal:id', 'created_by', 'isCategorizedBy', 'source_locator']) {
      assert.ok(Object.hasOwn(old, field));
      assert.deepEqual(row[field], old[field], field);
    }
  }
  console.log(category, old['@type'], 'to', now['@type'], 'both digests verified');
}
const prior = read(before, baseline);
const updated = read(after, baseline);
const expected = structuredClone(prior);
for (const item of expected.identifiers) if (ids.includes(item.id)) item.type = 'of:Permission';
assert.deepEqual(updated, expected);
const entries = inventory(candidate);
for (const [label, rows, fixture, drift] of [
  ['prior', inventory(before), prior, false],
  ['correction against prior', inventory(after), prior, true],
  ['correction against updated', inventory(after), updated, false],
  ['candidate against prior', entries, prior, true],
  ['candidate against current', entries, read(candidate, baseline), false]
]) {
  const { local } = validateIdentifierContinuityDetailed(rows, fixture);
  assert.deepEqual(local.failures.map(f => f.id).sort(), drift ? ids : []);
  assert(local.failures.every(f => f.code === 'OF-CONTINUITY-TYPE-DRIFT'));
  console.log(label, fixture.identifiers.length, 'to', rows.length, local.status, local.failures.length);
}
