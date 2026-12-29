import { readFile, writeFile, mkdir, realpath, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import { isDeepStrictEqual } from 'node:util';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { safeMetadata } from './consumer-report.mjs';
import { Snapshots, filesUnder, readBounded, relative, inventoryHash, gitIdentity, reserveOutput, sha256 } from './conformance-report-io.mjs';
import { CONFORMANCE_CHECKS } from './conformance.mjs';
import { validateConformanceContract } from './conformance-report-contract.mjs';
import { candidateScope, scopedInputs, scopeFile, scopeKind, scopeSummary, verifyScope } from './v1-candidate-scope.mjs';
const ownRoot = fileURLToPath(new URL('../../', import.meta.url));
const safeCode = error => ({ ENOENT: 'REQUIRED_INPUT_ABSENT', EACCES: 'INPUT_UNAVAILABLE', EEXIST: 'OUTPUT_EXISTS', ELOOP: 'INPUT_SYMLINK' }[error?.code]) || (error instanceof SyntaxError ? 'INPUT_JSON_INVALID' : /^[A-Z][A-Z0-9_]{1,63}$/.test(error?.message) ? error.message : 'RUN_EXECUTION_ERROR');
const label = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(value);
const safeRange = value => typeof value === 'string' && /^obligation-first\s+[0-9x.,<>=\s]+$/i.test(value) ? value : safeMetadata(value);
const safeDetail = value => value && value.kind === 'string' && Number.isInteger(value.length) && /^[a-f0-9]{64}$/.test(value.sha256) && Object.keys(value).length === 3 ? value : safeMetadata(value);
const id = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,150}$/.test(value);
const parse = bytes => JSON.parse(bytes.toString('utf8'));
async function validator(root, name) {
  const ajv = new Ajv({ allErrors: true, strict: false }); addFormats(ajv);
  return ajv.compile(parse(await readBounded(path.join(root, 'reference/contracts', name))));
}
export function summarizeConformance(report) {
  const counts = Object.fromEntries(['pass','fail','pending','blocked','not-applicable','unsupported','error'].map(status => [status, report.checks.filter(check => check.result === status).length]));
  return `Conformance engineering evidence ${report.invocation}\nStatus: ${report.status}; complete: ${report.complete}; accepted level: ${report.accepted_level ?? 'not awarded'}\nEvaluation as-of: ${report.evaluation_as_of ?? 'unavailable'}\nChecks: ${Object.entries(counts).map(([key,value]) => `${key}=${value}`).join(', ')}\n${scopeSummary(report)}Errors: ${report.errors.join(', ') || 'none'}\nLocal engineering evidence only. Manual assertions are supplied evidence, not authenticated attestations. Hosted, deployment, browser and legal certification are not established.\n`;
}
export function aggregateConformance(report) {
  const incomplete = report.checks.some(c => ['pending','blocked','unsupported','error'].includes(c.result));
  report.complete = !report.errors.length && !incomplete && report.checks.length > 0;
  report.status = report.errors.length || report.checks.some(c => c.result === 'error') ? 'error'
    : report.checks.some(c => c.result === 'fail') ? 'fail' : incomplete ? 'blocked' : 'pass';
  if (!report.complete || report.status !== 'pass' || report.scope.mode !== 'exact-source') report.accepted_level = null;
  else report.accepted_level = report.scope.levels.length === 1 ? report.scope.levels[0] : null;
}
function checkRow({ id, requirement, owner = 'run', result = 'pass', fixture = null, diagnostics = [], expected = [], refs = [], output = null, duration = 0, reason = null, asOf = null }) {
  return { id, evaluation_as_of: asOf, requirement_id: requirement.id, fixture_id: fixture, owner, severity: requirement.severity, mode: requirement.mode, required: true,
    applicability: { status: result === 'not-applicable' ? 'not-applicable' : 'applicable', reason, evidence_refs: refs }, result, expected_diagnostics: expected,
    actual_diagnostics: diagnostics, input_refs: refs, exit_status: ['pass','not-applicable'].includes(result) ? 0 : result === 'fail' ? 1 : null, output_ref: output, duration_ms: duration };
}
async function processJob(argv, { env, timeoutMs, signal, maxOutput = 2 * 1024 * 1024 }) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, argv, { env, stdio: ['ignore','pipe','pipe'] }); let stdout = [], stderr = [], size = 0, failure;
    const stop = code => { failure ||= code; child.kill('SIGTERM'); };
    const timer = setTimeout(() => stop('CHECK_TIMEOUT'), timeoutMs);
    const interrupt = () => stop('CHECK_INTERRUPTED'); signal?.addEventListener('abort', interrupt, { once: true }); if (signal?.aborted) interrupt();
    for (const [stream, target] of [[child.stdout, stdout],[child.stderr, stderr]]) stream.on('data', chunk => { size += chunk.length; if (size > maxOutput) stop('CHECK_OUTPUT_LIMIT'); else target.push(chunk); });
    child.on('error', () => stop('CHECK_PROCESS_ERROR'));
    child.on('close', code => {
      clearTimeout(timer); signal?.removeEventListener('abort', interrupt);
      if (failure) { const error = new Error(failure); error.partial = { stdout: Buffer.concat(stdout), stderr: Buffer.concat(stderr) }; reject(error); }
      else resolve({ code, stdout: Buffer.concat(stdout), stderr: Buffer.concat(stderr) });
    });
  });
}
export async function runConformanceReport({ requestPath, outputPath, signal, timeoutMs = 60000, hooks = {} }) {
  const report = { report_type: 'obligation-first-conformance', report_format_version: '1.0.0', invocation: randomUUID(), status: 'error', complete: false, accepted_level: null,
    started_at: new Date().toISOString(), finished_at: null, evaluation_as_of: null, spec: null, verifier: null, requirements: null, sources: [], inputs: [],
    environment: { node: process.version, npm: null, platform: process.platform, architecture: process.arch, locale: Intl.DateTimeFormat().resolvedOptions().locale, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, worker_timezone: 'UTC', network_mode: 'node-api-denial', context_policy: 'local canonical context only', argv: ['node','scripts/run-conformance-report.mjs','REQUEST','--output','NEW_OUTPUT'] },
    scope: { mode: null, semantics_profile: null, levels: [], owners: [], runs: [], excluded: [], required_checks: [], clean_checkout_claim: false }, checks: [], manual_reviews: [], limitations: [
      'Engineering evidence only; no legal certification, independent certification, deployment provenance, hosted or browser acceptance.',
      'Manual review identity and acceptance authority are supplied assertions, not authenticated attestations.',
      'Node API network denial is enforced for registered checks, not an operating-system firewall.',
      'Retained private-inputs contain exact source/input bytes and may be confidential; publish report.json and summary.txt only after review.',
      'Development runs never award a conformance level. Unknown/archive identities cannot satisfy exact Git revision acceptance.',
    ], evidence: { commands: [], artifacts: [], network: null, component_reports: [] }, errors: ['NOT_COMPLETED'] };
  let output, snapshots, validateReport, config, roots, workspace;
  const req = (key, mode = 'automated') => ({ id: key, severity: 'error', mode });
  try {
    if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 600000) throw new Error('INVALID_TIMEOUT');
    const request = await readBounded(path.resolve(requestPath));
    config = parse(request);
    const validateRun = await validator(ownRoot, 'conformance-run-v1.schema.json');
    if (!validateRun(config)) throw new Error('RUN_CONFIG_SCHEMA');
    if (!config.sources.spec || config.sources.spec.role !== 'spec' || ['verifier','control','dependencies','fixtures'].some(key => Object.hasOwn(config.sources, key)) || Object.entries(config.sources).some(([key,value]) => key !== 'spec' && value.role !== 'adopter')) throw new Error('RUN_SOURCE_ROLES');
    if (!isDeepStrictEqual([...config.expected_owners].sort(), Object.keys(config.sources).filter(key => key !== 'spec').sort()) || !isDeepStrictEqual(config.runs.map(r => r.owner).sort(), [...config.expected_owners].sort()) || new Set(config.runs.map(r => r.id)).size !== config.runs.length || config.runs.some(r => !label(r.id))) throw new Error('RUN_OWNER_COVERAGE');
    roots = Object.fromEntries(await Promise.all(Object.entries(config.sources).map(async ([owner, source]) => [owner, await realpath(path.resolve(path.dirname(requestPath), source.root))])));
    roots.verifier = await realpath(ownRoot);
    output = await reserveOutput(outputPath, Object.values(roots));
    validateReport = await validator(ownRoot, 'conformance-report-v1.schema.json');
    await output.persist(report);
    workspace = path.join(output.output, 'private-inputs/work'); await mkdir(workspace, { recursive: true, mode: 0o700 });
    await writeFile(path.join(output.output, 'private-inputs/request.json'), request, { mode: 0o600, flag: 'wx' });
    snapshots = new Snapshots(output.output);
    report.inputs = snapshots.inputs;
    const requestInput = await snapshots.add('control', path.dirname(path.resolve(requestPath)), path.basename(requestPath), 'run-request', null);
    if (requestInput.sha256 !== sha256(request)) throw new Error('INPUT_CHANGED');
    report.evaluation_as_of = config.evaluation_as_of;
    report.scope.mode = config.mode; report.scope.semantics_profile = config.semantics_profile; report.scope.owners = config.expected_owners;
    try { report.environment.npm = execFileSync('npm', ['--version'], { encoding: 'utf8', stdio: ['ignore','pipe','ignore'] }).trim(); } catch { report.environment.npm = 'unavailable'; }
    const directories = [], originalIdentities = {};
    const addTree = async (owner, rel, kind, publicPath = false, explicitRoot = roots[owner], targetRoot = path.join(workspace, owner)) => {
      if (rel) relative(rel); const listed = await filesUnder(explicitRoot, rel);
      directories.push({ root: explicitRoot, rel, files: listed });
      for (const file of listed) await snapshots.add(owner, explicitRoot, file, kind, path.join(targetRoot, file), { publicPath });
    };
    const addFile = (owner, rel, kind, publicPath = false) => snapshots.add(owner, roots[owner], relative(rel), kind, path.join(workspace, owner, rel), { publicPath });
    for (const rel of ['scripts','tests/fixtures','reference/contracts','reference/fixtures']) await addTree('verifier', rel, 'verifier-source', true);
    for (const rel of ['package.json','package-lock.json','reference/v1-acceptance-contract.md']) await addFile('verifier', rel, 'verifier-source', true);
    await addTree('spec', 'schema', 'schema-context', true);
    for (const rel of ['PROTOCOL.md','package.json']) await addFile('spec', rel, 'spec-source', true);
    const requirementsBytes = await readBounded(path.join(workspace, 'verifier/reference/contracts/conformance-requirements-v1.json'));
    const fixturesBytes = await readBounded(path.join(workspace, 'verifier/reference/contracts/conformance-fixtures-v1.json'));
    if (sha256(requirementsBytes) !== config.contract.requirements_sha256 || sha256(fixturesBytes) !== config.contract.fixtures_sha256) throw new Error('CONTRACT_HASH_MISMATCH');
    const requirements = parse(requirementsBytes), fixtureInventory = parse(fixturesBytes);
    validateConformanceContract(requirements, fixtureInventory);
    const checkRequirements = requirements.requirements.filter(item => item.check);
    if (requirements.version !== '1.0.0' || fixtureInventory.version !== '1.0.0' || !isDeepStrictEqual(checkRequirements.map(item => item.check).sort(), [...CONFORMANCE_CHECKS].sort()) || new Set(requirements.requirements.map(item => item.id)).size !== requirements.requirements.length || !fixtureInventory.fixtures.length || new Set(fixtureInventory.fixtures.map(item => item.id)).size !== fixtureInventory.fixtures.length) throw new Error('REQUIREMENT_COVERAGE');
    for (const requirement of checkRequirements) if (!requirement.fixtures.length || requirement.fixtures.some(key => !fixtureInventory.fixtures.some(f => f.id === key))) throw new Error('FIXTURE_COVERAGE');
    report.requirements = { version: requirements.version, requirements_sha256: sha256(requirementsBytes), fixtures_sha256: sha256(fixturesBytes), required: requirements.requirements, fixture_inventory: fixtureInventory.fixtures, coverage: { requirements: requirements.requirements.length, fixtures: fixtureInventory.fixtures.length } };
    for (const run of config.runs) {
      const rel = relative(run.invocation), bytes = await readBounded(path.join(roots[run.owner], rel));
      const invocation = parse(bytes);
      if (![2,3].includes(invocation.level)) throw new Error('RUN_LEVEL_UNSUPPORTED');
      await addFile(run.owner, rel, 'invocation');
      const toRel = value => {
        if (typeof value !== 'string' || path.isAbsolute(value)) throw new Error('UNSAFE_INPUT_PATH');
        return relative(path.relative(roots[run.owner], path.resolve(roots[run.owner], path.dirname(rel), value)).split(path.sep).join('/'));
      };
      for (const key of ['profile','baseline','level3Review']) if (invocation[key] !== undefined) await addFile(run.owner, toRel(invocation[key]), key);
      if (typeof invocation.profileManifest === 'string') await addFile(run.owner, toRel(invocation.profileManifest), 'profile-manifest');
      await addTree(run.owner, toRel(invocation.apiDir), 'aggregate-individual');
      if (invocation.companions?.root) for (const dir of Object.values(invocation.companions.dirs || {})) await addTree(run.owner, toRel(path.join(invocation.companions.root, relative(dir))), 'companion');
      if (Array.isArray(invocation.deprecated)) for (const dir of invocation.deprecated) await addTree(run.owner, toRel(dir), 'deprecated');
      report.scope.levels.push(invocation.level);
      report.scope.runs.push({ id: run.id, owner: run.owner, level: invocation.level, kinds: (invocation.kinds || []).map(value => ['authorities','jurisdictions','parties','instruments','terms','obligations','obligationCategories','proceedings','allegations','determinations','tombstones'].includes(value) ? value : safeMetadata(value)), requested_profile: safeRange(parse(await readBounded(path.join(roots[run.owner], toRel(invocation.profile)))).appliesTo),
        surfaces: ['aggregate','individual', ...(invocation.companions?.root ? ['companion'] : []), ...(Array.isArray(invocation.deprecated) ? ['deprecated'] : []), ...(invocation.tombstones === 'included' ? ['tombstone'] : [])] });
      for (const key of ['profileManifest','companions','deprecated','tombstones']) if (invocation[key]?.notApplicable) report.scope.excluded.push({ run: run.id, surface: key, rationale: safeMetadata(invocation[key].notApplicable) });
    }
    report.scope.levels = [...new Set(report.scope.levels)];
    // Candidate exclusions are independent inputs. Never remove records from
    // automatic validation or let a review change the scoped source digest.
    const candidateSpec = parse(await readBounded(path.join(workspace, 'spec/package.json')));
    if (scopedInputs({ ...report, spec: candidateSpec })) {
      for (const owner of config.expected_owners) await addFile(owner, scopeFile, scopeKind);
    }
    for (const component of config.components) {
      if (!roots[component.owner] || !label(component.id) || config.components.filter(item => item.id === component.id).length !== 1) throw new Error('COMPONENT_OWNER_UNAVAILABLE');
      await addFile(component.owner, component.fixture, 'component-fixture');
      for (const dir of component.records) await addTree(component.owner, dir, 'component-record');
    }
    for (const owner of Object.keys(roots)) {
      const digest = inventoryHash(report.inputs.filter(item => item.owner === owner));
      const relevant = snapshots.bindings.filter(b => b.item.owner === owner).map(b => path.relative(roots[owner], b.file).split(path.sep).join('/'));
      originalIdentities[owner] = gitIdentity(roots[owner], digest, relevant);
      report.sources.push({ owner, role: owner === 'verifier' ? 'verifier' : config.sources[owner].role, identity: originalIdentities[owner] });
    }
    const dependencyRoot = await realpath(path.join(ownRoot, 'node_modules'));
    const depInputsBefore = report.inputs.length;
    await addTree('dependencies', '', 'dependency', false, dependencyRoot, path.join(workspace, 'verifier/node_modules'));
    const lock = parse(await readBounded(path.join(workspace, 'verifier/package-lock.json'))), dependencyVersions = [];
    for (const binding of snapshots.bindings.filter(b => b.item.owner === 'dependencies' && path.basename(b.file) === 'package.json')) {
      const installed = parse(await readBounded(binding.file)), rel = path.relative(dependencyRoot, binding.file).split(path.sep).join('/');
      const key = `node_modules/${path.posix.dirname(rel)}`;
      if (installed.name && installed.version && /^(?:@[^/]+\/)?[^/]+(?:\/node_modules\/(?:@[^/]+\/)?[^/]+)*\/package\.json$/.test(rel)) {
        if (!lock.packages?.[key] || lock.packages[key].version !== installed.version) throw new Error('DEPENDENCY_LOCK_MISMATCH');
        dependencyVersions.push({ name: installed.name, version: installed.version });
      }
    }
    if (!dependencyVersions.length) throw new Error('DEPENDENCIES_UNAVAILABLE');
    const specPackage = parse(await readBounded(path.join(workspace, 'spec/package.json'))), verifierPackage = parse(await readBounded(path.join(workspace, 'verifier/package.json')));
    if (![specPackage.version, verifierPackage.version].every(value => typeof value === 'string' && /^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?$/.test(value)) || specPackage.name !== 'obligation-first' || verifierPackage.name !== 'obligation-first') throw new Error('SOURCE_PACKAGE_IDENTITY');
    report.spec = { version: specPackage.version, profile: config.semantics_profile, identity: originalIdentities.spec, context_schema_inputs: report.inputs.filter(item => item.owner === 'spec' && item.kind === 'schema-context').map(item => item.id) };
    report.scope.excluded.push(...candidateScope(report));
    report.verifier = { version: verifierPackage.version, identity: originalIdentities.verifier, lock_sha256: sha256(await readBounded(path.join(workspace, 'verifier/package-lock.json'))), dependency_inventory_sha256: inventoryHash(report.inputs.slice(depInputsBefore)), dependencies: dependencyVersions };
    // Manual evidence is read after data identities are frozen, avoiding a
    // circular review digest. It remains individually bound in the full inputs.
    for (const manual of config.manual_reviews) for (const evidence of manual.evidence) {
      if (!roots[evidence.owner]) throw new Error('MANUAL_OWNER_UNAVAILABLE');
      const item = await addFile(evidence.owner, evidence.path, 'manual-evidence');
      if (item.sha256 !== evidence.sha256) throw new Error('MANUAL_EVIDENCE_STALE');
    }
    const applicableManual = requirements.requirements.filter(r => r.mode === 'manual' && r.profiles.includes(config.semantics_profile) && r.levels.some(level => report.scope.levels.includes(level)));
    const expectedExecutionIds = [
      ...config.runs.flatMap(run => CONFORMANCE_CHECKS.map(check => `${run.id}/${check}`)),
      ...fixtureInventory.fixtures.map(f => `fixture/${f.id}`), ...applicableManual.map(r => `manual/${r.id}`),
      'run/offline','run/dependencies','run/snapshot-integrity','run/source-identity','run/components',
      ...config.components.map(c => `component/${c.id}`), ...(config.mode === 'clean-checkout' ? ['run/clean-checkout'] : []),
      ...(config.semantics_profile === 'v1-candidate' && !['every-ai-law','publedge','ai-incident-law'].every(owner => config.expected_owners.includes(owner)) ? ['run/v1-owner-coverage'] : []),
      ...(config.semantics_profile === 'v1-candidate' && !/^1\.\d+\.\d+/.test(report.spec.version) ? ['run/spec-profile'] : []),
    ];
    report.scope.required_checks = [...expectedExecutionIds];
    const beforeInventory = inventoryHash(report.inputs);
    const job = { invocation: report.invocation, input_inventory_sha256: beforeInventory, evaluation_as_of: config.evaluation_as_of,
      spec_root: 'work/spec', fixture_directory: 'work/generated-fixtures',
      runs: config.runs.map(run => ({ ...run, invocation: `work/${run.owner}/${run.invocation}` })) };
    const jobBytes = Buffer.from(JSON.stringify(job));
    const jobPath = path.join(output.output, 'private-inputs/job.json'); await writeFile(jobPath, jobBytes, { mode: 0o600, flag: 'wx' });
    const worker = path.join(workspace, 'verifier/scripts/conformance-report-worker.mjs'), guard = path.join(workspace, 'verifier/scripts/lib/conformance-network-guard.mjs');
    const env = { PATH: process.env.PATH, TZ: 'UTC', LANG: 'C', OF_CONSUMER_REPORT_INVOCATION: report.invocation };
    await hooks.beforeWorker?.({ report, workspace });
    const started = performance.now();
    const executed = await processJob(['--import', guard, worker, jobPath], { env, timeoutMs, signal });
    await hooks.afterWorker?.({ executed, report, workspace });
    if (sha256(await readBounded(jobPath)) !== sha256(jobBytes)) throw new Error('COMPONENT_JOB_CHANGED');
    report.evidence.artifacts.push({ path: 'private-inputs/job.json', bytes: jobBytes.length, sha256: sha256(jobBytes) });
    const componentPath = path.join(output.output, 'private-inputs/component.json'); await writeFile(componentPath, executed.stdout, { mode: 0o600, flag: 'wx' });
    report.evidence.artifacts.push({ path: 'private-inputs/component.json', bytes: executed.stdout.length, sha256: sha256(executed.stdout) });
    report.evidence.commands.push({ component: 'core', argv: ['node','--import','private-inputs/work/verifier/scripts/lib/conformance-network-guard.mjs','private-inputs/work/verifier/scripts/conformance-report-worker.mjs','private-inputs/job.json'], exit_status: executed.code, duration_ms: performance.now() - started, stderr: safeMetadata(executed.stderr.toString()) });
    if (executed.code !== 0) throw new Error('COMPONENT_EXECUTION_FAILED');
    let packet; try { packet = parse(executed.stdout); } catch { throw new Error('COMPONENT_REPORT_MALFORMED'); }
    if (packet.version !== 1 || packet.invocation !== report.invocation || packet.input_inventory_sha256 !== beforeInventory || packet.evaluation_as_of !== config.evaluation_as_of || !Array.isArray(packet.checks) || !Array.isArray(packet.fixtures) || !Array.isArray(packet.generated)) throw new Error('COMPONENT_BINDING_INVALID');
    const expectedCheckKeys = config.runs.flatMap(run => CONFORMANCE_CHECKS.map(check => `${run.id}/${check}`)).sort();
    if (!isDeepStrictEqual(packet.checks.map(check => `${check.run}/${check.check}`).sort(), expectedCheckKeys) || packet.checks.some(check => !config.runs.some(run => run.id === check.run && run.owner === check.owner) || !['pass','fail','not-run','not-applicable'].includes(check.status) || !Array.isArray(check.diagnostics) || check.diagnostics.some(d => !id(d.code) || !['warning','error'].includes(d.severity)) || !Number.isFinite(check.duration_ms) || check.duration_ms < 0 || (check.status === 'pass' && check.diagnostics.some(d => d.severity === 'error')) || (check.status === 'fail' && !check.diagnostics.some(d => d.severity === 'error')))) throw new Error('COMPONENT_CHECK_COVERAGE');
    if (!packet.network || packet.network.mode !== 'node-api-denial' || packet.network.self_tests !== 6 || packet.network.denials < 6) throw new Error('NETWORK_DENIAL_UNPROVEN');
    report.evidence.network = packet.network;
    report.checks.push(checkRow({ id: 'run/offline', requirement: req('RUN-OFFLINE'), refs: report.inputs.filter(i => i.owner === 'verifier').map(i => i.id) }));
    report.checks.push(checkRow({ id: 'run/dependencies', requirement: req('RUN-DEPENDENCIES'), refs: report.inputs.filter(i => i.owner === 'dependencies').map(i => i.id) }));
    for (const item of packet.checks) {
      const requirement = checkRequirements.find(r => r.check === item.check);
      const result = { pass: 'pass', fail: 'fail', 'not-run': 'blocked', 'not-applicable': 'not-applicable' }[item.status];
      report.checks.push(checkRow({ id: `${item.run}/${item.check}`, requirement, owner: item.owner, result, diagnostics: item.diagnostics.map(d => ({ code: d.code, severity: d.severity, detail: safeDetail(d.detail) })),
        refs: report.inputs.filter(input => ['spec',item.owner].includes(input.owner)).map(input => input.id), output: 'private-inputs/component.json', duration: item.duration_ms, reason: item.reason, asOf: config.evaluation_as_of }));
    }
    if (!isDeepStrictEqual(packet.fixtures.map(item => item.id).sort(), fixtureInventory.fixtures.map(item => item.id).sort())) throw new Error('FIXTURE_COVERAGE');
    const generatedRoot = path.join(workspace, 'generated-fixtures');
    if (!isDeepStrictEqual((await filesUnder(generatedRoot)).sort(), packet.generated.map(item => item.path).sort())) throw new Error('FIXTURE_INPUT_COVERAGE');
    for (const generated of packet.generated) {
      const item = await snapshots.add('fixtures', generatedRoot, generated.path, 'generated-fixture', null);
      if (item.sha256 !== generated.sha256) throw new Error('FIXTURE_INPUT_CHANGED');
    }
    for (const fixture of fixtureInventory.fixtures) {
      const actual = packet.fixtures.find(item => item.id === fixture.id);
      if (actual.evaluation_as_of !== (fixture.evaluation_as_of === 'run' ? config.evaluation_as_of : fixture.evaluation_as_of)) throw new Error('FIXTURE_AS_OF_MISMATCH');
      if (!Array.isArray(actual.actual_errors) || !Array.isArray(actual.actual_warnings)) throw new Error('FIXTURE_REPORT_MALFORMED');
      const matches = isDeepStrictEqual([...actual.actual_errors].sort(), [...fixture.expected_errors].sort()) && isDeepStrictEqual([...actual.actual_warnings].sort(), [...fixture.expected_warnings].sort());
      report.checks.push(checkRow({ id: `fixture/${fixture.id}`, requirement: req('RUN-FIXTURE-COVERAGE'), fixture: fixture.id, asOf: actual.evaluation_as_of, result: matches ? 'pass' : 'fail',
        diagnostics: [...actual.actual_errors.map(code => ({ code, severity: 'error', detail: null })), ...actual.actual_warnings.map(code => ({ code, severity: 'warning', detail: null }))], expected: [...fixture.expected_errors,...fixture.expected_warnings], refs: report.inputs.filter(input => input.owner === 'fixtures').map(input => input.id), output: 'private-inputs/component.json' }));
    }
    if (new Set(config.manual_reviews.map(m => m.requirement_id)).size !== config.manual_reviews.length || config.manual_reviews.some(m => !applicableManual.some(r => r.id === m.requirement_id))) throw new Error('MANUAL_REVIEW_COVERAGE');
    for (const requirement of applicableManual) {
      const manual = config.manual_reviews.find(m => m.requirement_id === requirement.id);
      let result = 'pending';
      if (manual) {
        if (!isDeepStrictEqual(Object.keys(manual.source_bindings).sort(), Object.keys(roots).sort()) || !Object.keys(roots).every(owner => manual.source_bindings[owner] === originalIdentities[owner].content_inventory_sha256)) throw new Error('MANUAL_SOURCE_BINDING_STALE');
        result = { supported: 'pass', rejected: 'fail', pending: 'pending', unknown: 'blocked', conflicted: 'blocked' }[manual.outcome];
        report.manual_reviews.push({ requirement_id: requirement.id, reviewer: { label: safeMetadata(manual.reviewer.label), type: manual.reviewer.type }, authority: safeMetadata(manual.authority), reviewed_at: manual.reviewed_at, procedure: safeMetadata(manual.procedure), outcome: manual.outcome, rationale: safeMetadata(manual.rationale), source_bindings: manual.source_bindings, reviewed_sources: structuredClone(report.sources), request_ref: requestInput.id, evidence: manual.evidence.map(e => ({ owner: e.owner, sha256: e.sha256, input_ref: snapshots.keys.get(`${e.owner}/${e.path}`).id })), authenticated: false });
      } else report.manual_reviews.push({ requirement_id: requirement.id, outcome: 'pending', reason: 'required-review-unavailable' });
      report.checks.push(checkRow({ id: `manual/${requirement.id}`, requirement, result, refs: report.inputs.filter(input => input.kind === 'manual-evidence').map(input => input.id), reason: manual ? safeMetadata(manual.rationale) : 'required-review-unavailable' }));
    }
    // Consumer reports are separate bounded components, executed with this run
    // ID and then checked against their frozen fixture/record hashes.
    for (const component of config.components) {
      const componentOutput = path.join(workspace, `consumer-${component.id}.json`);
      const fixture = path.join(workspace, component.owner, component.fixture), directories = component.records.map(dir => path.join(workspace, component.owner, dir));
      const executed = await processJob(['--import', guard, path.join(workspace, 'verifier/scripts/check-consumer-traversals.mjs'), fixture, ...directories, '--report', componentOutput], { env, timeoutMs, signal });
      const bytes = await readBounded(componentOutput), child = parse(bytes);
      await hooks.component?.({ child, report });
      const fixtureInput = snapshots.keys.get(`${component.owner}/${component.fixture}`);
      if (child.report_type !== 'consumer-traversal' || child.schema_version !== 1 || child.invocation !== report.invocation || !child.complete || !['passed','failed'].includes(child.status) || child.fixture?.sha256 !== fixtureInput.sha256 || !Array.isArray(child.inputs) || child.inputs.length !== component.records.length) throw new Error('LINKED_COMPONENT_INVALID');
      const expectedCases = parse(await readBounded(fixture)).cases;
      if (!Array.isArray(child.cases) || !Array.isArray(expectedCases) || !isDeepStrictEqual(child.cases.map(c => c.id).sort(), expectedCases.map(c => c.id).sort()) || !Array.isArray(child.errors) || child.cases.some(c => !['passed','failed'].includes(c.status)) || (child.status === 'passed' && (child.errors.length || child.cases.some(c => c.status !== 'passed')))) throw new Error('LINKED_COMPONENT_INVALID');
      for (const [i, dir] of component.records.entries()) {
        const expected = snapshots.bindings.filter(b => b.item.owner === component.owner && path.relative(roots[component.owner], b.file).startsWith(`${dir}/`) && b.file.endsWith('.json')).map(b => b.item.sha256).sort();
        if (!isDeepStrictEqual(child.inputs[i].records.map(r => r.sha256).sort(), expected)) throw new Error('LINKED_COMPONENT_INPUT_STALE');
      }
      const saved = `private-inputs/consumer-${component.id}.json`; await writeFile(path.join(output.output, saved), bytes, { flag: 'wx', mode: 0o600 });
      report.evidence.component_reports.push({ id: component.id, invocation: report.invocation, path: saved, sha256: sha256(bytes), bytes: bytes.length });
      report.checks.push(checkRow({ id: `component/${component.id}`, requirement: req('RUN-COMPONENTS'), owner: component.owner, result: child.status === 'passed' && executed.code === 0 ? 'pass' : 'fail', refs: [fixtureInput.id], output: saved }));
    }
    report.checks.push(checkRow({ id: 'run/components', requirement: req('RUN-COMPONENTS', 'optional'), result: config.components.length ? 'pass' : 'not-applicable', reason: config.components.length ? null : 'No bounded consumer component requested.', refs: [requestInput.id, ...report.inputs.filter(i => i.kind === 'component-fixture').map(i => i.id)] }));
    await hooks.beforeFinal?.({ report, workspace });
    if (signal?.aborted) throw new Error('CHECK_INTERRUPTED');
    await snapshots.verify();
    for (const directory of directories) if (!isDeepStrictEqual(await filesUnder(directory.root, directory.rel), directory.files)) throw new Error('INPUT_INVENTORY_CHANGED');
    for (const owner of Object.keys(roots)) {
      const relevant = snapshots.bindings.filter(b => b.item.owner === owner && b.item.kind !== 'manual-evidence').map(b => path.relative(roots[owner], b.file).split(path.sep).join('/'));
      const now = gitIdentity(roots[owner], originalIdentities[owner].content_inventory_sha256, relevant);
      if (!isDeepStrictEqual(now, originalIdentities[owner])) throw new Error('SOURCE_IDENTITY_CHANGED');
    }
    report.checks.push(checkRow({ id: 'run/snapshot-integrity', requirement: req('RUN-SNAPSHOT'), refs: report.inputs.map(item => item.id) }));
    if (config.semantics_profile === 'v1-candidate' && !['every-ai-law','publedge','ai-incident-law'].every(owner => config.expected_owners.includes(owner))) report.checks.push(checkRow({ id: 'run/v1-owner-coverage', requirement: req('G7', 'mixed'), result: 'blocked', reason: 'V1 G7 requires all three canonical adopter owners and their actual exports.' }));
    if (config.semantics_profile === 'v1-candidate' && !/^1\.\d+\.\d+/.test(report.spec.version)) report.checks.push(checkRow({ id: 'run/spec-profile', requirement: req('G2', 'mixed'), result: 'unsupported', reason: 'A v1-candidate report requires the actual version 1 candidate sources; a 0.6 baseline cannot be substituted.' }));
    const exact = report.sources.every(source => source.identity.kind === 'git' && source.identity.dirty === false);
    report.checks.push(checkRow({ id: 'run/source-identity', requirement: req('RUN-SOURCE-IDENTITY'), result: config.mode === 'development' || exact ? 'pass' : 'blocked', refs: [], reason: exact ? null : 'exact-source-mode-requires-clean-committed-source-identities' }));
    if (config.mode === 'clean-checkout') report.checks.push(checkRow({ id: 'run/clean-checkout', requirement: req('G1', 'mixed'), result: 'unsupported', reason: 'This runner binds installed dependencies but does not perform a fresh public-prerequisite installation; clean onboarding acceptance requires its separate gate.' }));
    if (!isDeepStrictEqual(report.checks.map(c => c.id).sort(), [...expectedExecutionIds].sort())) throw new Error('RUN_CHECK_COVERAGE');
    report.errors = [];
    report.evidence.input_inventory_sha256 = inventoryHash(report.inputs);
    report.evidence.execution_input_inventory_sha256 = beforeInventory;
    report.requirements.coverage.actual_requirements = new Set(report.checks.map(c => c.requirement_id)).size;
    report.requirements.coverage.executed_fixtures = report.checks.filter(c => c.fixture_id !== null).length;
    report.requirements.coverage.branches = report.checks.filter(c => c.fixture_id === null).length;
    aggregateConformance(report);
    report.finished_at = new Date().toISOString();
    if (!validateReport(report)) throw new Error('REPORT_SCHEMA_INVALID');
    const integrity = await validateConformanceReport(report); if (!integrity.valid) throw new Error(integrity.errors[0]);
    const finalDigest = sha256(JSON.stringify(report));
    await hooks.beforeWrite?.({ report, output: output.output });
    if (sha256(JSON.stringify(report)) !== finalDigest) throw new Error('REPORT_CHANGED');
    if (hooks.beforeWrite) await snapshots.verify();
    if (!validateReport(report)) throw new Error('REPORT_SCHEMA_INVALID');
    const reproduction = structuredClone(config); reproduction.mode = 'development';
    for (const [owner, source] of Object.entries(reproduction.sources)) source.root = `work/${owner}`;
    const reproductionBytes = Buffer.from(JSON.stringify(reproduction, null, 2) + '\n');
    await writeFile(path.join(output.output, 'private-inputs/reproduce.json'), reproductionBytes, { mode: 0o600, flag: 'wx' });
    report.evidence.artifacts.push({ path: 'private-inputs/reproduce.json', bytes: reproductionBytes.length, sha256: sha256(reproductionBytes) });
    const summary = Buffer.from(summarizeConformance(report));
    await writeFile(path.join(output.output, 'summary.txt'), summary, { mode: 0o600, flag: 'wx' });
    report.evidence.artifacts.push({ path: 'summary.txt', bytes: summary.length, sha256: sha256(summary) });
    await output.persist(report);
    return { report, exitCode: report.status === 'pass' ? 0 : report.status === 'fail' ? 1 : 2 };
  } catch (error) {
    report.status = 'error'; report.complete = false; report.accepted_level = null; report.errors = [safeCode(error)]; report.finished_at = new Date().toISOString();
    if (error.partial && output) {
      try { const bytes = Buffer.concat([error.partial.stdout, error.partial.stderr]); await writeFile(path.join(output.output, 'private-inputs/interrupted.log'), bytes, { mode: 0o600, flag: 'wx' }); report.evidence.artifacts.push({ path: 'private-inputs/interrupted.log', bytes: bytes.length, sha256: sha256(bytes) }); } catch {}
    }
    if (output) {
      try {
        await output.discardSummary();
        await writeFile(path.join(output.output, 'summary-error.txt'), summarizeConformance(report), { mode: 0o600, flag: 'wx' });
        await output.persist(report);
      } catch { await output.invalidate(); }
    }
    return { report, exitCode: 2 };
  } finally { await output?.handle.close(); }
}

