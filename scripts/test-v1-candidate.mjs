import assert from 'node:assert/strict';
import { sha256 } from './lib/conformance-report-io.mjs';
import { candidateScope, inventoryDigest, pins, scopeFile, scopeKind, scopeSummary, verifyScope } from './lib/v1-candidate-scope.mjs';
import { migrateClaims, verifyExclusions } from './prepare-v1-candidate.mjs';

const records = new Map([
  ['claim', { '@type': 'of:Allegation', text: 'account' }],
  ['case', { hasAllegation: ['claim'] }],
  ['position', { content: 'qualified', '@type': 'of:Restriction' }]
]);
const ledger = [
  { subject: 'claim', predicate: '@type', object: 'of:Allegation' },
  { subject: 'case', predicate: 'hasAllegation', object: 'claim' },
  { subject: 'position', predicate: 'content', object: { sha256: sha256('qualified') } }
];
verifyExclusions(ledger, records);
assert.throws(() => verifyExclusions([...ledger, ledger[0]], records), /DUPLICATE_EXCLUSION/);
for (const [index, object, code] of [[0, 'of:Term', /STALE_VALUE/], [1, 'other', /STALE_EDGE/],
    [2, { sha256: sha256('other') }, /STALE_CONTENT/]]) {
  const changed = structuredClone(ledger);
  changed[index].object = object;
  assert.throws(() => verifyExclusions(changed, records), code);
}

const kept = { '@id': 'held', '@type': 'of:Allegation', text: 'account', id: 'held' };
const migrated = { '@id': 'ok', '@type': 'of:Allegation', text: 'claim', summary: 'claim', id: 'ok' };
const files = new Map([['api/allegations.json', JSON.stringify({ allegations: [kept, migrated] })]]);
for (const row of [kept, migrated]) for (const dir of ['api/records/', 'allegation/'])
  files.set(dir + row.id + '.json', JSON.stringify(row));
const broken = new Map(files);
broken.set('allegation/ok.json', JSON.stringify(kept));
assert.throws(() => migrateClaims(broken, 'api', new Set(['held'])), /CLAIM_COPY_DRIFT/);
assert.throws(() => migrateClaims(new Map(files), 'api', new Set()), /CLAIM_TEXT_CHANGED/);
assert.throws(() => migrateClaims(new Map(files), 'api', new Set(['held','ok'])), /EXCLUDED_CLAIM_CHANGED/);
assert.deepEqual(migrateClaims(files, 'api', new Set(['held'])), ['ok']);
const [retained, changed] = JSON.parse(files.get('api/allegations.json')).allegations;
assert.deepEqual(retained, kept);
assert.deepEqual(changed, { '@id': 'ok', '@type': 'of:Allegation', id: 'ok', summary: 'claim' });
for (const row of [retained, changed]) for (const dir of ['api/records/', 'allegation/'])
  assert.deepEqual(JSON.parse(files.get(dir + row.id + '.json')), row);

// Synthetic inventories exercise report integrity without requiring owner clones.
const owners = Object.keys(pins);
const report = { inputs: [], accepted_level: null, spec: { version: '1.0.0' },
  scope: { mode: 'development', owners, semantics_profile: 'v1-candidate', excluded: [],
    runs: owners.map(owner => ({ owner, id: owner, level: 2 })) } };
assert.deepEqual(candidateScope({ ...report, spec: { version: '0.6.9' } }), []);
assert.throws(() => candidateScope(report), /CANDIDATE_SCOPE_MODE/);
const synthetic = structuredClone(pins);
for (const [owner, pin] of Object.entries(synthetic)) {
  const data = [['profile', pin.profile], ['profile-manifest', pin.manifest], ['aggregate-individual', sha256(owner)]];
  pin.candidate = inventoryDigest(data.map(([kind, hash]) => [sha256(kind), hash]));
  for (const [kind, hash] of [...data, [scopeKind, pin.exclusions]]) {
    report.inputs.push({ owner, kind, path: 'files/' + sha256(kind === scopeKind ? scopeFile : kind),
      id: 'input-' + report.inputs.length, sha256: hash });
  }
}
assert.throws(() => candidateScope(report), /CANDIDATE_SCOPE_STALE/);
report.scope.excluded = candidateScope(report, synthetic);
assert.deepEqual(report.scope.excluded.map(x => x.rationale.assertions), [74,6,18]);
assert.match(scopeSummary(report), /74 assertions/);
verifyScope(report, synthetic);
for (const mutation of [
  r => r.scope.excluded.pop(),
  r => r.scope.excluded[0].rationale.assertions--,
  r => r.scope.excluded[0].rationale.counts['category-fit']--,
  r => r.inputs.pop(),
  r => { r.inputs[0].sha256 = sha256('different'); },
  r => { r.inputs[2].sha256 = sha256('stale'); },
  r => { r.inputs[3].sha256 = sha256('missing'); },
  r => { r.scope.mode = 'exact-source'; },
  r => { r.accepted_level = 2; },
  r => { r.spec.version = '1.0.1'; },
  r => { r.scope.runs[1].level = 3; }
]) {
  const altered = structuredClone(report);
  mutation(altered);
  assert.throws(() => verifyScope(altered, synthetic), /CANDIDATE_SCOPE/);
}
console.log('Candidate controls passed for assertion bindings, retained claims, summary migration and scoped report drift.');

