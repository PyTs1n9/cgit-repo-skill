// Publish complete stdin at a new directory entry, never open tree.md for writing.
import { linkSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';

const root = process.argv[2];
if (!root || !isAbsolute(root) || process.argv.length !== 3) throw new Error('Expected the verified absolute worktree root');
const dir = join(root, 'cgit');
try { mkdirSync(dir); } catch (err) { if (err.code !== 'EEXIST') throw err; }
if (!lstatSync(dir).isDirectory()) throw new Error('Expected a real cgit/ directory, not a link or file');
const dest = join(dir, 'tree.md');
function publish() {
  if (lstatSync(dest, {throwIfNoEntry: false})) return false; // Includes dangling links.
  const report = readFileSync(0, 'utf8');
  if (!report.trim()) throw new Error('Refusing to create an empty tree.md');
  const tmp = mkdtempSync(join(dir, '.cgit-tree-'));
  try {
    const src = join(tmp, 'report');
    writeFileSync(src, report, {flag: 'wx'});
    // Unlike rename, a hard link cannot replace a concurrently created entry.
    try { linkSync(src, dest); } catch (err) {
      if (err.code === 'EEXIST') return false;
      throw err; // No unsafe fallback on filesystems without hard links.
    }
    return true;
  } finally { rmSync(tmp, {recursive: true, force: true}); }
}
console.log(publish() ? 'created: cgit/tree.md' : 'preserved: cgit/tree.md already exists');
