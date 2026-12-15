// Run from a clean checkout. Supply a new output directory outside the checkout.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const root = process.cwd();
const load = name => import(pathToFileURL(path.join(root, 'scripts/lib', name + '.mjs')));
const { writeAdopterExport } = await load('adopter-kit');
const { runConformanceReport, verifyConformanceBundle } = await load('conformance-report');
const { createContinuityBaseline } = await load('identifier-continuity');
const input = JSON.parse(await readFile(new URL('onboarding.json', import.meta.url)));
assert.equal(execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), input.revision);
assert.equal(execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }), '');
const output = path.resolve(process.argv[2]);
assert(!output.startsWith(root + path.sep));
await mkdir(output, { mode: 0o700 });
const owner = path.join(output, 'library');
const json = (file, data) => writeFile(file, JSON.stringify(data, null, 2) + '\n', { flag: 'wx' });
const [instrument, term] = input.records;
const dirs = { instruments: 'policy', terms: 'clause' };
await writeAdopterExport({ recordsByKind: { instruments: [instrument], terms: [term] },
  apiDir: path.join(owner, 'api'), docsDir: path.join(owner, 'docs'), companionDirs: dirs,
  generated: '2026-12-14T00:00:00Z' });
const adopter = 'https://example.org/';
function entity(prefix) {
  return { 'void:uriSpace': adopter + prefix + '/', uriTemplate: adopter + prefix + '/{slug}',
    'void:uriRegexPattern': '^https://example\\.org/' + prefix + '/[a-z-]+$' };
}
await json(path.join(owner, 'profile.jsonld'), { '@context': instrument['@context'], '@type': 'of:NamingProfile',
  profileVersion: '2.0.0', appliesTo: 'obligation-first >=0.6.0 <0.7.0', adopter,
  entities: { Instrument: entity('policy'), Term: entity('clause') } });
await json(path.join(owner, 'baseline.json'), createContinuityBaseline({ adopter, release: 'synthetic-library',
  entries: input.records.map(record => ({ record })) }));
await json(path.join(owner, 'local.json'), { level: 2, profile: 'profile.jsonld', baseline: 'baseline.json',
  profileManifest: { notApplicable: 'Unpublished demonstration.' }, apiDir: 'api', kinds: Object.keys(dirs),
  companions: { root: 'docs', dirs }, deprecated: { notApplicable: 'First synthetic edition.' },
  tombstones: { notApplicable: 'No retirements.' } });
const requestPath = path.join(output, 'request.json');
await json(requestPath, { version: 1, evaluation_as_of: '2026-12-14', mode: 'development',
  semantics_profile: 'released-reference', contract: {
    requirements_sha256: '47ae1c9143354c80205a69c88d109ad7296e324283000db2454cced03980b7e7',
    fixtures_sha256: '6cf09bffeff62b02c0880bdf0d9e973a9589b22b169f601dff1097764aeb8ac5' },
  sources: { spec: { root, role: 'spec' }, library: { root: owner, role: 'adopter' } },
  expected_owners: ['library'], runs: [{ id: 'local', owner: 'library', invocation: 'local.json' }],
  manual_reviews: [], components: [] });
const outputPath = path.join(output, 'bundle');
const { report, exitCode } = await runConformanceReport({ requestPath, outputPath });
const integrity = await verifyConformanceBundle(outputPath);
const checks = report.checks.map(({ id, result, actual_diagnostics }) =>
  [id, result, actual_diagnostics.map(d => d.code)]);
console.log(JSON.stringify({ format: report.report_format_version, invocation: report.invocation,
  spec: report.spec.version, revision: input.revision, status: report.status, complete: report.complete,
  exitCode, integrity, coverage: report.requirements.coverage, network: report.evidence.network,
  sources: report.sources, checks, errors: report.errors }, null, 2));
assert(integrity.valid);
assert.equal(report.status, 'blocked');
assert.equal(report.complete, false);
assert.equal(exitCode, 2);
assert.deepEqual(report.manual_reviews.map(r => r.requirement_id).sort(), ['MR-NORMATIVE-GAPS', 'MR-SOURCE']);
assert.equal(checks.filter(([id, result]) => id.startsWith('fixture/') && result === 'pass').length, 65);
assert.deepEqual(checks.filter(([, result]) => !['pass', 'not-applicable'].includes(result))
  .map(([id]) => id).sort(), ['manual/MR-NORMATIVE-GAPS', 'manual/MR-SOURCE']);
