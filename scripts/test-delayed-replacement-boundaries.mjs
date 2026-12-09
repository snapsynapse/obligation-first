import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { OF_CONTEXT, loadSchemas, loadRecordDir, validateRecordShapes, validateRecordGraphDetailed, GRAPH_DIAGNOSTIC_CODES as C } from './lib/adopter-kit.mjs';
import { validateAdopterRecordSet } from './validate-adopter-records.mjs';
import { entityAgreement } from './check-entity-agreement.mjs';
import { evaluateQualifiedTime } from './lib/qualified-time.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const schemas = await loadSchemas(path.join(root, 'schema'));
const read = async name => JSON.parse(await readFile(path.join(root, name), 'utf8'));
const colorado = await read('reference/fixtures/replacement-boundaries-v1/colorado-scopes.json');
const conditional = await read('reference/fixtures/replacement-boundaries-v1/conditional-effect.json');
assert.deepEqual(evaluateQualifiedTime(conditional).errors, [], 'stored conditional fixture assertion must remain valid');
const id = name => `https://example.org/f08/${name}`;
const record = (name, type, fields) => ({ '@context': OF_CONTEXT, '@id': id(name), '@type': `of:${type}`, ...fields });
function transition() {
  return [
    record('old', 'Instrument', { title: 'Synthetic predecessor', lifecycle_status: 'in-force', operative_status: 'unknown', enforcement_status: 'unknown', computed_as_of: '2026-12-09' }),
    record('new', 'Instrument', { title: 'Synthetic enacted replacement with scoped effects', lifecycle_status: 'enacted', enacted: '2026-05-14', supersedes: [id('old')], operative_status: 'unknown', enforcement_status: 'unknown', computed_as_of: '2026-12-09' }),
    record('old-term', 'Term', { parent_instrument: id('old'), summary: 'Synthetic old provision' }),
    record('new-term', 'Term', { parent_instrument: id('new'), summary: 'Synthetic new provision' }),
    record('old-duty', 'Requirement', { title: 'Hypothetical independently supported old duty', created_by: id('old-term'), effective: '2026-01-01', operative_status: 'operative', enforcement_status: 'unknown', computed_as_of: '2026-12-09', source: id('synthetic-old-duty-evidence'), notes: 'Synthetic independent support only; not a Colorado conclusion.' }),
    record('new-duty', 'Requirement', { title: 'Future scoped new duty', created_by: id('new-term'), effective: '2027-01-01', operative_status: 'future', enforcement_status: 'unknown', computed_as_of: '2026-12-09' }),
  ];
}
let checks = 0;
function graphCase(name, records, { graph = [], conflicts = [], warnings = [] } = {}) {
  const before = structuredClone(records);
  const entries = records.map((record, index) => ({ record, rel: `fixture/${index}.json` }));
  assert.deepEqual(validateRecordShapes(entries, schemas), [], `${name}: real schemas`);
  assert.deepEqual(validateRecordGraphDetailed(entries).map(item => item.code).sort(), [...graph].sort(), `${name}: graph`);
  const adopter = validateAdopterRecordSet(entries, schemas);
  assert.deepEqual(adopter.shapeFailures, [], name);
  assert.deepEqual(adopter.graphFailures.map(message => /^\[([^\]]+)\]/.exec(message)[1]).sort(), [...graph].sort(), `${name}: adopter`);
  const agreement = entityAgreement(records);
  const codes = values => values.map(message => message.split(':', 1)[0]).sort();
  assert.deepEqual(codes(agreement.conflicts), [...conflicts].sort(), `${name}: entity conflicts`);
  assert.deepEqual(codes(agreement.warnings), [...warnings].sort(), `${name}: entity warnings`);
  assert.deepEqual(agreement.requirement_errors, [], name);
  assert.deepEqual(records, before, `${name}: warning/check changed source or inferred child effects`);
  checks++;
}
const review = ['OF-LIFECYCLE-REVIEW'];
graphCase('enacted replacement coexists with supported operative old duty and future new duty', transition(), { warnings: review });
for (const state of [undefined, 'unknown', 'superseded']) {
  const records = transition();
  if (state === undefined) delete records[0].lifecycle_status; else records[0].lifecycle_status = state;
  records[4].operative_status = 'unknown';
  graphCase(`predecessor ${state ?? 'absent'} lifecycle preserves independent unknown states`, records);
}
for (const lifecycle of ['draft', 'proposed', 'amended']) {
  const records = transition(); const successor = records[1];
  successor.lifecycle_status = lifecycle; delete successor.enacted; delete successor.supersedes;
  successor.wouldSupersede = [id('old')];
  graphCase(`${lifecycle} proposed replacement`, records);
}
for (const lifecycle of ['enacted', 'in-force', 'adopted', 'unknown']) {
  const records = transition();
  records[1].lifecycle_status = lifecycle; records[1].wouldSupersede = records[1].supersedes; delete records[1].supersedes;
  graphCase(`${lifecycle} cannot retain current wouldSupersede`, records, { graph: [C.WOULD_SUPERSEDE_LIFECYCLE] });
}
{
  const records = transition(); records[1].wouldSupersede = records[1].supersedes;
  graphCase('enacted record with both predicates retains guard', records, { graph: [C.WOULD_SUPERSEDE_LIFECYCLE], warnings: review });
  const proposed = transition(); proposed[1].lifecycle_status = 'proposed'; delete proposed[1].enacted;
  graphCase('proposed supersedes rejected by entity-stage check', proposed, { conflicts: ['OF-RELATION-STAGE'], warnings: review });
  const premature = transition(); premature[5].operative_status = 'operative';
  graphCase('future-effective new duty cannot claim present operation', premature, { graph: [C.FUTURE_OPERATIVE], warnings: review });
  const snapshot = transition(); snapshot[1].lifecycle_status = 'proposed'; delete snapshot[1].enacted;
  snapshot[1].wouldSupersede = snapshot[1].supersedes; delete snapshot[1].supersedes;
  for (const r of snapshot) if (Object.hasOwn(r, 'computed_as_of')) r.computed_as_of = '2026-05-01';
  const frozen = structuredClone(snapshot);
  graphCase('historical proposal snapshot evaluated separately', snapshot);
  const current = transition();
  graphCase('current enacted snapshot retains pending effect separately', current, { warnings: review });
  assert.equal(conditional.subject, current[5]['@id']);
  assert(!Object.hasOwn(current[1], 'wouldSupersede'));
  assert.deepEqual(snapshot, frozen, 'current evaluation overwrote history');
  for (const term of current.filter(r => r['@type'] === 'of:Term')) {
    for (const field of ['defeats', 'rebuts', 'undercuts']) assert(!Object.hasOwn(term, field), 'replacement inferred child defeat');
  }
}
const unknown = { branch: 'unknown', date: null, state: 'unknown' };
function temporal(name, change, expected, reason) {
  const fixture = structuredClone(conditional); delete fixture.assertion;
  change(fixture);
  const before = structuredClone(fixture);
  const output = evaluateQualifiedTime(fixture);
  assert.deepEqual(output.errors, [], name);
  assert.deepEqual(output.result, expected, name);
  if (reason) assert(output.reasons.includes(reason), name);
  assert.deepEqual(fixture, before, `${name}: changed scope, as-of or evidence`);
  assert(!Object.hasOwn(output.result, 'operative_status'), 'date comparison awarded operation');
  assert(!Object.hasOwn(output.result, 'enforcement_status'), 'date comparison awarded enforcement');
  checks++;
}
temporal('enactment alone leaves the distinct commencement condition unknown', () => {}, unknown);
temporal('condition satisfied selects supported scoped date', f => { f.condition.status = 'satisfied'; }, { branch: 'expected', date: '2027-01-01', state: 'before' });
temporal('unsatisfied is a dated fallback, not permanent failure', f => { f.condition.status = 'unsatisfied'; }, { branch: 'fallback', date: '2026-12-31', state: 'before' });
temporal('conflicted condition remains conflicted', f => { f.condition.status = 'conflicted'; }, { branch: 'conflicted', date: null, state: 'conflicted' });
for (const branch of ['expected', 'fallback']) {
  for (const key of ['source', 'date']) temporal(`${branch} missing selected ${key} cannot borrow other branch`, f => {
    f.condition.status = branch === 'expected' ? 'satisfied' : 'unsatisfied'; f[branch][key] = null;
  }, { branch, date: null, state: 'unknown' }, key === 'source' ? 'F14-DATE-EVIDENCE-MISSING' : 'F14-DATE-UNKNOWN');
}
for (const key of ['as_of', 'observed_on', 'source']) temporal(`missing condition ${key} remains unknown`, f => {
  f.condition.status = 'satisfied'; if (key === 'as_of') f.as_of = null; else f.condition[key] = null;
}, unknown, 'F14-EVIDENCE-MISSING');
temporal('post-as-of evidence cannot resolve an earlier condition', f => { f.condition.status = 'satisfied'; f.condition.observed_on = '2026-12-10'; }, unknown, 'F14-EVIDENCE-AFTER-AS-OF');
temporal('equal branch dates do not resolve unknown condition', f => { f.fallback.date = f.expected.date; }, unknown);
for (const [asOf, state] of [['2026-12-31', 'before'], ['2027-01-01', 'on-or-after']]) temporal(`selected exact date boundary ${asOf}`, f => { f.condition.status = 'satisfied'; f.as_of = asOf; }, { branch: 'expected', date: '2027-01-01', state });
temporal('month overlap preserves precision and unknown comparison', f => { f.condition.status = 'satisfied'; f.expected.date = '2027-01'; f.as_of = '2027-01-15'; }, { branch: 'expected', date: '2027-01', state: 'unknown' });
// Colorado is a fixed teaching scenario, not a new condition inferred for law.
function coloradoInventory(bundle) {
  assert.equal(bundle.evidence_as_of, '2026-09-05');
  assert.equal(bundle.scenario_as_of, '2026-12-09');
  assert.equal(bundle.source_sha256, '87a8824f9071c63d2d47b736e414d28e216f5387ef5602484e53127bc94b283e');
  assert.deepEqual(bundle.cases.map(c => c.id), ['general-commencement', 'upon-passage-exceptions', 'decision-cutoff', 'predecessor-history']);
  assert.equal(new Set(bundle.cases.map(c => c.subject)).size, 4);
  const expectations = [
    ['5(1)', '2027-01-01', 'before'], ['5(2)', '2026-05-14', 'on-or-after'], ['5(3)', '2027-01-01', 'before'],
  ];
  for (const [i, fixture] of bundle.cases.entries()) {
    const before = structuredClone(fixture);
    assert.equal(fixture.as_of, bundle.scenario_as_of);
    assert.equal(fixture.condition.observed_on, bundle.evidence_as_of);
    const output = evaluateQualifiedTime(fixture); assert.deepEqual(output.errors, []);
    if (i < 3) {
      const [section, date, state] = expectations[i];
      assert(fixture.subject.includes(section));
      assert(fixture.expected.source.locator.includes(section));
      assert.deepEqual(output.result, { branch: 'expected', date, state });
    } else assert.deepEqual(output.result, unknown);
    assert.deepEqual(fixture, before);
  }
}
coloradoInventory(colorado); checks += colorado.cases.length;
for (const [name, change] of [
  ['general date cannot overwrite exception even when assertion is changed too', b => { b.cases[1].expected.date = b.cases[1].assertion.date = '2027-01-01'; b.cases[1].assertion.state = 'before'; }],
  ['cutoff scope cannot become general commencement', b => { b.cases[2].subject = b.cases[0].subject; }],
  ['exceptions cannot be omitted', b => { b.cases.splice(1, 1); }],
  ['scenario date cannot renew observation date', b => { b.cases[0].condition.observed_on = b.scenario_as_of; }],
]) { const changed = structuredClone(colorado); change(changed); assert.throws(() => coloradoInventory(changed), undefined, name); checks++; }
const companion = await loadRecordDir(path.join(root, 'examples/colorado-evolution/records'));
const before = structuredClone(companion.map(e => e.record));
graphCase('retained Colorado companion keeps predecessor operation and enforcement unknown', companion.map(e => e.record));
assert.deepEqual(companion.map(e => e.record), before);
for (const r of before) {
  assert.equal(r.computed_as_of, '2026-09-05'); assert.equal(r.operative_status, 'unknown'); assert.equal(r.enforcement_status, 'unknown');
  assert(!Object.hasOwn(r, 'effective')); assert(!Object.hasOwn(r, 'verified')); assert(!Object.hasOwn(r, 'retrieved'));
}
console.log(`Delayed/conditional replacement boundaries: ${checks} cases passed (real schemas, unchanged lifecycle guard, scoped Colorado dates, conditional unknown/conflicted evidence; no source refresh).`);