// Schema validation is necessary but cross-field coverage, completion and input
// references are checked independently. This checks integrity, not authenticity.
export async function validateConformanceReport(report, { schemaRoot = ownRoot } = {}) {
  const validate = await validator(schemaRoot, 'conformance-report-v1.schema.json');
  if (!validate(report)) return { valid: false, errors: ['REPORT_SCHEMA_INVALID'] };
  const errors = [], ids = report.checks.map(c => c.id), inputIds = new Set(report.inputs.map(i => i.id));
  try { verifyScope(report); } catch { errors.push('REPORT_CANDIDATE_SCOPE'); }
  if (new Set(ids).size !== ids.length || inputIds.size !== report.inputs.length) errors.push('REPORT_DUPLICATE_IDS');
  if (ids.some(key => !report.scope.required_checks.includes(key)) || (report.complete && !isDeepStrictEqual([...ids].sort(), [...report.scope.required_checks].sort()))) errors.push('REPORT_CHECK_COVERAGE');
  if (report.checks.some(c => [...c.input_refs,...c.applicability.evidence_refs].some(key => !inputIds.has(key)))) errors.push('REPORT_INPUT_REFERENCE');
  if (report.requirements) {
    try { validateConformanceContract({ version: report.requirements.version, requirements: report.requirements.required }, { version: '1.0.0', fixtures: report.requirements.fixture_inventory }); } catch { errors.push('REPORT_REQUIREMENT_COVERAGE'); }
    const known = new Set(report.requirements.required.map(r => r.id));
    const manual = report.requirements.required.filter(r => r.mode === 'manual' && r.profiles.includes(report.scope.semantics_profile) && r.levels.some(level => report.scope.levels.includes(level)));
    const required = [
      ...report.scope.runs.flatMap(run => CONFORMANCE_CHECKS.map(check => `${run.id}/${check}`)),
      ...report.requirements.fixture_inventory.map(f => `fixture/${f.id}`), ...manual.map(r => `manual/${r.id}`),
      'run/offline','run/dependencies','run/snapshot-integrity','run/source-identity','run/components',
      ...report.evidence.component_reports.map(c => `component/${c.id}`), ...(report.scope.mode === 'clean-checkout' ? ['run/clean-checkout'] : []),
      ...(report.scope.semantics_profile === 'v1-candidate' && !['every-ai-law','publedge','ai-incident-law'].every(owner => report.scope.owners.includes(owner)) ? ['run/v1-owner-coverage'] : []),
      ...(report.scope.semantics_profile === 'v1-candidate' && !/^1\.\d+\.\d+/.test(report.spec?.version) ? ['run/spec-profile'] : []),
    ];
    if (!isDeepStrictEqual([...report.scope.required_checks].sort(), required.sort())) errors.push('REPORT_REQUIRED_CHECKS');
    if (report.complete && !isDeepStrictEqual(report.manual_reviews.map(m => m.requirement_id).sort(), manual.map(m => m.id).sort())) errors.push('REPORT_MANUAL_COVERAGE');
    for (const review of report.manual_reviews) {
      const check = report.checks.find(c => c.id === `manual/${review.requirement_id}`);
      if (!check || check.result !== ({ supported: 'pass', rejected: 'fail', pending: 'pending', unknown: 'blocked', conflicted: 'blocked' })[review.outcome]) errors.push('REPORT_MANUAL_OUTCOME');
    }
    if (report.checks.some(c => !known.has(c.requirement_id))) errors.push('REPORT_REQUIREMENT_REFERENCE');
    const executed = report.checks.filter(c => c.fixture_id !== null), expected = report.requirements.fixture_inventory;
    if (executed.some(c => !expected.some(f => f.id === c.fixture_id)) || (report.complete && !isDeepStrictEqual(executed.map(c => c.fixture_id).sort(), expected.map(f => f.id).sort()))) errors.push('REPORT_FIXTURE_COVERAGE');
    for (const check of executed) {
      const expectation = expected.find(f => f.id === check.fixture_id); if (!expectation) continue;
      const errorsActual = check.actual_diagnostics.filter(d => d.severity === 'error').map(d => d.code).sort();
      const warningsActual = check.actual_diagnostics.filter(d => d.severity === 'warning').map(d => d.code).sort();
      const pass = isDeepStrictEqual(errorsActual, [...expectation.expected_errors].sort()) && isDeepStrictEqual(warningsActual, [...expectation.expected_warnings].sort());
      if ((check.result === 'pass') !== pass || check.evaluation_as_of !== (expectation.evaluation_as_of === 'run' ? report.evaluation_as_of : expectation.evaluation_as_of)) errors.push('REPORT_FIXTURE_OUTCOME');
    }
  }
  for (const source of report.sources) {
    const selected = report.inputs.filter(i => i.owner === source.owner && i.kind !== 'manual-evidence');
    if (inventoryHash(selected) !== source.identity.content_inventory_sha256) errors.push('REPORT_SOURCE_INVENTORY');
  }
  if (report.spec && !isDeepStrictEqual(report.spec.identity, report.sources.find(s => s.owner === 'spec')?.identity)) errors.push('REPORT_SPEC_IDENTITY');
  if (report.verifier && !isDeepStrictEqual(report.verifier.identity, report.sources.find(s => s.owner === 'verifier')?.identity)) errors.push('REPORT_VERIFIER_IDENTITY');
  if (report.evidence.input_inventory_sha256 && report.evidence.input_inventory_sha256 !== inventoryHash(report.inputs)) errors.push('REPORT_INPUT_INVENTORY');
  if (report.evidence.execution_input_inventory_sha256 && report.evidence.execution_input_inventory_sha256 !== inventoryHash(report.inputs.filter(i => i.owner !== 'fixtures'))) errors.push('REPORT_EXECUTION_INVENTORY');
  if (report.evidence.component_reports.some(c => c.invocation !== report.invocation)) errors.push('REPORT_STALE_COMPONENT');
  if (report.status === 'pass' && report.scope.mode === 'exact-source' && report.sources.some(s => s.identity.kind !== 'git' || s.identity.dirty !== false)) errors.push('REPORT_SOURCE_ACCEPTANCE');
  if (report.errors.length && report.status !== 'error') errors.push('REPORT_ERROR_STATUS');
  if (report.scope.required_checks.length) {
    const combined = structuredClone(report); aggregateConformance(combined);
    if (combined.status !== report.status || combined.complete !== report.complete || combined.accepted_level !== report.accepted_level) errors.push('REPORT_AGGREGATION');
  }
  return { valid: !errors.length, errors: [...new Set(errors)] };
}

