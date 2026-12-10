import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { canonicalEndpointInventory, verifyCanonicalEndpoints } from './lib/endpoint-verifier.mjs';
import { publicProbeInventory } from './lib/contract-inventory.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const version = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8')).version;
const inventory = await canonicalEndpointInventory(root, version);
const bodies = new Map(await Promise.all(inventory.map(async item => [item.url, await readFile(path.join(root, item.path))])));
const byPath = new Map(inventory.map(item => [item.path, item]));
const url = name => byPath.get(name).url;
const revision = 'a'.repeat(40);
const identity = { name: 'obligation-first', version, expectedRoot: 'https://github.com/snapsynapse/obligation-first', sourceRevision: revision, sourceTag: `v${version}` };
const tagUrl = `https://api.github.com/repos/snapsynapse/obligation-first/git/ref/tags/v${version}`;
const raw = item => `https://raw.githubusercontent.com/snapsynapse/obligation-first/${revision}/${item.path}`;
const source = new Map(inventory.map(item => [raw(item), bodies.get(item.url)]));
const allCalls = [];
const response = (body, mime, status = 200, extra = {}) => new Response(body, { status, headers: { 'content-type': mime, ...extra } });
function fetcher(overrides = {}, calls = allCalls) {
  return async (input, options) => {
    const key = String(input); calls.push(key);
    assert.equal(options.method, 'GET'); assert.equal(options.redirect, 'manual'); assert(options.signal instanceof AbortSignal);
    if (Object.hasOwn(overrides, key)) return overrides[key](options);
    if (key === tagUrl) return response(JSON.stringify({ object: { type: 'commit', sha: revision } }), 'application/json');
    if (source.has(key)) return response(source.get(key), 'text/plain');
    const route = inventory.find(item => item.url === key);
    assert(route, `Unmocked URL: ${key}`);
    return response(bodies.get(key), route.contentTypes[0]);
  };
}
const codes = output => [...output.evidence.errors, ...output.evidence.endpoints.flatMap(item => item.errors)].map(item => item.code);
let checks = 0;
async function check(name, options = {}, expected) {
  const output = await verifyCanonicalEndpoints({ root, version, fetchImpl: fetcher(), ...options });
  if (expected) { assert.equal(output.ok, false, name); assert(codes(output).includes(expected), `${name}: ${JSON.stringify({ errors: output.evidence.errors, failed: output.evidence.endpoints.filter(item => !item.ok).map(item => ({ url: item.url, errors: item.errors })) })}`); }
  else {
    assert.equal(output.ok, true, `${name}: ${JSON.stringify({ errors: output.evidence.errors, failed: output.evidence.endpoints.filter(item => !item.ok).map(item => ({ url: item.url, errors: item.errors })) })}`);
    assert.equal(output.evidence.endpoints.length, inventory.length);
    assert(output.evidence.endpoints.every(item => ['reachability', 'mime', 'content', 'bytes'].every(key => item[key] === 'pass')));
  }
  assert.equal(output.evidence.deployment_provenance, 'unverified'); assert.equal(output.evidence.browser, 'not-run'); assert.equal(output.evidence.upstream_w3id, 'not-run');
  assert(!JSON.stringify(output.evidence).includes('"type":"Buffer"'), 'response buffers leaked into evidence');
  checks++; return output;
}
const good = await check('all canonical routes use bounded GET and correct MIME/content/bytes');
assert.equal(good.evidence.source.status, 'local-only');
assert.deepEqual([...new Set(allCalls)].sort(), inventory.map(item => item.url).sort());
assert(good.evidence.repository_artifacts.some(item => item.path === 'PROTOCOL.md'));
for (const route of await publicProbeInventory(root, version)) assert(inventory.some(item => item.url === route));
for (const route of ['/v1/', '/v1/schema/', '/v1/vocabulary/', '/v1/vocabulary/terms.json']) {
  assert(inventory.some(item => item.url === `https://obligationfirst.org${route}`));
  await check(`cannot omit ${route}`, { inventory: inventory.filter(item => item.url !== `https://obligationfirst.org${route}`) }, 'ENDPOINT_INVENTORY');
}
await check('empty inventory', { inventory: [] }, 'ENDPOINT_INVENTORY');
await check('duplicate inventory', { inventory: [...inventory, inventory[0]] }, 'ENDPOINT_INVENTORY');
const altered = structuredClone(inventory); altered.find(item => item.path === 'schema/context.jsonld').contentTypes = ['text/html'];
await check('MIME policy cannot be weakened', { inventory: altered }, 'ENDPOINT_INVENTORY');
const wrongPath = structuredClone(inventory); wrongPath[0].path = '../elsewhere';
await check('source mapping cannot change', { inventory: wrongPath }, 'ENDPOINT_INVENTORY');
for (const pathname of ['schema/context.jsonld', 'schema/authority.schema.json', 'docs/v1/index.html', 'docs/v1/schema/index.html', 'docs/v1/vocabulary/index.html', 'docs/v1/vocabulary/terms.json']) {
  const route = byPath.get(pathname);
  await check(`missing route ${pathname}`, { fetchImpl: fetcher({ [route.url]: () => response('missing', 'text/plain', 404) }) }, 'HTTP_STATUS');
  await check(`wrong MIME ${pathname}`, { fetchImpl: fetcher({ [route.url]: () => response(bodies.get(route.url), 'application/octet-stream') }) }, 'CONTENT_TYPE_MISMATCH');
  await check(`200 error body ${pathname}`, { fetchImpl: fetcher({ [route.url]: () => response('<html><title>Not found</title></html>', route.contentTypes[0]) }) }, 'ENDPOINT_CONTENT');
}
const context = url('schema/context.jsonld');
const authority = url('schema/authority.schema.json');
await check('context requires JSON-LD MIME', { fetchImpl: fetcher({ [context]: () => response(bodies.get(context), 'application/json') }) }, 'CONTENT_TYPE_MISMATCH');
await check('schema+json MIME accepted', { fetchImpl: fetcher({ [authority]: () => response(bodies.get(authority), 'application/schema+json; charset=utf-8') }) });
await check('malformed JSON', { fetchImpl: fetcher({ [context]: () => response('{', 'application/ld+json') }) }, 'ENDPOINT_CONTENT');
await check('wrong schema identity', { fetchImpl: fetcher({ [authority]: () => response(JSON.stringify({ $id: 'https://example.org/other', type: 'object' }), 'application/json') }) }, 'ENDPOINT_CONTENT');
const whitespace = await check('same JSON content with altered bytes', { fetchImpl: fetcher({ [authority]: () => response(bodies.get(authority).toString() + '\n', 'application/json') }) }, 'SHA256_MISMATCH');
assert.equal(whitespace.evidence.endpoints.find(item => item.url === authority).content, 'pass');
assert.equal(whitespace.evidence.endpoints.find(item => item.url === authority).bytes, 'fail');
const schemaIndex = url('docs/v1/schema/index.html');
await check('schema index omitted link', { fetchImpl: fetcher({ [schemaIndex]: () => response(bodies.get(schemaIndex).toString().replace('href="authority.schema.json"', 'href="wrong"'), 'text/html') }) }, 'ENDPOINT_CONTENT');
await check('namespace canonical identity missing', { fetchImpl: fetcher({ [url('docs/v1/index.html')]: () => response(bodies.get(url('docs/v1/index.html')).toString().replace('https://obligationfirst.org/v1/"', 'https://example.org/wrong"'), 'text/html') }) }, 'ENDPOINT_CONTENT');
await check('network failure', { fetchImpl: fetcher({ [context]: () => { throw new Error('synthetic network failure'); } }) }, 'NETWORK_ERROR');
await check('request timeout', { limits: { timeoutMs: 5 }, fetchImpl: fetcher({ [context]: options => new Promise((resolve, reject) => {
  const timer = setTimeout(() => resolve(response('late', 'text/plain')), 100);
  options.signal.addEventListener('abort', () => { clearTimeout(timer); reject(new Error('synthetic timeout')); }, { once: true });
}) }) }, 'NETWORK_ERROR');
await check('body interrupted', { fetchImpl: fetcher({ [context]: () => new Response(new ReadableStream({ start(controller) { controller.error(new Error('interrupted')); } }), { headers: { 'content-type': 'application/ld+json' } }) }) }, 'BODY_READ_ERROR');
await check('byte budget', { limits: { maxBytes: 8 } }, 'BODY_TOO_LARGE');
await check('invalid bounds', { limits: { maxBytes: 0 } }, 'ENDPOINT_LIMITS');
const destination = 'https://obligationfirst.org/fixture-context';
await check('unexpected redirect', { fetchImpl: fetcher({ [context]: () => response(null, 'text/plain', 301, { location: destination }) }) }, 'REDIRECT_NOT_ALLOWED');
await check('explicit allowed redirect preserves complete verification', { allowedRedirects: [{ from: context, to: destination }], fetchImpl: fetcher({
  [context]: () => response(null, 'text/plain', 301, { location: destination }), [destination]: () => response(bodies.get(context), 'application/ld+json'),
}) });
await check('missing redirect location', { fetchImpl: fetcher({ [context]: () => response(null, 'text/plain', 301) }) }, 'REDIRECT_LOCATION_MISSING');
await check('redirect loop bound', { limits: { maxRedirects: 1 }, allowedRedirects: [{ from: context, to: context }], fetchImpl: fetcher({ [context]: () => response(null, 'text/plain', 301, { location: context }) }) }, 'REDIRECT_LIMIT');
await check('cross-origin redirects cannot be allowlisted', { allowedRedirects: [{ from: context, to: 'https://example.org/context' }] }, 'ENDPOINT_REDIRECT_POLICY');
await check('silently followed response', { fetchImpl: fetcher({ [context]: () => { const r = response(bodies.get(context), 'application/ld+json'); Object.defineProperty(r, 'redirected', { value: true }); return r; } }) }, 'RESPONSE_URL_MISMATCH');
const immutable = await check('exact tag/revision and canonical bytes', { identity });
assert.equal(immutable.evidence.source.status, 'pass');
assert(immutable.evidence.endpoints.every(item => item.source.expected_url.startsWith('https://raw.githubusercontent.com/snapsynapse/obligation-first/' + revision)));
await check('tag mismatch', { identity, fetchImpl: fetcher({ [tagUrl]: () => response(JSON.stringify({ object: { type: 'commit', sha: 'b'.repeat(40) } }), 'application/json') }) }, 'SOURCE_TAG_REVISION_MISMATCH');
await check('invalid revision rejected', { identity: { ...identity, sourceRevision: 'main' } }, 'IDENTITY_REVISION_INVALID');
await check('immutable pinned source byte mismatch', { identity, fetchImpl: fetcher({ [raw(byPath.get('schema/context.jsonld'))]: () => response('{}', 'text/plain') }) }, 'SHA256_MISMATCH');
await check('immutable manifest must match reviewed input even if canonical matches bad source', { identity, fetchImpl: fetcher({ [raw(byPath.get(`docs/releases/v${version}/manifest.json`))]: () => response('{}', 'text/plain'), [url(`docs/releases/v${version}/manifest.json`)]: () => response('{}', 'application/json') }) }, 'ENDPOINT_CONTENT');
await check('immutable source missing', { identity, fetchImpl: fetcher({ [raw(byPath.get('docs/v1/index.html'))]: () => response('missing', 'text/plain', 404) }) }, 'HTTP_STATUS');
const script = path.join(root, 'scripts/probe-public-endpoints.mjs');
let cli = spawnSync(process.execPath, [script, '--list'], { encoding: 'utf8' });
assert.equal(cli.status, 0, cli.stderr); assert.deepEqual(cli.stdout.trim().split('\n'), inventory.map(item => item.url));
for (const args of [['--version'], ['--version', '../invalid'], ['--source-revision', revision], ['--bogus'], ['--allow-redirect', 'invalid']]) {
  cli = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' }); assert.equal(cli.status, 2, JSON.stringify(args));
}
console.log(`Complete endpoint verification: ${checks} boundary cases passed across ${inventory.length} canonical routes, plus CLI controls (synthetic GETs only).`);
