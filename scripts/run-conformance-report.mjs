#!/usr/bin/env node
import { runConformanceReport, summarizeConformance } from './lib/conformance-report.mjs';
const args = process.argv.slice(2), controller = new AbortController();
process.once('SIGINT', () => controller.abort()); process.once('SIGTERM', () => controller.abort());
if (args.length !== 3 || args[1] !== '--output' || args[0].startsWith('--')) {
  console.error('Usage: node scripts/run-conformance-report.mjs REQUEST.json --output NEW_DIRECTORY'); process.exitCode = 2;
} else {
  const result = await runConformanceReport({ requestPath: args[0], outputPath: args[2], signal: controller.signal });
  process.stdout.write(summarizeConformance(result.report)); process.exitCode = result.exitCode;
}
