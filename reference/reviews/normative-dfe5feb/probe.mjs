// Development review only. No writes to the owner checkouts.
import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateConformance } from '../../../scripts/lib/conformance.mjs';

const read = async file => JSON.parse(await readFile(file, 'utf8'));
const list = value => value == null ? [] : [value].flat();
const owners = [
  ['every-ai-law', 'docs', 753], ['publedge', 'docs', 130], ['ai-incident-law', '.', 357]
];
for (const [name, publication, count] of owners) {
  const root = fileURLToPath(new URL('../../../../' + name + '/', import.meta.url));
  const site = join(root, publication);
  const profile = await read(join(site, '.well-known/obligation-first-naming-profile.jsonld'));
  const expected = new URL('/.well-known/obligation-first-naming-profile.jsonld', profile.adopter).href;
  const agents = await read(join(site, 'agents.json'));
  const llms = await readFile(join(site, 'llms.txt'), 'utf8');
  // Check the observed owner layouts without requiring a common agents.json structure.
  const endpoints = ['capabilities', 'discovery'].filter(key => Object.hasOwn(agents[key] ?? {}, 'naming_profile'));
  const links = llms.match(/https:\/\/[^\s)<>]+/g) ?? [];
  console.log(name, 'static discovery', {
    expected,
    agents: endpoints.map(key => [key, agents[key].naming_profile === expected ? 'exact' : 'different']),
    llms: links.includes(expected) ? 'exact' : 'missing or different'
  });
  const dir = join(site, 'api/v1/of/records');
  const records = new Map();
  const active = new Set();
  let retired = 0;
  for (const file of (await readdir(dir)).sort()) {
    const row = await read(join(dir, file));
    const id = row['@id'];
    assert(!records.has(id), id);
    records.set(id, row);
    const type = list(row['@type']).find(t => t.startsWith('of:')).slice(3);
    const entity = ['Requirement', 'Restriction', 'Permission', 'Reparation'].includes(type) ? 'Obligation' : type;
    if (entity === 'Tombstone') retired++;
    else active.add(entity);
    const rule = profile.entities[entity];
    assert(id.startsWith(rule['void:uriSpace']) && new RegExp(rule['void:uriRegexPattern']).test(id), id);
    // The three profiles use literal paths and a single slug. No general template parser.
    const original = entity === 'Tombstone' ? row.former_type.slice(3) : entity;
    const template = profile.entities[original].uriTemplate;
    const slug = new URL(id).pathname.split('/').at(-1).replace(/\.json$/, '');
    assert.equal(template.replace('{slug}', slug), id);
    assert.deepEqual(await read(join(site, new URL(id).pathname)), row);
  }
  assert.equal(records.size, count);
  const edges = {};
  for (const field of ['violationOf', 'wouldSupersede', 'supersedes', 'defeats', 'rebuts', 'undercuts', 'executableEncoding']) {
    edges[field] = [...records.values()].reduce((n, row) => n + list(row[field]).length, 0);
  }
  for (const [forward, back] of Object.entries({
    hasTerm: 'parent_instrument', creates: 'created_by', recognizes: 'recognized_by', imposes: 'imposed_by'
  })) {
    edges[forward] = 0;
    for (const [id, row] of records) for (const target of list(row[forward])) {
      assert(list(records.get(target)?.[back]).includes(id), id + ' ' + forward + ' ' + target);
      edges[forward]++;
    }
  }
  // Count current types, including retired identifiers under Tombstone only.
  const emitted = new Set(active);
  if (retired) emitted.add('Tombstone');
  const unused = Object.keys(profile.entities).filter(type => !emitted.has(type));
  console.log(name, 'emitted', [...emitted].sort(), 'unused', unused);
  const missing = Object.keys(profile.entities).filter(k => !profile.entities[k].uriTemplate);
  const crosswalks = { listed: [], empty: [], omitted: [] };
  for (const [entity, rule] of Object.entries(profile.entities)) {
    if (!Object.hasOwn(rule, 'crosswalks')) crosswalks.omitted.push(entity);
    else {
      assert(Array.isArray(rule.crosswalks));
      crosswalks[rule.crosswalks.length ? 'listed' : 'empty'].push(entity);
    }
  }
  console.log(name, { activeTypes: active.size, activeIDs: count - retired, retired, missing, edges, crosswalks });
  if (name !== 'publedge') continue;
  const config = await read(join(root, '.of-conformance.json'));
  const baseDir = await mkdtemp(join(tmpdir(), 'of-normative-'));
  try {
    for (const path of [config.apiDir, config.baseline, config.profile, config.profileManifest,
      ...Object.values(config.companions.dirs).map(d => join(config.companions.root, d))]) {
      const dst = join(baseDir, path);
      await mkdir(dirname(dst), { recursive: true });
      await cp(join(root, path), dst, { recursive: true });
    }
    const source = await readFile(join(root, config.profileManifest), 'utf8');
    // Change the same two logical records across all three surfaces in the disposable copy.
    const api = join(baseDir, config.apiDir);
    const first = { kind: 'catala', uri: 'https://example.org/a', version: '1' };
    const second = { kind: 'catala', uri: 'https://example.org/b', version: '2' };
    for (const [variant, value] of Object.entries({
      single: first, distinct: [first, { ...second, kind: 'blawx' }],
      repeated: [first, second], other: [first, second].map(ref => ({ ...ref, kind: 'other' })),
      empty: []
    })) {
      for (const kind of ['terms', 'obligations']) {
        const file = join(api, kind + '.json');
        const aggregate = await read(file);
        const record = aggregate[kind][0];
        record.executableEncoding = value;
        await writeFile(file, JSON.stringify(aggregate));
        await writeFile(join(api, 'records', record['pub:id'] + '.json'), JSON.stringify(record));
        await writeFile(join(baseDir, config.companions.root, new URL(record['@id']).pathname), JSON.stringify(record));
      }
      const result = await validateConformance(config, { baseDir, evaluationAsOf: '2026-12-21' });
      assert.equal(result.recordCount, count);
      console.log('encoding', variant, result.checks.map(c => c.name + '=' + c.status).join(' '), result.failures.length);
    }
    // Restore source records before varying only the profile.
    for (const path of [config.apiDir, ...['terms', 'obligations'].map(k =>
      join(config.companions.root, config.companions.dirs[k]))]) {
      await cp(join(root, path), join(baseDir, path), { recursive: true });
    }
    for (const variant of ['control', 'missing', 'wrong-prefix', 'omitted-list', 'empty-list', 'null-list',
      'duplicate-entry', 'missing-entity', 'unused-entity']) {
      const copy = structuredClone(profile);
      const rule = copy.entities.Authority;
      if (variant === 'missing') delete rule.uriTemplate;
      if (variant === 'wrong-prefix') rule.uriTemplate = copy.entities.Instrument.uriTemplate;
      if (variant === 'omitted-list') delete rule.crosswalks;
      if (variant === 'empty-list') rule.crosswalks = [];
      if (variant === 'null-list') rule.crosswalks = null;
      if (variant === 'duplicate-entry') rule.crosswalks = ['sameAs', 'sameAs'];
      if (variant === 'missing-entity') delete copy.entities.Authority;
      if (variant === 'unused-entity') {
        copy.entities.Proceeding = {
          'void:uriSpace': rule['void:uriSpace'].replace('/authority/', '/proceeding/'),
          'void:uriRegexPattern': rule['void:uriRegexPattern'].replace('/authority/', '/proceeding/'),
          uriTemplate: rule.uriTemplate.replace('/authority/', '/proceeding/'),
          crosswalks: []
        };
      }
      const bytes = JSON.stringify(copy, null, 2) + '\n';
      const digest = createHash('sha256').update(bytes).digest('hex');
      await writeFile(join(baseDir, config.profile), bytes);
      await writeFile(join(baseDir, config.profileManifest), source
        .replace(/^profile-bytes: .+$/m, 'profile-bytes: ' + Buffer.byteLength(bytes))
        .replace(/^profile-sha256: .+$/m, 'profile-sha256: ' + digest));
      const result = await validateConformance(config, { baseDir, evaluationAsOf: '2026-12-21' });
      assert.equal(result.recordCount, count);
      console.log(variant, result.checks.map(c => c.name + '=' + c.status).join(' '), result.failures.length, result.failures.slice(0, 2));
    }
  } finally { await rm(baseDir, { recursive: true, force: true }); }
}
