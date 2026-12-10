// Review-only inventory extractor; stdout only. Does not measure test coverage.
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { GRAPH_DIAGNOSTIC_CODES } from '../../../scripts/lib/adopter-kit.mjs';
import { GRAPH_RULE_MUTATIONS } from '../../../tests/fixtures/graph-rule-mutations.mjs';
import { releaseArtifactInventory } from '../../../scripts/lib/contract-inventory.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const git = args => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const pkg = JSON.parse(await readFile(path.join(root, 'package.json')));
const tracked = git(['ls-files']).split('\n');
const selected = tracked.filter(p => /^(schema\/|scripts\/|tests\/|examples\/|\.github\/workflows\/)/.test(p)
  || ['PROTOCOL.md', 'INTENT.md', 'ROADMAP.md', 'README.md', 'CONTRIBUTING.md', 'package.json', 'package-lock.json', 'MANIFEST.yaml', 'AGENTS.md',
    'reference/v1-acceptance-contract.md', 'reference/decisions/provenance-extensions-and-conformance.md',
    'reference/iri-naming-and-crosswalks.md', 'reference/crosswalks/legalruleml.md',
    'docs/index.html', 'docs/llms.txt', 'docs/llms-full.txt', 'docs/agents.json', 'assistant-guide.txt', 'assistant-guide-manifest.txt'].includes(p));
const source_files = [];
for (const p of selected.sort()) {
  const bytes = await readFile(path.join(root, p));
  source_files.push({ path: p, bytes: bytes.length, sha256: hash(bytes) });
}
const mapLine = n => n === 65 ? 'R01' : n === 114 ? 'R04' : n === 164 ? 'R05' : n === 166 ? 'R06'
  : n === 172 ? 'R07' : n <= 206 ? 'R09' : n <= 212 ? 'R10' : n <= 223 ? 'R11'
  : n === 231 ? 'R13' : n === 250 ? 'R14' : n === 258 ? 'R15' : n <= 274 ? 'R16'
  : n === 276 ? 'R17' : n <= 338 ? 'R19' : n === 342 ? 'R20' : n === 351 ? 'R21'
  : n <= 377 ? 'R22' : n <= 389 ? 'R23' : n === 399 ? 'R24' : n === 410 ? 'R25' : n === 420 ? 'R26' : null;
const protocol = (await readFile(path.join(root, 'PROTOCOL.md'), 'utf8')).split('\n');
const protocol_normative_occurrences = protocol.flatMap((text, i) => /\b(MUST|SHOULD|MAY|REQUIRED|RECOMMENDED)\b/.test(text)
  ? [{ line: i + 1, text, coverage_row: mapLine(i + 1) }] : []);
if (protocol_normative_occurrences.some(r => !r.coverage_row)) throw new Error('Unmapped uppercase normative occurrence');
const keywords = new Set(['type', 'required', 'const', 'enum', 'format', 'pattern', 'minLength', 'maxLength', 'minItems', 'maxItems',
  'uniqueItems', 'minimum', 'maximum', 'additionalProperties', 'unevaluatedProperties', '$ref', 'allOf', 'anyOf', 'oneOf', 'not', 'if', 'then', 'else', 'contains', 'minProperties', 'maxProperties', 'dependentRequired']);
const schema_constraints = [];
const schema_documents = [];
const escape = s => s.replaceAll('~', '~0').replaceAll('/', '~1');
for (const file of (await readdir(path.join(root, 'schema'))).filter(p => p.endsWith('.schema.json')).sort()) {
  const schema = JSON.parse(await readFile(path.join(root, 'schema', file), 'utf8'));
  const row = `S-${file.replace('.schema.json', '')}`;
  const start = schema_constraints.length;
  function walk(node, pointer = '') {
    if (!node || typeof node !== 'object') return;
    for (const [k, value] of Object.entries(node)) {
      const at = `${pointer}/${escape(k)}`;
      if (keywords.has(k)) schema_constraints.push({ source: `schema/${file}`, pointer: at, keyword: k,
        value: ['allOf', 'anyOf', 'oneOf'].includes(k) ? { branch_count: value.length } :
          value && typeof value === 'object' && !Array.isArray(value) ? { child_pointer: at } : value,
        coverage_row: row, coverage: 'implementation-present; independent per-constraint fixture mapping pending' });
      if (['properties', '$defs', 'patternProperties', 'dependentSchemas'].includes(k)) {
        for (const [name, child] of Object.entries(value)) walk(child, `${at}/${escape(name)}`);
      } else if (['allOf', 'anyOf', 'oneOf', 'prefixItems'].includes(k)) {
        value.forEach((child, i) => walk(child, `${at}/${i}`));
      } else if (['items', 'additionalProperties', 'unevaluatedProperties', 'not', 'if', 'then', 'else', 'contains', 'propertyNames'].includes(k)) {
        walk(value, at);
      }
    }
  }
  walk(schema);
  schema_documents.push({ path: `schema/${file}`, id: schema.$id, coverage_row: row, constraint_locations: schema_constraints.length - start });
}
const release_pinned = [];
for (const artifact of await releaseArtifactInventory(root, pkg.version)) {
  const bytes = await readFile(path.join(root, artifact.path));
  release_pinned.push({ path: artifact.path, sha256: hash(bytes) });
}
const graph_mutations = GRAPH_RULE_MUTATIONS.map(({code, valid, invalid}) => ({ code,
  valid_sha256: hash(JSON.stringify(valid)), invalid_sha256: hash(JSON.stringify(invalid)), fixture_source: 'tests/fixtures/graph-rule-mutations.mjs' }));
console.log(JSON.stringify({ inventory_format: 'review-inventory-v1', review_date: '2026-12-09',
  coverage_warning: 'Inventory is not exhaustive fixture coverage or v1 acceptance.',
  baseline: { revision: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), upstream: git(['rev-parse', 'origin/main']),
    version: pkg.version, tracked_changes: git(['diff', '--name-only', 'HEAD']).split('\n').filter(Boolean),
    worktree_status: git(['status', '--porcelain=v1']), node: process.version },
  source_files, protocol_normative_occurrences, schema_documents, schema_constraints,
  graph_codes: GRAPH_DIAGNOSTIC_CODES, graph_mutations, release_pinned }, null, 2));
