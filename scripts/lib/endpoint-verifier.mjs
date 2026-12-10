import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { releaseArtifactInventory, publicProbeInventory } from './contract-inventory.mjs';
import { canonicalSupplementalArtifacts, verifyOne, resolveSourceTag, sourceUrl,
  identityErrors, exactInventoryErrors, DEFAULT_LIMITS } from './hosted-artifact-verifier.mjs';

const SITE = 'https://obligationfirst.org';
const REPOSITORY = 'https://github.com/snapsynapse/obligation-first';
const issue = (code, detail) => ({ code, detail });
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const json = async file => JSON.parse(await readFile(file, 'utf8'));
export function endpointContentTypes(artifact) {
  if (artifact.url.endsWith('/')) return ['text/html'];
  if (artifact.path.endsWith('.jsonld')) return ['application/ld+json'];
  if (artifact.path.endsWith('.schema.json')) return ['application/json', 'application/schema+json'];
  if (artifact.path.endsWith('.json')) return ['application/json'];
  if (artifact.path.endsWith('.html')) return ['text/html'];
  if (artifact.path.endsWith('atom.xml')) return ['application/atom+xml', 'application/xml', 'text/xml'];
  if (artifact.path.endsWith('feed.xml')) return ['application/rss+xml', 'application/xml', 'text/xml'];
  if (artifact.path.endsWith('.xml')) return ['application/xml', 'text/xml'];
  if (artifact.path.endsWith('.md')) return ['text/plain', 'text/markdown'];
  if (artifact.path.endsWith('.txt')) return ['text/plain'];
  throw new Error(`No MIME policy for ${artifact.path}`);
}
export async function canonicalEndpointInventory(root, version) {
  if (!/^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?$/.test(version || '')) throw new Error('version must be semantic');
  const release = await releaseArtifactInventory(root, version);
  const supplemental = await canonicalSupplementalArtifacts(root, version);
  const byUrl = new Map();
  for (const item of [...release.filter(item => item.url.startsWith(`${SITE}/`)), ...supplemental]) {
    if (byUrl.has(item.url) && byUrl.get(item.url).path !== item.path) throw new Error(`Conflicting route source: ${item.url}`);
    byUrl.set(item.url, { path: item.path, url: item.url, contentTypes: endpointContentTypes(item) });
  }
  for (const url of await publicProbeInventory(root, version)) if (!byUrl.has(url)) throw new Error(`Promised probe route lacks a source mapping: ${url}`);
  return [...byUrl.values()].sort((a, b) => a.url.localeCompare(b.url));
}
export function endpointInventoryErrors(actual, expected) {
  if (!Array.isArray(actual) || !actual.length) return [issue('ENDPOINT_INVENTORY', 'Nonempty complete route inventory required')];
  const errors = [], seen = new Set();
  const byUrl = new Map(expected.map(item => [item.url, item]));
  for (const item of actual) {
    if (!item || seen.has(item.url) || !isDeepStrictEqual(item, byUrl.get(item.url))) errors.push(issue('ENDPOINT_INVENTORY', `Unexpected, duplicate or altered route mapping: ${item?.url}`));
    seen.add(item?.url);
  }
  for (const item of expected) if (!seen.has(item.url)) errors.push(issue('ENDPOINT_INVENTORY', `Missing route: ${item.url}`));
  return errors;
}
function contentErrors(route, body, expectedBody, inventory, releaseManifest) {
  const failures = [], value = body.toString('utf8'), expected = expectedBody.toString('utf8');
  const fail = detail => failures.push(issue('ENDPOINT_CONTENT', `${route.url}: ${detail}`));
  if (/\.json(?:ld)?$/.test(route.path)) {
    let actual, reference;
    try { actual = JSON.parse(value); reference = JSON.parse(expected); } catch { fail('Malformed JSON'); return failures; }
    if (!actual || typeof actual !== 'object') fail('Expected JSON document');
    if (route.path === `docs/releases/v${releaseManifest.version}/manifest.json` && !isDeepStrictEqual(actual, releaseManifest)) fail('Release manifest differs from the reviewed input manifest');
    if (!isDeepStrictEqual(actual, reference)) fail('JSON differs from expected source content');
    if (route.path === 'schema/context.jsonld' && actual?.['@context']?.of !== 'https://w3id.org/of/v1/') fail('Canonical context mapping is missing');
    if (route.path.startsWith('schema/') && route.path.endsWith('.schema.json') && actual?.$id !== route.url) fail('Schema identity differs from canonical route');
    if (route.path === 'docs/v1/vocabulary/terms.json' && (!Array.isArray(actual?.terms) || !actual.terms.length || actual.terms.some(term => term.target !== `${SITE}/v1/vocabulary/#${term.term}`))) fail('Vocabulary targets are missing or invalid');
  } else if (route.contentTypes.includes('text/html')) {
    const title = /<title>([^<]+)<\/title>/i.exec(expected)?.[1];
    if (!title || !/<!doctype html>/i.test(value) || !value.includes(`<title>${title}</title>`)) fail('Expected HTML title/document is missing');
    const canonical = /rel="canonical" href="([^"]+)"/.exec(expected)?.[1];
    if (!canonical || !value.includes(`rel="canonical" href="${canonical}"`)) fail('Expected canonical page identity is missing');
    if (route.url === `${SITE}/v1/schema/`) {
      for (const schema of inventory.filter(item => item.path.startsWith('schema/') && item.path.endsWith('.schema.json'))) {
        if (!value.includes(`href="${path.basename(schema.path)}"`)) fail(`Schema index omits ${schema.url}`);
      }
    }
    if (route.url === `${SITE}/v1/`) {
      for (const link of ['/v1/context.jsonld', '/v1/schema/common.schema.json', '/v1/vocabulary/']) if (!value.includes(`href="${link}"`)) fail(`Namespace page omits ${link}`);
    }
  } else if (!body.length || value !== expected) {
    fail('Empty or unexpected document content');
  }
  return failures;
}

