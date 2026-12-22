import path from 'node:path';
import { lstat } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import { OBLIGATION_TYPES, recordFileStem } from './adopter-kit.mjs';

// Closed choices keep paths out of user-defined templates. Resolve expected
// filenames against the inventory already read by the conformance runner.
export async function checkLayout(config, baseDir) {
  const layout = config.layout;
  if (!layout || typeof layout !== 'object' || Array.isArray(layout) ||
      !['stem', 'kind-stem'].includes(layout.individual) ||
      Object.keys(layout).some(key => !['individual', 'tombstones', 'categoryIndex'].includes(key))) {
    throw new Error('invalid export layout');
  }
  if (layout.tombstones !== undefined &&
      (layout.tombstones !== 'former-type' || !config.kinds.includes('tombstones') || !config.companions.dirs)) {
    throw new Error('invalid Tombstone layout');
  }
  if (layout.categoryIndex !== undefined &&
      (layout.categoryIndex !== 'skos:ConceptScheme' || config.companions.dirs?.obligationCategories !== 'obligation-category')) {
    throw new Error('invalid category index declaration');
  }
  for (const dir of [config.apiDir, config.companions.root].filter(Boolean)) {
    if (dir === '.') continue;
    let current = baseDir;
    for (const segment of dir.split('/')) {
      if (!/^[a-zA-Z0-9_.-]+$/.test(segment) || segment === '.' || segment === '..') throw new Error('unsafe mapped root');
      current = path.join(current, segment);
      if ((await lstat(current)).isSymbolicLink()) throw new Error('symlink in mapped root');
    }
  }
}

export function separateCategoryIndex(entries, aggregate, origin, dir) {
  const index = entries.find(e => e.file === path.join(dir, 'index.json'));
  const scheme = index?.record;
  const ids = aggregate.filter(e => e.kind === 'obligationCategories').map(e => e.record['@id']);
  if (scheme?.['@type'] !== 'skos:ConceptScheme' ||
      scheme['@id'] !== new URL('/obligation-category/index.json', origin).href ||
      !Array.isArray(scheme.categories) || !isDeepStrictEqual([...scheme.categories].sort(), ids.sort())) {
    throw new Error('category scheme index differs from emitted categories');
  }
  return entries.filter(e => e !== index);
}

export function mappedParity({ config, aggregate, flat, companion, resolve, kinds, adopter }) {
  const failures = [];
  const flatByFile = new Map(flat.map(entry => [entry.file, entry.record]));
  const companionByFile = new Map(companion.map(entry => [entry.file, entry.record]));
  function compare(files, file, record, surface) {
    if (!files.has(file)) failures.push('missing or colliding ' + surface + ' path for ' + record['@id']);
    else if (!isDeepStrictEqual(files.get(file), record)) failures.push(surface + ' record differs from aggregate ' + record['@id']);
    files.delete(file);
  }
  for (const { kind, record } of aggregate) {
    const name = recordFileStem(record) + '.json';
    const flatName = config.layout.individual === 'kind-stem' ? kind + '-' + name : name;
    compare(flatByFile, path.join(resolve(config.apiDir), 'records', flatName), record, 'flat');
    if (!config.companions.dirs) continue;
    let target = kind;
    if (kind === 'tombstones' && config.layout.tombstones === 'former-type') {
      // Directory families group subtypes. Keep former_type exact for continuity.
      target = OBLIGATION_TYPES.has(record.former_type) ? 'obligations'
        : Object.keys(kinds).find(key => 'of:' + kinds[key] === record.former_type);
      if (!target || target === 'tombstones' || !Object.hasOwn(config.companions.dirs, target)) {
        failures.push('unmapped Tombstone former type for ' + record['@id']);
        continue;
      }
    }
    const dir = config.companions.dirs[target];
    if (record['@id'] !== new URL('/' + dir + '/' + name, adopter).href) {
      failures.push('companion path differs from published ID ' + record['@id']);
    }
    compare(companionByFile, path.join(resolve(config.companions.root), dir, name), record, 'companion');
  }
  if (flatByFile.size || companionByFile.size) failures.push('unexpected mapped record files');
  return failures;
}