// The third argument supplies synthetic inventory pins only in this test.
// Requests have no pin overrides. Source review and aggregation run separately.
const next = structuredClone(synthetic);
const rehearsal = structuredClone(report);
const changedRecord = rehearsal.inputs.find(i => i.owner === 'publedge' && i.kind === 'aggregate-individual');
changedRecord.sha256 = sha256('successor');
next.publedge.candidate = inventoryDigest(rehearsal.inputs
  .filter(i => i.owner === 'publedge' && i.kind !== scopeKind)
  .map(i => [i.path.slice(6), i.sha256]));
const run = value => candidateScope(value, synthetic, next);
assert.deepEqual(run(rehearsal), report.scope.excluded);
const exact = structuredClone(rehearsal);
exact.scope.mode = 'exact-source';
exact.sources = [...owners, 'spec', 'verifier'].map(owner => ({
  owner, role: owners.includes(owner) ? 'adopter' : owner,
  identity: { kind: 'git', revision: 'a'.repeat(40), tree: 'b'.repeat(40), dirty: false }
}));
assert.deepEqual(run(exact), report.scope.excluded);
assert.throws(() => run({ ...exact, inputs: report.inputs }), /CANDIDATE_SCOPE_MODE/);
for (const change of [
  x => x.sources.pop(),
  x => x.sources.push(x.sources[0]),
  x => { x.sources[1].role = 'spec'; },
  x => { x.sources[2].identity.dirty = true; },
  x => { x.sources[0].identity.kind = 'archive'; },
  x => { x.sources[0].identity.tree = ''; },
  x => { x.sources.at(-1).identity.revision = 'c'.repeat(40); },
  x => { x.sources.at(-1).identity.tree = 'c'.repeat(40); },
  x => { x.accepted_level = 2; },
  x => { x.scope.runs[0].level = 3; },
  x => { x.inputs.find(i => i.kind === scopeKind).sha256 = sha256('removed hold'); },
  x => { x.inputs.find(i => i.owner === 'every-ai-law').sha256 = sha256('other revision'); },
  x => { x.inputs.find(i => i.owner === 'publedge').sha256 = sha256('unreviewed'); }
]) {
  const altered = structuredClone(exact);
  change(altered);
  assert.throws(() => run(altered), /CANDIDATE_SCOPE/);
}
console.log('Successor scope retains all three ledgers and requires matching, clean source identities.');

// Exact-source acceptance requires all three revised inventories together.
const third = structuredClone(next);
const refreshed = structuredClone(exact);
for (const owner of owners) {
  refreshed.inputs.find(i => i.owner === owner && i.kind === 'aggregate-individual').sha256 = sha256('review-' + owner);
  third[owner].candidate = inventoryDigest(refreshed.inputs
    .filter(i => i.owner === owner && i.kind !== scopeKind)
    .map(i => [i.path.slice(6), i.sha256]));
}
const review = value => candidateScope(value, synthetic, next, third);
assert.deepEqual(review(refreshed), report.scope.excluded);
assert.deepEqual(review(exact), report.scope.excluded);
for (const owner of owners) {
  const mixed = structuredClone(refreshed);
  mixed.inputs = mixed.inputs.map((i, index) => i.owner === owner ? exact.inputs[index] : i);
  assert.throws(() => review(mixed), /CANDIDATE_SCOPE_STALE/);
}

const fourth = structuredClone(third);
const limited = structuredClone(refreshed);
for (const owner of owners) {
  limited.inputs.find(i => i.owner === owner && i.kind === 'aggregate-individual').sha256 = sha256('source-' + owner);
  fourth[owner].candidate = inventoryDigest(limited.inputs
    .filter(i => i.owner === owner && i.kind !== scopeKind)
    .map(i => [i.path.slice(6), i.sha256]));
}
const scoped = value => candidateScope(value, synthetic, next, third, fourth);
assert.deepEqual(scoped(limited), report.scope.excluded);
assert.deepEqual(scoped(refreshed), report.scope.excluded);
for (const owner of owners) {
  const mixed = structuredClone(limited);
  mixed.inputs = mixed.inputs.map((i, index) => i.owner === owner ? refreshed.inputs[index] : i);
  assert.throws(() => scoped(mixed), /CANDIDATE_SCOPE_STALE/);
}