/** Complete canonical route checks. No release publication or browser claim. */
export async function verifyCanonicalEndpoints({ root, version, inventory, identity = null, fetchImpl = fetch,
  limits = {}, allowedRedirects = [] }) {
  const bounded = { ...DEFAULT_LIMITS, ...limits };
  const evidence = { verifier: 'of-canonical-endpoints', version, source: { mode: identity ? 'immutable-tag-revision' : 'local-checkout', status: identity ? 'unverified' : 'local-only' },
    deployment_provenance: 'unverified', browser: 'not-run', upstream_w3id: 'not-run', endpoints: [], errors: [], repository_artifacts: [] };
  const finish = () => ({ ok: !evidence.errors.length && evidence.endpoints.length > 0 && evidence.endpoints.every(item => item.ok), evidence });
  const expected = await canonicalEndpointInventory(root, version);
  inventory ??= expected;
  evidence.errors.push(...endpointInventoryErrors(inventory, expected));
  if (![bounded.timeoutMs, bounded.maxBytes].every(value => Number.isSafeInteger(value) && value > 0) || !Number.isSafeInteger(bounded.maxRedirects) || bounded.maxRedirects < 0) evidence.errors.push(issue('ENDPOINT_LIMITS', 'Positive timeout/byte bounds and nonnegative redirect bound required'));
  for (const rule of allowedRedirects) {
    try { if (new URL(rule.from).origin !== SITE || new URL(rule.to).origin !== SITE) throw new Error(); }
    catch { evidence.errors.push(issue('ENDPOINT_REDIRECT_POLICY', 'Canonical redirects must stay on the canonical origin')); }
  }
  const release = await releaseArtifactInventory(root, version);
  const manifest = await json(path.join(root, `docs/releases/v${version}/manifest.json`));
  evidence.errors.push(...exactInventoryErrors(manifest, release));
  evidence.repository_artifacts = release.filter(item => !item.url.startsWith(`${SITE}/`)).map(item => ({ ...item, scope: 'not-a-canonical-route; use existing hosted-artifact verifier for repository release bytes' }));
  if (identity) evidence.errors.push(...identityErrors(manifest, identity), ...(identity.expectedRoot !== REPOSITORY ? [issue('IDENTITY_ROOT_MISMATCH', 'Expected canonical repository')] : []));
  if (evidence.errors.length) return finish();
  if (identity) {
    const tag = await resolveSourceTag({ identity, fetchImpl, limits: bounded });
    evidence.source = { ...evidence.source, ...tag, status: tag.ok ? 'pass' : 'fail' };
    if (!tag.ok) { evidence.errors.push(...tag.errors); return finish(); }
  }
  const manifestByPath = new Map(manifest.artifacts.map(item => [item.path, item]));
  for (const route of inventory) {
    const endpoint = { ...route, ok: false, reachability: 'unverified', mime: 'unverified', content: 'unverified', bytes: 'unverified', errors: [] };
    evidence.endpoints.push(endpoint);
    let expectedBody;
    const artifact = { path: route.path, ...(manifestByPath.has(route.path) ? { sha256: manifestByPath.get(route.path).sha256 } : {}) };
    if (identity) {
      const source = await verifyOne({ kind: 'source', artifact, url: sourceUrl(identity, route.path), fetchImpl, limits: bounded,
        allowedRedirects: [], captureBody: true, expectedContentTypes: ['text/plain', ...route.contentTypes] });
      const { body, ...sourceEvidence } = source;
      endpoint.source = sourceEvidence;
      if (!source.ok) { endpoint.errors.push(...source.errors); continue; }
      expectedBody = body || Buffer.alloc(0);
    } else {
      try { expectedBody = await readFile(path.join(root, route.path)); }
      catch (error) { endpoint.errors.push(issue('ENDPOINT_SOURCE', error.message)); continue; }
      endpoint.source = { path: route.path, sha256: sha(expectedBody), origin: 'local-checkout' };
      if (artifact.sha256 && artifact.sha256 !== sha(expectedBody)) { endpoint.errors.push(issue('ENDPOINT_SOURCE_DIGEST', `Local pinned source differs from release manifest: ${route.path}`)); continue; }
    }
    endpoint.errors.push(...contentErrors(route, expectedBody, expectedBody, inventory, manifest));
    if (endpoint.errors.length) continue;
    const checked = await verifyOne({ kind: 'canonical', artifact: { ...artifact, sha256: sha(expectedBody) }, url: route.url, fetchImpl,
      limits: bounded, allowedRedirects, captureBody: true, expectedContentTypes: route.contentTypes });
    const { body, ...responseEvidence } = checked;
    endpoint.response = responseEvidence;
    if (checked.status !== undefined) endpoint.reachability = checked.status === 200 ? 'pass' : 'fail';
    else if (!checked.ok) endpoint.reachability = 'fail';
    if (checked.content_type !== undefined) endpoint.mime = route.contentTypes.includes(checked.content_type) ? 'pass' : 'fail';
    if (checked.sha256) endpoint.bytes = checked.sha256 === sha(expectedBody) ? 'pass' : 'fail';
    if (body !== undefined) {
      const errors = contentErrors(route, body, expectedBody, inventory, manifest);
      endpoint.content = errors.length ? 'fail' : 'pass'; endpoint.errors.push(...errors);
    }
    endpoint.errors.push(...checked.errors || []);
    endpoint.ok = checked.ok && !endpoint.errors.length;
  }
  return finish();
}
