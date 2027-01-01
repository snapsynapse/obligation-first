import assert from 'node:assert/strict';
import { cp, mkdtemp, mkdir, writeFile, readFile, rm, rename, symlink, link, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { runConformanceReport, aggregateConformance, validateConformanceReport, verifyConformanceBundle } from './lib/conformance-report.mjs';
import { sha256, gitIdentity } from './lib/conformance-report-io.mjs';
import { validateConformanceContract } from './lib/conformance-report-contract.mjs';
import { validateConformance } from './lib/conformance.mjs';
import { OF_CONTEXT, writeAdopterExport } from './lib/adopter-kit.mjs';
import { createContinuityBaseline } from './lib/identifier-continuity.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const packageVersion = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8')).version;
const temp = await mkdtemp(path.join(tmpdir(), 'of-report-'));
const owner = path.join(temp, 'owner'), requestPath = path.join(temp, 'request.json');
const json = async (file, value) => { await mkdir(path.dirname(file), { recursive: true }); await writeFile(file, JSON.stringify(value, null, 2) + '\n'); };
const read = async file => JSON.parse(await readFile(file, 'utf8'));
const original = { '@context': OF_CONTEXT, '@type': 'of:Authority', '@id': 'https://example.org/authority/a.json', organization: { '@type': 'gist:Organization', name: 'Synthetic authority' } };
let sequence = 0, checks = 0;
const reqHashes = { requirements_sha256: sha256(await readFile(path.join(root, 'reference/contracts/conformance-requirements-v1.json'))), fixtures_sha256: sha256(await readFile(path.join(root, 'reference/contracts/conformance-fixtures-v1.json'))) };
const config = { version: 1, evaluation_as_of: '2026-12-09', mode: 'development', semantics_profile: 'released-reference', contract: reqHashes, sources: { spec: { root, role: 'spec' }, owner: { root: owner, role: 'adopter' } }, expected_owners: ['owner'], runs: [{ id: 'owner-local', owner: 'owner', invocation: 'conformance.json' }], manual_reviews: [], components: [] };
async function reset(record = original) {
  await rm(owner, { recursive: true, force: true }); await mkdir(owner);
  await writeAdopterExport({ recordsByKind: { authorities: [record] }, apiDir: path.join(owner, 'api'), docsDir: path.join(owner, 'docs'), generated: '2026-12-09T00:00:00Z' });
  await json(path.join(owner, 'profile.jsonld'), { '@context': OF_CONTEXT, '@type': 'of:NamingProfile', profileVersion: '1.0.0', appliesTo: 'obligation-first >=0.6.0 <1.0.1', adopter: 'https://example.org/', entities: { Authority: { 'void:uriSpace': 'https://example.org/authority/', 'void:uriRegexPattern': '^https://example\\.org/authority/[a-z-]+\\.json$', uriTemplate: 'https://example.org/authority/{slug}.json', crosswalks: [] } } });
  await json(path.join(owner, 'baseline.json'), createContinuityBaseline({ adopter: 'https://example.org/', release: 'fixture-v1', entries: [{ record: original }] }));
  await json(path.join(owner, 'conformance.json'), { level: 2, profile: 'profile.jsonld', profileManifest: { notApplicable: 'Synthetic profile bytes supplied directly.' }, baseline: 'baseline.json', apiDir: 'api', kinds: ['authorities'], companions: { root: 'docs', dirs: { authorities: 'authority' } }, deprecated: { notApplicable: 'None in fixture.' }, tombstones: { notApplicable: 'None in fixture baseline.' } });
  await json(requestPath, config);
}
const ajv = new Ajv({ strict: false, allErrors: true }); addFormats(ajv);
const validate = ajv.compile(await read(path.join(root, 'reference/contracts/conformance-report-v1.schema.json')));
async function invoke({ request = config, hooks, timeoutMs, signal, output, retain = false } = {}) {
  await json(requestPath, request);
  const outputPath = output || path.join(temp, `run-${sequence++}`);
  const result = await runConformanceReport({ requestPath, outputPath, hooks, timeoutMs, signal });
  assert(validate(result.report), JSON.stringify(validate.errors));
  assert(!JSON.stringify(result.report).includes(temp), 'absolute input path leaked');
  assert(!JSON.stringify(result.report).includes('DO_NOT_PUBLISH_SECRET'), 'raw diagnostic leaked');
  if (await access(path.join(outputPath, 'report.json')).then(() => true, () => false)) {
    const retained = await read(path.join(outputPath, 'report.json'));
    if (retained.invocation === result.report.invocation) assert.deepEqual(retained, result.report);
    else assert.equal(result.exitCode, 2, 'existing output must never be reused for a new invocation');
  }
  // Release only scratch bundles allocated here, after the on-disk checks.
  // Explicit paths include aliases and pre-existing output under test.
  if (!output && !retain) await rm(outputPath, { recursive: true, force: true });
  checks++; return { ...result, outputPath };
}
function fulfilled(request, prior) {
  const next = structuredClone(request);
  next.manual_reviews = ['MR-SOURCE','MR-NORMATIVE-GAPS'].map(requirement_id => ({ requirement_id, reviewer: { label: 'synthetic-owner', type: 'agent' }, authority: 'Synthetic review assertion for regression only', reviewed_at: '2026-12-09T12:00:00Z', procedure: 'Synthetic-only evidence consistency review', outcome: 'supported', rationale: 'Synthetic inputs match the intended fixture; no legal claim.', source_bindings: Object.fromEntries(prior.sources.map(s => [s.owner, s.identity.content_inventory_sha256])), evidence: [{ owner: 'owner', path: 'evidence.txt', sha256: sha256('Synthetic evidence\n') }] }));
  return next;
}
try {
  const gitFixture = path.join(temp, 'git-identity'); await mkdir(gitFixture);
  const git = args => execFileSync('git', ['-C', gitFixture, ...args], { stdio: 'ignore' });
  git(['init']); await writeFile(path.join(gitFixture, '.gitignore'), 'ignored.json\n');
  git(['add', '.gitignore']); git(['-c','user.name=Synthetic','-c','user.email=synthetic@example.org','-c','commit.gpgsign=false','-c','core.hooksPath=/dev/null','commit','-m','fixture']);
  assert.equal(gitIdentity(gitFixture, sha256('fixture'), ['.gitignore']).dirty, false);
  await writeFile(path.join(gitFixture, 'ignored.json'), '{}');
  assert.equal(gitIdentity(gitFixture, sha256('fixture'), ['.gitignore','ignored.json']).dirty, true, 'ignored relevant bytes cannot claim a clean committed source'); checks++;
  await reset(); await writeFile(path.join(owner, 'evidence.txt'), 'Synthetic evidence\n');
  const initial = await invoke();
  assert.equal(initial.report.status, 'blocked', JSON.stringify(initial.report.errors)); assert.equal(initial.report.complete, false);
  const ready = fulfilled(config, initial.report);
  const good = await invoke({ retain: true, request: ready });
  assert.equal(good.report.status, 'pass', JSON.stringify({ errors: good.report.errors, failed: good.report.checks.filter(c => !['pass','not-applicable'].includes(c.result)) }));
  assert.equal(good.report.complete, true); assert.equal(good.report.accepted_level, null);
  assert(good.report.inputs.some(i => i.kind === 'dependency'));
  assert(good.report.evidence.network.self_tests === 6);
  // Restore only the disputed declaration in a copy of each retained input.
  for (const [id, code] of [
    ['export-template', 'CF-PROFILE'],
    ['export-crosswalks', 'CF-PROFILE'],
    ['export-retired-target', 'OF-CONTINUITY-INVALID-REPLACEMENT'],
    ['export-inventory', 'OF-INVENTORY-KINDS'],
    ['export-profile-floor', 'OF-PROFILE-VOCABULARY-FLOOR'],
    ['export-profile-path', 'OF-PROFILE-CANONICAL-PATH'],
  ]) {
    const row = good.report.checks.find(check => check.fixture_id === id);
    assert.deepEqual(row.actual_diagnostics.map(d => d.code), [code]);
    const dir = path.join(temp, id);
    await cp(path.join(good.outputPath, 'private-inputs/work/generated-fixtures', id), dir, { recursive: true });
    const invocation = await read(path.join(dir, 'invocation.json'));
    if (id === 'export-template' || id === 'export-crosswalks') {
      const file = path.join(dir, invocation.profile);
      const profile = await read(file);
      if (id === 'export-template') profile.entities.Authority.uriTemplate = 'https://example.org/authority/{slug}.json';
      else profile.entities.Authority.crosswalks = [];
      await json(file, profile);
    } else if (id === 'export-retired-target') {
      for (const rel of ['api/tombstones.json', 'api/records/retired.json', 'docs/tombstone/retired.json']) {
        const file = path.join(dir, rel);
        const body = await read(file);
        (body.tombstones?.[0] ?? body).replaced_by = [original['@id']];
        await json(file, body);
      }
    } else if (id === 'export-inventory') {
      invocation.kinds = ['authorities'];
    } else {
      const file = path.join(dir, invocation.profileManifest);
      let raw = await readFile(file, 'utf8');
      if (id === 'export-profile-floor') {
        const profileFile = path.join(dir, invocation.profile);
        const profile = await read(profileFile);
        profile.appliesTo = 'obligation-first >=0.6.0';
        await json(profileFile, profile);
        const bytes = await readFile(profileFile);
        raw = raw.replace('>=0.5.0', '>=0.6.0')
          .replace(/^profile-sha256: .*$/m, 'profile-sha256: ' + sha256(bytes))
          .replace(/^profile-bytes: .*$/m, 'profile-bytes: ' + bytes.length);
      } else {
        raw = raw.replaceAll('/elsewhere.jsonld', '/.well-known/obligation-first-naming-profile.jsonld');
      }
      await writeFile(file, raw);
    }
    const repaired = await validateConformance(invocation, { baseDir: dir, evaluationAsOf: config.evaluation_as_of });
    assert.deepEqual(repaired.failures, [], id);
  }
  const repeated = await invoke({ request: ready });
  assert.notEqual(repeated.report.invocation, good.report.invocation);
  const semantic = r => r.checks.map(c => [c.id,c.result,c.actual_diagnostics.map(d => [d.code,d.severity])]);
  assert.deepEqual(semantic(repeated.report), semantic(good.report), 'fixed-as-of replay changed semantic outcomes');
  assert.notEqual(repeated.report.started_at, good.report.started_at);
  const exact = await invoke({ request: { ...ready, mode: 'exact-source' } });
  assert.equal(exact.report.status, 'blocked'); assert.equal(exact.report.complete, false);
  assert.equal(exact.report.accepted_level, null);
  const clean = await invoke({ request: { ...ready, mode: 'clean-checkout' } });
  assert(clean.report.checks.some(c => c.result === 'unsupported')); assert.equal(clean.report.accepted_level, null);
  const v1 = await invoke({ request: { ...config, semantics_profile: 'v1-candidate' } });
  assert.equal(v1.report.status, 'blocked'); assert(v1.report.manual_reviews.some(m => m.requirement_id === 'G7' && m.outcome === 'pending'));
  assert(!v1.report.checks.some(c => c.id === 'run/spec-profile' && c.result === 'unsupported'));
  const earlier = path.join(temp, 'old-spec');
  await mkdir(earlier);
  for (const file of ['schema', 'PROTOCOL.md']) await cp(path.join(root, file), path.join(earlier, file), { recursive: true });
  await json(path.join(earlier, 'package.json'), {name: 'obligation-first',version:'0.6.9',private:true});
  const oldRequest = structuredClone(config);
  oldRequest.semantics_profile = 'v1-candidate';
  oldRequest.sources.spec.root = earlier;
  const old = await invoke({ request: oldRequest });
  assert(old.report.checks.some(c => c.id === 'run/spec-profile' && c.result === 'unsupported'));
  for (const [name, edit] of [
    ['missing actual check', p => { p.checks.pop(); }],
    ['stale invocation', p => { p.invocation = good.report.invocation; }],
    ['stale input digest', p => { p.input_inventory_sha256 = '0'.repeat(64); }],
    ['missing fixture', p => { p.fixtures.pop(); }],
    ['duplicated fixture', p => { p.fixtures.push(p.fixtures[0]); }],
    ['malformed pass diagnostic', p => { p.checks.find(c => c.status === 'pass').diagnostics.push({ code: 'UNEXPECTED', severity: 'error', detail: 'DO_NOT_PUBLISH_SECRET' }); }],
  ]) {
    const result = await invoke({ request: ready, hooks: { afterWorker({ executed }) { const packet = JSON.parse(executed.stdout); edit(packet); executed.stdout = Buffer.from(JSON.stringify(packet)); } } });
    assert.equal(result.report.status, 'error', name); assert.equal(result.report.complete, false, name);
  }
  const malformed = await invoke({ request: ready, hooks: { afterWorker({ executed }) { executed.stdout = Buffer.from('{'); } } });
  assert.deepEqual(malformed.report.errors, ['COMPONENT_REPORT_MALFORMED']);
  for (const unexpected of [[], ['UNRELATED-ERROR']]) {
    const result = await invoke({ request: ready, hooks: { afterWorker({ executed }) {
      const packet = JSON.parse(executed.stdout); packet.fixtures.find(f => f.id === 'export-shape').actual_errors = unexpected;
      executed.stdout = Buffer.from(JSON.stringify(packet));
    } } });
    assert.equal(result.report.status, 'fail'); assert.equal(result.report.complete, true, 'negative fixture failed for wrong reason cannot become a successful test');
  }
  const timed = await invoke({ request: ready, timeoutMs: 1 });
  assert.deepEqual(timed.report.errors, ['CHECK_TIMEOUT']); assert.equal(timed.report.complete, false);
  const controller = new AbortController();
  const interrupted = await invoke({ request: ready, signal: controller.signal, hooks: { beforeWorker() { controller.abort(); } } });
  assert.deepEqual(interrupted.report.errors, ['CHECK_INTERRUPTED']);
  const changed = await invoke({ request: ready, hooks: { async beforeFinal() { await json(path.join(owner, 'api/records/a.json'), { ...original, notes: 'changed during run' }); } } });
  assert.deepEqual(changed.report.errors, ['INPUT_CHANGED']);
  await reset(); await writeFile(path.join(owner, 'evidence.txt'), 'Synthetic evidence\n');
  const added = await invoke({ request: ready, hooks: { async beforeFinal() { await json(path.join(owner, 'api/extra.json'), { stale: false }); } } });
  assert.deepEqual(added.report.errors, ['INPUT_INVENTORY_CHANGED']);
  await reset(); await writeFile(path.join(owner, 'evidence.txt'), 'Synthetic evidence\n');
  const removed = await invoke({ request: ready, hooks: { async beforeFinal() { await rm(path.join(owner, 'api/records/a.json')); } } });
  assert.deepEqual(removed.report.errors, ['INPUT_REMOVED']);
  await reset(); await writeFile(path.join(owner, 'evidence.txt'), 'Synthetic evidence\n');
  const tampered = await invoke({ retain: true, request: ready, hooks: { async beforeWrite({ output }) { await rm(path.join(output, 'report.json')); await symlink(path.join(owner, 'baseline.json'), path.join(output, 'report.json')); } } });
  assert.equal(tampered.report.status, 'error'); assert.equal(tampered.report.complete, false);
  assert.equal(await access(path.join(tampered.outputPath, 'report.json')).then(() => true, () => false), false, 'aliased output remained as a receipt');
  const writeFailed = await invoke({ retain: true, request: ready, hooks: { async beforeWrite({ output }) { await writeFile(path.join(output, 'summary.txt'), 'stale pass'); } } });
  assert.equal(writeFailed.report.status, 'error');
  assert.equal(await access(path.join(writeFailed.outputPath, 'summary.txt')).then(() => true, () => false), false);
  const oldBytes = await readFile(path.join(good.outputPath, 'report.json'));
  const reuse = await invoke({ request: ready, output: good.outputPath });
  assert.deepEqual(reuse.report.errors, ['OUTPUT_EXISTS']); assert.deepEqual(await readFile(path.join(good.outputPath, 'report.json')), oldBytes);
  for (const unsafe of [path.join(owner, 'output'), path.join(root, 'report-output-should-not-exist')]) {
    const result = await invoke({ request: ready, output: unsafe }); assert.deepEqual(result.report.errors, ['OUTPUT_INPUT_ALIAS']);
  }
  const alias = path.join(temp, 'aliased-output'); await symlink(owner, alias);
  const aliased = await invoke({ request: ready, output: alias }); assert.equal(aliased.report.status, 'error');
  const sourceBefore = await readFile(path.join(owner, 'baseline.json'));
  const hard = path.join(temp, 'hard-output'); await link(path.join(owner, 'baseline.json'), hard);
  const hardResult = await invoke({ request: ready, output: hard }); assert.equal(hardResult.report.status, 'error');
  assert.deepEqual(await readFile(path.join(owner, 'baseline.json')), sourceBefore); await rm(hard);
  for (const change of [c => { c.expected_owners = []; }, c => { c.contract.requirements_sha256 = '0'.repeat(64); }, c => { c.evaluation_as_of = '2026-02-30'; }]) {
    const request = structuredClone(config); change(request); const result = await invoke({ request }); assert.equal(result.report.status, 'error');
  }
  const requirements = await read(path.join(root, 'reference/contracts/conformance-requirements-v1.json'));
  const fixtures = await read(path.join(root, 'reference/contracts/conformance-fixtures-v1.json'));
  for (const change of [r => { r.requirements.pop(); }, r => { r.requirements[0].fixtures = []; }]) {
    const altered = structuredClone(requirements); change(altered); assert.throws(() => validateConformanceContract(altered, fixtures)); checks++;
  }
  for (const change of [f => { f.fixtures.pop(); }, f => { f.fixtures.push(f.fixtures[0]); }]) {
    const altered = structuredClone(fixtures); change(altered); assert.throws(() => validateConformanceContract(requirements, altered)); checks++;
  }
  await reset({ ...original, private_tag: 'DO_NOT_PUBLISH_SECRET' }); await writeFile(path.join(owner, 'evidence.txt'), 'Synthetic evidence\n');
  const warnedPending = await invoke();
  const warned = await invoke({ request: fulfilled(config, warnedPending.report) });
  assert.equal(warned.report.status, 'pass'); assert(warned.report.checks.some(c => c.actual_diagnostics.some(d => d.code === 'OF-WARN-UNMAPPED-VOCABULARY')));
  const brokenRecord = structuredClone(original); delete brokenRecord.organization;
  await reset(brokenRecord); await writeFile(path.join(owner, 'evidence.txt'), 'Synthetic evidence\n');
  const failPending = await invoke();
  const failed = await invoke({ request: fulfilled(config, failPending.report) });
  assert.equal(failed.report.status, 'fail'); assert.equal(failed.report.complete, true); assert.equal(failed.report.accepted_level, null);
  await reset();
  for (const [range, pass] of [[`>${packageVersion}`,false],[`=${packageVersion}`,true],[`<${packageVersion}`,false]]) {
    const profile = await read(path.join(owner, 'profile.jsonld')); profile.appliesTo = `obligation-first ${range}`; await json(path.join(owner, 'profile.jsonld'), profile);
    const result = await invoke(); const profileCheck = result.report.checks.find(c => c.id === 'owner-local/profile');
    assert.equal(profileCheck.result, pass ? 'pass' : 'fail', range);
  }
  await reset(); await rm(path.join(owner, 'profile.jsonld'));
  const missingProfile = await invoke(); assert.deepEqual(missingProfile.report.errors, ['REQUIRED_INPUT_ABSENT']);
  await reset(); await rm(path.join(owner, 'api/records/a.json'));
  const empty = await invoke(); assert.notEqual(empty.report.status, 'pass'); assert.equal(empty.report.complete, false);
  await reset(); await writeFile(path.join(owner, 'evidence.txt'), 'Synthetic evidence\n');
  const componentFixture = { version: 1, cases: [{ id: 'simple', start: original['@id'], steps: [] }] };
  await json(path.join(owner, 'consumer.json'), componentFixture);
  const componentRequest = { ...config, components: [{ id: 'consumer', owner: 'owner', type: 'consumer-traversal', fixture: 'consumer.json', records: ['api/records'] }] };
  const componentPending = await invoke({ request: componentRequest });
  const componentReady = fulfilled(componentRequest, componentPending.report);
  const linked = await invoke({ request: componentReady });
  assert.equal(linked.report.status, 'pass', JSON.stringify(linked.report.errors)); assert.equal(linked.report.evidence.component_reports.length, 1);
  for (const edit of [child => { child.invocation = good.report.invocation; }, child => { child.cases = []; }, child => { child.inputs[0].records[0].sha256 = '0'.repeat(64); }]) {
    const result = await invoke({ request: componentReady, hooks: { component({ child }) { edit(child); } } });
    assert.equal(result.report.status, 'error'); assert.equal(result.report.complete, false);
  }
  await reset({ ...original, verified: '2025-01-01' });
  const historical = await invoke({ request: { ...config, evaluation_as_of: '2020-12-09' } });
  assert(historical.report.checks.find(c => c.id === 'owner-local/graph').actual_diagnostics.some(d => d.code === 'OF-TIME-FUTURE-EVIDENCE'), 'graph used the execution clock instead of explicit as-of');
  assert(historical.report.checks.filter(c => c.fixture_id?.startsWith('graph/')).every(c => c.evaluation_as_of === '2026-12-09'));
  assert.equal((await validateConformanceReport(good.report)).valid, true);
  assert.equal((await verifyConformanceBundle(good.outputPath)).valid, true);
  const omitted = structuredClone(good.report); omitted.checks.pop();
  assert.equal((await validateConformanceReport(omitted)).valid, false); checks++;
  const shrunk = structuredClone(good.report); const missingId = shrunk.checks.pop().id;
  shrunk.scope.required_checks = shrunk.scope.required_checks.filter(id => id !== missingId);
  assert.equal((await validateConformanceReport(shrunk)).valid, false); checks++;
  const absentReview = structuredClone(good.report); absentReview.manual_reviews = [];
  assert.equal((await validateConformanceReport(absentReview)).valid, false); checks++;
  const replay = await runConformanceReport({ requestPath: path.join(good.outputPath, 'private-inputs/reproduce.json'), outputPath: path.join(temp, `replay-${sequence++}`) });
  assert.equal(replay.report.status, 'pass', JSON.stringify(replay.report.errors));
  assert.deepEqual(semantic(replay.report), semantic(good.report)); checks++;
  const retainedInput = good.report.inputs[0];
  await writeFile(path.join(good.outputPath, retainedInput.snapshot_path), 'changed retained bytes');
  assert.equal((await verifyConformanceBundle(good.outputPath)).valid, false); checks++;
  // The schema independently rejects success with incomplete or pending work.
  for (const mutate of [r => { r.complete = false; }, r => { r.status = 'blocked'; }, r => { r.checks[0].result = 'pending'; }, r => { delete r.verifier; }]) {
    const corrupted = structuredClone(good.report); mutate(corrupted); assert.equal(validate(corrupted), false); checks++;
  }
  const states = ['unknown','conflicted','pending'];
  for (const state of states) {
    const observation = structuredClone(good.report); observation.checks[0].result = state === 'pending' ? 'pending' : 'blocked';
    observation.manual_reviews[0].outcome = state; aggregateConformance(observation);
    assert.equal(observation.status, 'blocked'); assert.equal(observation.complete, false); assert.equal(observation.manual_reviews[0].outcome, state); checks++;
  }
  await reset();
  const invocationFile = path.join(owner, 'conformance.json');
  const mapped = await read(invocationFile);
  mapped.layout = { individual: 'kind-stem' };
  await json(invocationFile, mapped);
  await rename(path.join(owner, 'api/records/a.json'), path.join(owner, 'api/records/authorities-a.json'));
  const mappedRun = await invoke({ retain: true });
  assert.equal(mappedRun.report.checks.find(c => c.id === 'owner-local/export-parity').result, 'pass');
  assert.equal((await verifyConformanceBundle(mappedRun.outputPath)).valid, true);
  const retained = mappedRun.report.inputs.find(item => item.kind === 'invocation');
  const snapshot = path.join(mappedRun.outputPath, retained.snapshot_path);
  const altered = await read(snapshot);
  altered.layout.individual = 'stem';
  await json(snapshot, altered);
  assert.equal((await verifyConformanceBundle(mappedRun.outputPath)).valid, false);
  console.log(`F10 complete proof: ${good.report.checks.length} checks/fixtures and ${good.report.inputs.length} bound source/data/dependency files.`);
} finally { await rm(temp, { recursive: true, force: true }); }
console.log(`Conformance report boundaries: ${checks} controls passed.`);
