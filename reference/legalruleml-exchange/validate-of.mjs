// Use the real local validators for both the input and the reconstructed set.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadSchemas, validateRecordShapes, validateRecordGraph } from '../../scripts/lib/adopter-kit.mjs';
import { validateJsonLdRecordsDetailed } from '../../scripts/lib/jsonld-contract.mjs';
const root = new URL('../../schema/', import.meta.url);
const schemas = await loadSchemas(fileURLToPath(root));
const contextDocument = JSON.parse(readFileSync(new URL('context.jsonld', root)));
const entries = JSON.parse(readFileSync(0, 'utf8')).map((record, i) => ({ record, rel: 'record-' + i }));
const shape = validateRecordShapes(entries, schemas);
const graph = validateRecordGraph(entries);
const { failures, warnings } = await validateJsonLdRecordsDetailed(entries, { contextDocument });
const network = globalThis.__OF_NETWORK_EVIDENCE;
if (!entries.length || shape.length || graph.length || failures.length || warnings.length ||
    network?.self_tests !== 6 || network.denials !== 6) {
  console.error(JSON.stringify({ shape, graph, failures, warnings, network }));
  process.exitCode = 1;
} else {
  console.log(JSON.stringify({ valid: entries.length, network }));
}
