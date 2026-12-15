// Parse static module requests without linking or evaluating the validators.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SourceTextModule } from 'node:vm';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const inventory = JSON.parse(readFileSync(new URL('dispatch.json', import.meta.url), 'utf8'));
const reviewed = new Set(Object.keys(inventory.sha256).filter(name => name.endsWith('.mjs')));
const reached = new Set();
for (const [id, action] of Object.entries(inventory.actions)) {
  if (!action.static_modules) continue;
  const modules = new Set();
  const dependencies = new Set();
  function visit(name) {
    if (modules.has(name)) return;
    assert(reviewed.has(name), 'Unreviewed module ' + name);
    modules.add(name);
    reached.add(name);
    const file = resolve(root, name);
    const source = new SourceTextModule(readFileSync(file, 'utf8'));
    const requests = source.moduleRequests?.map(item => item.specifier) ?? source.dependencySpecifiers;
    for (const specifier of requests) {
      if (specifier.startsWith('.')) visit(relative(root, resolve(dirname(file), specifier)).replaceAll('\\', '/'));
      else if (!specifier.startsWith('node:')) dependencies.add(specifier);
    }
  }
  visit(action.npm_script.split(' ')[1]);
  assert.deepEqual([...modules].sort(), action.static_modules, id);
  assert.deepEqual([...dependencies].sort(), action.dependency_imports, id);
  console.log(id, modules.size, 'first-party modules,', dependencies.size, 'dependency imports');
}
assert.deepEqual(reached, reviewed);
