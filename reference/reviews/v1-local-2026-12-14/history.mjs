// Check the historical packages as distributed with v0.6.8, including
// their file inventory. A future release may add a new sibling directory.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const baseline = '10810e70540d6beceb78aba16b2c93ef64d7a45f';
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
const packages = git('ls-tree', '--name-only', baseline + ':docs/releases').split('\n');
const expected = new Map(git('ls-tree', '-r', baseline, 'docs/releases').split('\n').map(line => {
  const [meta, name] = line.split('\t');
  return [name, meta.split(' ')[2]];
}));
const actual = new Map();
function inspect(name) {
  const file = path.join(root, name);
  const stat = lstatSync(file);
  if (stat.isDirectory()) {
    for (const child of readdirSync(file)) inspect(name + '/' + child);
    return;
  }
  assert(stat.isFile(), name);
  const bytes = readFileSync(file);
  actual.set(name, createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex'));
}
for (const version of packages) inspect('docs/releases/' + version);
const changed = inventory => [...new Set([...expected.keys(), ...inventory.keys()])]
  .filter(key => inventory.get(key) !== expected.get(key));
assert.deepEqual(changed(actual), []);
const first = [...expected.keys()][0];
const removed = new Map(actual);
removed.delete(first);
assert.deepEqual(changed(removed), [first]);
assert.deepEqual(changed(new Map(actual).set(first, 'different')), [first]);
assert.deepEqual(changed(new Map(actual).set(first + '.extra', 'new')), [first + '.extra']);
console.log(JSON.stringify({ baseline, packages: packages.length, files: actual.size, changed: changed(actual),
  controls: ['missing', 'changed', 'additional'], tagDifferences: packages.map(version => {
    const tag = 'refs/tags/' + version;
    const dir = 'docs/releases/' + version;
    if (!git('tag', '--list', version)) return { version, comparison: 'no local tag' };
    return { version, revision: git('rev-parse', tag + '^{}'),
      differences: git('diff', '--name-status', tag, baseline, '--', dir).split('\n').filter(Boolean) };
  }) }, null, 2));
