#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { validateConformance } from './lib/conformance.mjs';
import { printRecordWarnings } from './lib/record-warnings.mjs';

export async function main(args = process.argv.slice(2)) {
  if (args.length !== 1) {
    console.error('Usage: node scripts/validate-conformance.mjs invocation.json');
    return 2;
  }
  try {
    const file = path.resolve(args[0]);
    const result = await validateConformance(JSON.parse(await readFile(file, 'utf8')), { baseDir: path.dirname(file) });
    for (const check of result.checks) console.log(`${check.name}: ${check.status}${check.reason ? ` (${check.reason})` : ''}`);
    if (result.identifierContinuity) {
      console.log(`Live HTTP verification: ${result.identifierContinuity.http.status} (${result.identifierContinuity.http.reason})`);
      for (const removal of result.identifierContinuity.local.reviewedRemovals) console.log(`Reviewed removal (local-only): ${removal.id}`);
    }
    printRecordWarnings(result.warnings);
    for (const failure of result.failures) console.error(`- ${failure}`);
    console.log(`${result.recordCount} logical records; ${result.failures.length} failures.`);
    return result.failures.length ? 1 : 0;
  } catch (error) { console.error(error.message); return 2; }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = await main();
