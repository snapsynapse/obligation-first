// Offline development regression for the G8 owner exports in sibling checkouts.
// The zero-warning assertion is specific to these snapshots, not a protocol rule.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import jsonld from 'jsonld';
import { validateConformance } from '../../scripts/lib/conformance.mjs';
import { localDocumentLoader } from '../../scripts/lib/jsonld-contract.mjs';

const read = url => JSON.parse(readFileSync(url, 'utf8'));
const documentLoader = localDocumentLoader(read(new URL('../../schema/context.jsonld', import.meta.url)));
const fields = keys => Object.fromEntries(keys.map(key => [key, 'probe']));
const camel = key => key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());

async function checkEvidence(context, prefix, vocab, parent, review, nested) {
  // Non-null probes also exercise terms that real records may leave null.
  const root = ['admission_status', 'projection_basis', review];
  const [expanded] = await jsonld.expand({
    '@context': context, ...fields(root), [prefix + ':' + parent]: [fields(nested)]
  }, { documentLoader });
  for (const key of root) assert.equal(expanded[vocab + camel(key)][0]['@value'], 'probe');
  const [input] = expanded[vocab + parent];
  for (const key of nested) {
    const term = key === 'admission_status' ? 'inputAdmissionStatus' : camel(key);
    assert.equal(input[vocab + term][0]['@value'], 'probe');
  }
}

for (const [name, count] of [['every-ai-law', 753], ['publedge', 130], ['ai-incident-law', 357]]) {
  const base = new URL('../../../' + name + '/', import.meta.url);
  const config = read(new URL('.of-conformance.json', base));
  assert.equal(config.level, 2);
  const result = await validateConformance(config, {
    baseDir: fileURLToPath(base), evaluationAsOf: '2026-12-21'
  });
  assert.equal(result.recordCount, count);
  assert.deepEqual(result.failures, []);
  assert.deepEqual(result.warnings, []);
  for (const check of result.checks) {
    assert.equal(check.status, check.name === 'level3' ? 'not-applicable' : 'pass', check.name);
  }
  if (name !== 'ai-incident-law') {
    const context = read(new URL(config.apiDir + '/authorities.json', base)).authorities[0]['@context'];
    if (name === 'every-ai-law') {
      await checkEvidence(context, 'eal', 'https://everyailaw.com/vocab/', 'source_review_evidence',
        'source_review_unresolved', ['acquisition', 'document_type', 'original_sha256', 'sha256']);
    } else {
      await checkEvidence(context, 'pub', 'https://publedge.org/vocab/', 'evidence_inputs',
        'source_review_conflicts', ['admission_status', 'canonical_sha256', 'canonical_unit',
          'native_file_sha256', 'native_path', 'retained_primary_sha256', 'review_packet_sha256',
          'unresolved', 'unresolved_review_state']);
    }
  }
  console.log(name, count, 'records, all applicable Level 2 checks passed, zero record warnings');
}
