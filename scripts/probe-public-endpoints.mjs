#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { canonicalEndpointInventory, verifyCanonicalEndpoints } from './lib/endpoint-verifier.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export async function main(args = process.argv.slice(2)) {
  try {
    const options = {}, allowedRedirects = [];
    for (let i = 0; i < args.length; i++) {
      if (['--list', '--json'].includes(args[i])) { options[args[i].slice(2)] = true; continue; }
      const key = { '--version': 'version', '--source-revision': 'sourceRevision', '--source-tag': 'sourceTag', '--allow-redirect': 'redirect' }[args[i]];
      if (!key || !args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`Unknown or incomplete argument: ${args[i]}`);
      const value = args[++i];
      if (key === 'redirect') {
        const [from, to, extra] = value.split('='); if (!from || !to || extra) throw new Error('Redirect must be exact FROM=TO');
        allowedRedirects.push({ from, to });
      } else { if (options[key]) throw new Error(`Duplicate ${key}`); options[key] = value; }
    }
    const version = options.version || JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8')).version;
    if (Boolean(options.sourceRevision) !== Boolean(options.sourceTag)) throw new Error('Immutable mode requires both --source-revision and --source-tag');
    if (options.list) { console.log((await canonicalEndpointInventory(root, version)).map(item => item.url).join('\n')); return 0; }
    const identity = options.sourceRevision ? { name: 'obligation-first', version, expectedRoot: 'https://github.com/snapsynapse/obligation-first', sourceRevision: options.sourceRevision, sourceTag: options.sourceTag } : null;
    const result = await verifyCanonicalEndpoints({ root, version, identity, allowedRedirects });
    if (options.json) console.log(JSON.stringify(result.evidence, null, 2));
    else {
      console.log(`Expected bytes: ${result.evidence.source.mode}; source identity: ${result.evidence.source.status}. Deployment provenance unverified; browser and upstream w3id not tested.`);
      for (const error of result.evidence.errors) console.error(`FAIL ${error.code}: ${error.detail}`);
      for (const endpoint of result.evidence.endpoints) console.log(`${endpoint.ok ? 'OK' : 'FAIL'} ${endpoint.url}: reachability=${endpoint.reachability} MIME=${endpoint.mime} content=${endpoint.content} bytes=${endpoint.bytes}${endpoint.errors.length ? ` [${endpoint.errors.map(error => error.code).join(', ')}]` : ''}`);
    }
    return result.ok ? 0 : 1;
  } catch (error) { console.error(`probe-public-endpoints: ${error.message}`); return 2; }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = await main();
