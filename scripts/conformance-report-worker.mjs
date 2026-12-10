import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { validateConformance } from './lib/conformance.mjs';
import { fixtureResults, diagnosticCode } from './lib/conformance-report-fixtures.mjs';
import { safeMetadata } from './lib/consumer-report.mjs';
const job = JSON.parse(await readFile(process.argv[2], 'utf8'));
const jobBase = path.dirname(path.resolve(process.argv[2]));
job.spec_root = path.resolve(jobBase, job.spec_root);
job.fixture_directory = path.resolve(jobBase, job.fixture_directory);
for (const run of job.runs) run.invocation = path.resolve(jobBase, run.invocation);
const packet = { version: 1, invocation: job.invocation, input_inventory_sha256: job.input_inventory_sha256, evaluation_as_of: job.evaluation_as_of, checks: [], fixtures: [], generated: [], network: null };
for (const run of job.runs) {
  const started = performance.now();
  const config = JSON.parse(await readFile(run.invocation, 'utf8'));
  const result = await validateConformance(config, { baseDir: path.dirname(run.invocation), specRoot: job.spec_root, evaluationAsOf: job.evaluation_as_of });
  for (const check of result.checks) {
    const diagnostics = check.failures.map(message => ({ code: diagnosticCode(message, check.name), severity: 'error', detail: safeMetadata(message) }));
    // Warnings are emitted once, separately, never promoted to failures.
    if (check.name === 'jsonld') diagnostics.push(...result.warnings.map(warning => ({ code: warning.code, severity: 'warning', detail: safeMetadata(warning.message) })));
    packet.checks.push({ owner: run.owner, run: run.id, check: check.name, status: check.status, reason: check.reason ? safeMetadata(check.reason) : null, diagnostics, duration_ms: performance.now() - started });
  }
}
await mkdir(job.fixture_directory, { recursive: true });
const proof = await fixtureResults(job.fixture_directory, { specRoot: job.spec_root, evaluationAsOf: job.evaluation_as_of });
packet.fixtures = proof.outcomes; packet.generated = proof.generated;
packet.network = globalThis.__OF_NETWORK_EVIDENCE;
process.stdout.write(JSON.stringify(packet));