export async function verifyConformanceBundle(directory) {
  try {
    const { safePath } = await import('./conformance-report-io.mjs');
    const report = parse(await readBounded(await safePath(directory, 'report.json')));
    const validated = await validateConformanceReport(report); if (!validated.valid) return validated;
    for (const item of [...report.inputs.map(i => ({ path: i.snapshot_path, sha256: i.sha256, bytes: i.bytes })),...report.evidence.artifacts,...report.evidence.component_reports]) {
      const bytes = await readBounded(await safePath(directory, item.path));
      if (bytes.length !== item.bytes || sha256(bytes) !== item.sha256) return { valid: false, errors: ['BUNDLE_ARTIFACT_CHANGED'] };
    }
    if (report.evidence.artifacts.some(a => a.path === 'private-inputs/component.json')) {
      const packet = parse(await readBounded(await safePath(directory, 'private-inputs/component.json')));
      if (packet.invocation !== report.invocation || packet.input_inventory_sha256 !== report.evidence.execution_input_inventory_sha256 || packet.evaluation_as_of !== report.evaluation_as_of) return { valid: false, errors: ['BUNDLE_STALE_COMPONENT'] };
      for (const item of packet.checks) {
        const check = report.checks.find(c => c.id === `${item.run}/${item.check}`), status = { pass: 'pass', fail: 'fail', 'not-run': 'blocked', 'not-applicable': 'not-applicable' }[item.status];
        if (!check || check.result !== status || !isDeepStrictEqual(check.actual_diagnostics, item.diagnostics.map(d => ({ code: d.code, severity: d.severity, detail: safeDetail(d.detail) })))) return { valid: false, errors: ['BUNDLE_COMPONENT_OUTCOME'] };
      }
    }
    return { valid: true, errors: [] };
  } catch { return { valid: false, errors: ['BUNDLE_UNAVAILABLE'] }; }
}
