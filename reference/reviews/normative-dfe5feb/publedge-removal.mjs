// In-memory counterfactual only. No owner baseline, approval or HTTP claim is created.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createContinuityBaseline, validateIdentifierContinuityDetailed } from '../../../scripts/lib/identifier-continuity.mjs';

const root = fileURLToPath(new URL('../../../../publedge/', import.meta.url));
const prior = 'daaa44a3c3bab7b461e693588cff874dc4c01dd8'; // v0.1.3
const candidate = '095777641f17c3fe9cc7b87845653f87df68d064';
const read = (rev, path) => JSON.parse(execFileSync('git', ['-C', root, 'show', rev + ':' + path]));
const entries = rev => {
  const api = 'docs/api/v1/of/';
  const { files, counts } = read(rev, api + 'index.json');
  return Object.entries(files).flatMap(([kind, file]) => {
    const rows = read(rev, api + file)[kind];
    assert.equal(rows.length, counts[kind]);
    return rows.map((record, i) => ({ record, rel: file + ':' + i }));
  });
};

const old = entries(prior);
const current = entries(candidate);
const adopter = 'https://publedge.org/';
const id = adopter + 'determination/us-ut-oaip-jia-2026-001-issuance.json';
const find = (rows, target) => rows.find(({ record }) => record['@id'] === target)?.record;
const former = find(old, id);
assert.equal(former['@type'], 'of:Determination');
assert.equal(find(current, id), undefined);
const draft = find(current, former.target_instrument);
assert.equal(draft['@type'], 'of:Instrument');
assert.equal(draft.lifecycle_status, 'proposed');
assert.equal(draft.embodies_determination, undefined);
const baseline = createContinuityBaseline({ adopter, release: 'v0.1.3', entries: old });
const fixture = { id, reviewed: '2026-12-21', replacement_status: 'none',
  reason: 'Synthetic control for withdrawal of an unsupported issuance assertion.' };
for (const [label, input] of [
  ['current baseline', read(candidate, 'tests/fixtures/of-identifier-continuity.json')],
  ['earlier inventory', baseline],
  ['no replacement', { ...baseline, reviewed_retirements: [fixture] }],
  ['draft as replacement', { ...baseline, reviewed_retirements: [
    { ...fixture, replacement_status: 'replaced', replaced_by: [draft['@id']] }
  ] }]
]) {
  const { local, http } = validateIdentifierContinuityDetailed(current, input);
  console.log(label, input.identifiers.length, 'to', current.length, local.status,
    local.failures.map(f => [f.code, f.id]), 'HTTP', http.status);
}
