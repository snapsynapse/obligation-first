// Review-only counterexamples. This is not the proposed v1 conformance runner.
// Emits inputs and actual diagnostics; never changes source or adopter records.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { OF_CONTEXT, loadSchemas, validateRecordShapes, validateRecordGraphDetailed } from '../../../scripts/lib/adopter-kit.mjs';
import { validateJsonLdRecord } from '../../../scripts/lib/jsonld-contract.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const schemas = await loadSchemas(path.join(root, 'schema'));
const contextDocument = JSON.parse(await readFile(path.join(root, 'schema/context.jsonld'), 'utf8'));
const iri = name => `https://example.org/${name}`;
const record = (name, type, fields) => ({ '@context': OF_CONTEXT, '@id': iri(name), '@type': type, ...fields });
const instrument = record('instrument', 'of:Instrument', { title: 'Synthetic instrument', kind: 'statute' });
const term = record('term', 'of:Term', { parent_instrument: instrument['@id'], summary: 'Synthetic clause', creates: [iri('primary'), iri('repair')] });
const primary = record('primary', 'of:Requirement', { title: 'Synthetic primary duty', created_by: term['@id'] });
const repair = record('repair', 'of:Reparation', { title: 'Synthetic secondary duty', created_by: term['@id'], triggers_on_violation_of: [primary['@id']] });
const authority = record('authority', 'of:Authority', { organization: { '@type': 'gist:Organization', name: 'Synthetic organization' } });
const base = [instrument, term, primary, repair];
const { creates: ignoredCreates, ...termWithoutCreates } = term;
const cases = [
  ['baseline', 'pass', base],
  ['missing-context-control', 'reject', base.map(r => r === primary ? { ...r, '@context': undefined } : r)],
  ['dangling-trigger-control', 'reject', base.map(r => r === repair ? { ...r, triggers_on_violation_of: [iri('absent')] } : r)],
  ['adopter-local-id', 'pass', base],
  ['term-without-section', 'coverage-gap', base],
  ['violationOf-dangling', 'coverage-gap', base.map(r => r === repair ? { ...r, violationOf: [iri('absent')] } : r)],
  ['violationOf-inconsistent', 'coverage-gap', base.map(r => r === repair ? { ...r, violationOf: [term['@id']] } : r)],
  ['unmapped-extension', 'coverage-gap', base.map(r => r === primary ? { ...r, private_editorial_flag: 'synthetic' } : r)],
  ['authority-self-fragment', 'coverage-gap', [...base, { ...authority, authority_basis: { kind: 'statutory', instrument_ref: `${authority['@id']}#invented-basis` } }]],
  ['reverse-composition-missing', 'coverage-boundary', base.map(r => r === term ? termWithoutCreates : r)],
];
const output = [];
for (const [id, intent, records] of cases) {
  const entries = records.map((record, i) => ({ rel: `synthetic/${i}.json`, record }));
  const shape = validateRecordShapes(entries, schemas).map(f => ({ rel: f.entry.rel, message: f.message, errors: f.errors }));
  const graph = validateRecordGraphDetailed(entries);
  const jsonld = (await Promise.all(entries.map(e => validateJsonLdRecord(e, { contextDocument })))).flat();
  output.push({ id, intent, records, shape, graph, jsonld, accepted: !shape.length && !graph.length && !jsonld.length });
}
console.log(JSON.stringify({ review_only: true, cases: output }, null, 2));
if (!output[0].accepted || output.filter(c => c.intent === 'reject').some(c => c.accepted)) process.exitCode = 1;
