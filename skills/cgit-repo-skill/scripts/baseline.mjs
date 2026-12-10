// Trusted local Git plumbing only. Call with the absolute path returned by repo-root.sh.
import {spawnSync} from 'node:child_process';
import {isAbsolute, join} from 'node:path';
import {closeSync, constants, fstatSync, lstatSync, openSync, readSync, writeSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {inspectScripts} from './inspect-scripts.mjs';

const [root, mode] = process.argv.slice(2);
if (!root || !isAbsolute(root) || (mode && mode !== '--publish')) throw new Error('Usage: baseline.mjs VERIFIED_ROOT [--publish]');
const opts = ['--no-optional-locks','-c','core.fsmonitor=false','-c','core.untrackedCache=false'];
function git(args, allowed = []) {
  const r = spawnSync('git', [...opts, ...args], {cwd:root, encoding:'utf8', maxBuffer:64*1024*1024,
    env:{...process.env, GIT_NO_LAZY_FETCH:'1', GIT_TERMINAL_PROMPT:'0'}});
  if (r.error) throw r.error;
  if (allowed.includes(r.status)) return '';
  if (r.status !== 0) throw new Error(`Local git ${args[0]} failed (exit ${r.status})`);
  return r.stdout;
}
const nul = text => text.split('\0').filter(Boolean);
// status can invoke external clean filters even without a diff. Disable configured
// drivers; if present, note that normalized content comparisons may differ.
const filters = nul(git(['config','-z','--name-only','--get-regexp','^filter\\..*\\.(clean|process|required)$'], [1]));
for (const key of filters) opts.push('-c', key + (key.endsWith('.required') ? '=false' : '='));
const branch = git(['symbolic-ref','-q','--short','HEAD'], [1]).trim() || null;
const head = git(['rev-parse','--verify','-q','HEAD'], [1]).trim() || null;
const status = nul(git(['status','--porcelain=v1','-z','--no-renames','--ignore-submodules=all','--untracked-files=all'])).map(row => ({code:row.slice(0,2), path:row.slice(3)}));
const paths = args => nul(git(['ls-files','-z',...args]));
const deleted = new Set(paths(['--deleted']));
const tracked = [...new Set(paths(['--cached']))].filter(p=>!deleted.has(p));
const untracked = paths(['--others','--exclude-standard']);
const files = [...new Set([...tracked,...untracked])].filter(p => !p.startsWith('cgit/')).sort();
const report = {branch,head,defaultBranchHint:git(['symbolic-ref','-q','--short','refs/remotes/origin/HEAD'],[1]).trim() || null,
  status, files, ...(filters.length ? {statusNote:'External filters disabled; normalized content comparisons may differ.'} : {}), ...inspectScripts(root)};
function ignoreReports() {
  const file = join(root,'.gitignore');
  const stat = lstatSync(file,{throwIfNoEntry:false});
  if (!stat && deleted.has('.gitignore')) return 'skipped: locally deleted .gitignore';
  if (stat && (!stat.isFile() || stat.nlink !== 1)) return 'skipped: unsafe .gitignore';
  const ignoreMatch = git(['check-ignore','--no-index','-v','--','cgit/'],[1]);
  if (/^\.gitignore:\d+:\/cgit\/\t/.test(ignoreMatch)) return 'already ignored';
  // Never truncate, overwrite a concurrent creation, or append through a link.
  const fd = openSync(file, stat ? constants.O_RDWR | constants.O_APPEND | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0) : 'ax+');
  try {
    const current = fstatSync(fd);
    if (!current.isFile() || current.nlink !== 1 || (stat && (current.dev !== stat.dev || current.ino !== stat.ino))) return 'skipped: .gitignore changed';
    const tail = Buffer.alloc(Math.min(current.size,2));
    if (tail.length) readSync(fd,tail,0,tail.length,current.size-tail.length);
    const eol = tail.toString() === '\r\n' ? '\r\n' : '\n';
    writeSync(fd,(tail.length && tail.at(-1) !== 10 ? eol : '') + '/cgit/' + eol);
    return 'added /cgit/ to .gitignore';
  } finally { closeSync(fd); }
}
if (mode) {
  if (paths(['--cached','--','cgit']).length) throw new Error('The cgit report directory conflicts with tracked project content');
  const tree = '# Repository paths\n\nTracked and non-ignored untracked files; excludes deleted entries and the cgit/ report directory. Submodules are not traversed.\n\n' + files.map(p=>'    '+JSON.stringify(p)).join('\n')+'\n';
  const result = spawnSync(process.execPath,[fileURLToPath(new URL('./create-tree.mjs',import.meta.url)),root],{input:tree,encoding:'utf8'});
  if (result.error || result.status !== 0) throw new Error(`Failed to publish cgit/tree.md: ${result.stderr || result.error}`);
  report.treeStatus = result.stdout.trim();
  try { report.treeIgnoreStatus = ignoreReports(); }
  catch (e) { report.treeIgnoreStatus = `not updated: ${e.code || e.message}`; }
  report.treeFreshness = report.treeStatus === 'created: cgit/tree.md' ? 'current snapshot' : 'existing entry; freshness unknown';
}
console.log(JSON.stringify(report,null,2));
