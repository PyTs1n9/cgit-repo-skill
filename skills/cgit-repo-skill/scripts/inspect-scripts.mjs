// Static evidence only. Do not import the target project or invoke its package manager.
import {lstatSync, readFileSync} from 'node:fs';
import {join} from 'node:path';

export function inspectScripts(root) {
  const file = join(root, 'package.json');
  const stat = lstatSync(file, {throwIfNoEntry: false});
  if (!stat) return {commands: []};
  if (!stat.isFile() || stat.size > 1024 * 1024) return {commands: [], note: 'manifest skipped: not a small regular file'};
  let manifest;
  try { manifest = JSON.parse(readFileSync(file, 'utf8')); }
  catch { return {commands: [], note: 'manifest unreadable or invalid'}; }
  return {commands: ['build','test','lint','typecheck'].filter(k => typeof manifest?.scripts?.[k] === 'string').map(k => ({script: k, source: `package.json#scripts.${k}`, status: 'not run'}))};
}
