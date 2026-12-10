// Publish complete stdin at a new directory entry, never open tree.md for writing.
import { linkSync, lstatSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';

const root = process.argv[2];
if (!root || !isAbsolute(root) || process.argv.length !== 3) throw new Error('Expected the verified absolute worktree root');
const dest = join(root, 'tree.md');
function publish() {
  if (lstatSync(dest, {throwIfNoEntry: false})) return false; // Includes dangling links.
  const report = readFileSync(0, 'utf8');
  if (!report.trim()) throw new Error('Refusing to create an empty tree.md');
  const tmp = mkdtempSync(join(root, '.cgit-tree-'));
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
console.log(publish() ? 'created: tree.md' : 'preserved: tree.md already exists');
