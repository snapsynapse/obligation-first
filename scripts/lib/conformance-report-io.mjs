import { open, lstat, readdir, mkdir, writeFile, readFile, realpath, unlink } from 'node:fs/promises';
import { constants } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { sha256 } from './consumer-report.mjs';
export { sha256 };
export const IO_LIMITS = Object.freeze({ file: 8 * 1024 * 1024, total: 128 * 1024 * 1024, files: 15000 });
export function relative(value) {
  if (typeof value !== 'string' || !value || path.isAbsolute(value) || value.includes('\\') || value.split('/').some(part => !part || part === '.' || part === '..')) throw new Error('UNSAFE_INPUT_PATH');
  return value;
}
export async function readBounded(file, limits = IO_LIMITS) {
  const handle = await open(file, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const before = await handle.stat();
    if (!before.isFile() || before.nlink !== 1 || before.size > limits.file) throw new Error('INPUT_FILE_LIMIT');
    const buffer = Buffer.alloc(before.size + 1); let offset = 0;
    while (offset < buffer.length) { const { bytesRead } = await handle.read(buffer, offset, buffer.length - offset, offset); if (!bytesRead) break; offset += bytesRead; }
    const after = await handle.stat();
    if (offset !== before.size || before.size !== after.size || before.mtimeMs !== after.mtimeMs) throw new Error('INPUT_CHANGED');
    return buffer.subarray(0, offset);
  } finally { await handle.close(); }
}
export async function filesUnder(root, rel = '', depth = 0) {
  if (depth > 32) throw new Error('INPUT_DEPTH');
  const file = path.join(root, rel), stat = await lstat(file);
  if (stat.isSymbolicLink()) throw new Error('INPUT_SYMLINK');
  if (stat.isFile()) return [relative(rel)];
  if (!stat.isDirectory()) throw new Error('INPUT_NOT_REGULAR');
  const files = [];
  for (const name of (await readdir(file)).sort()) {
    if (name === '.bin') continue;
    files.push(...await filesUnder(root, rel ? `${rel}/${name}` : name, depth + 1));
  }
  return files;
}
export async function safePath(root, rel) {
  relative(rel); let current = root;
  for (const part of rel.split('/')) { current = path.join(current, part); if ((await lstat(current)).isSymbolicLink()) throw new Error('INPUT_SYMLINK'); }
  return current;
}
export class Snapshots {
  constructor(output) { this.output = output; this.inputs = []; this.bindings = []; this.total = 0; this.totalFiles = 0; this.keys = new Map(); }
  async add(owner, root, rel, kind, destination, { publicPath = false } = {}) {
    const key = `${owner}/${rel}`;
    if (this.keys.has(key)) return this.keys.get(key);
    const file = await safePath(root, rel), bytes = await readBounded(file);
    if (++this.totalFiles > IO_LIMITS.files) throw new Error('INPUT_FILE_COUNT');
    this.total += bytes.length;
    if (this.total > IO_LIMITS.total || this.inputs.length >= IO_LIMITS.files) throw new Error('INPUT_TOTAL_LIMIT');
    const id = `input-${this.inputs.length.toString().padStart(5, '0')}`;
    const item = { id, owner, kind, path: publicPath ? rel : `files/${sha256(rel)}`, snapshot_path: `private-inputs/files/${id}`, bytes: bytes.length, sha256: sha256(bytes) };
    const retained = path.join(this.output, item.snapshot_path);
    await mkdir(path.dirname(retained), { recursive: true, mode: 0o700 }); await writeFile(retained, bytes, { mode: 0o600, flag: 'wx' });
    if (destination) { await mkdir(path.dirname(destination), { recursive: true, mode: 0o700 }); await writeFile(destination, bytes, { mode: 0o600, flag: 'wx' }); }
    this.inputs.push(item); this.bindings.push({ file, item, destination, retained }); this.keys.set(key, item);
    return item;
  }
  async verify() {
    for (const { file, item, destination, retained } of this.bindings) for (const name of [file, destination, retained].filter(Boolean)) {
      let bytes; try { bytes = await readBounded(name); } catch (error) { if (error.code === 'ENOENT') throw new Error('INPUT_REMOVED'); throw error; }
      if (sha256(bytes) !== item.sha256) throw new Error('INPUT_CHANGED');
    }
  }
}
export const inventoryHash = inputs => sha256(JSON.stringify(inputs.map(({ owner, path, bytes, sha256 }) => ({ owner, path, bytes, sha256 })).sort((a, b) => `${a.owner}/${a.path}`.localeCompare(`${b.owner}/${b.path}`))));
export function gitIdentity(root, digest, relevantPaths = []) {
  const git = args => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  try {
    const tracked = new Set(git(['ls-files', '-z']).split('\0'));
    return { kind: 'git', revision: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']), dirty: Boolean(git(['status', '--porcelain=v1', '--untracked-files=all'])) || relevantPaths.some(file => !tracked.has(file)), content_inventory_sha256: digest, archive_sha256: null };
  } catch { return { kind: 'archive', revision: null, tree: null, dirty: null, content_inventory_sha256: digest, archive_sha256: digest }; }
}
export async function reserveOutput(destination, roots) {
  const parent = await realpath(path.dirname(path.resolve(destination))), output = path.join(parent, path.basename(destination));
  for (const root of roots) { const canonical = await realpath(root); if (output === canonical || output.startsWith(canonical + path.sep)) throw new Error('OUTPUT_INPUT_ALIAS'); }
  await mkdir(output, { mode: 0o700 });
  const handle = await open(path.join(output, 'report.json'), constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o600);
  const initial = await handle.stat(), directory = await lstat(output);
  const sameDirectory = async () => { const current = await lstat(output); return current.isDirectory() && current.ino === directory.ino && current.dev === directory.dev; };
  return { output, handle, async persist(report) {
    if (!await sameDirectory()) throw new Error('OUTPUT_CHANGED');
    const stat = await lstat(path.join(output, 'report.json')), opened = await handle.stat();
    if (!stat.isFile() || stat.nlink !== 1 || stat.ino !== initial.ino || opened.nlink !== 1) throw new Error('OUTPUT_CHANGED');
    const bytes = Buffer.from(JSON.stringify(report, null, 2) + '\n'); if (bytes.length > 8 * 1024 * 1024) throw new Error('REPORT_SIZE_LIMIT');
    await handle.truncate(0); let offset = 0;
    while (offset < bytes.length) { const result = await handle.write(bytes, offset, bytes.length - offset, offset); if (!result.bytesWritten) throw new Error('REPORT_WRITE'); offset += result.bytesWritten; }
    await handle.sync();
  }, async discardSummary() {
    if (await sameDirectory()) await unlink(path.join(output, 'summary.txt')).catch(() => {});
  }, async invalidate() {
    try { await handle.truncate(0); await handle.sync(); } catch {}
    try { if (await sameDirectory()) for (const name of ['report.json','summary.txt']) await unlink(path.join(output, name)).catch(() => {}); } catch {}
  } };
}
