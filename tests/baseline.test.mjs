import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fixture} from './fixture.mjs';
import {inspectScripts} from '../skills/cgit-repo-skill/scripts/inspect-scripts.mjs';

test('a declared test is evidence, not permission to execute', t => {
  const root = mkdtempSync(join(tmpdir(), 'cgit-'));
  t.after(() => rmSync(root, {recursive:true, force:true}));
  writeFileSync(join(root,'package.json'), JSON.stringify({scripts:{test:`node -e "require('fs').writeFileSync('ran-test','1')"`}}));
  assert.deepEqual(inspectScripts(root).commands, [{script:'test', source:'package.json#scripts.test', status:'not run'}]);
  assert.equal(existsSync(join(root,'ran-test')), false);
});

test('stable Git inventory from root and subdirectory', t=>{
  const {collect}=fixture(t);
  const a=collect(), b=collect('src');
  assert.deepEqual(a,b);
  assert.deepEqual(a.files,['.gitignore','notes.md','package.json','src/main.js']);
});

test('published baseline distinguishes observed facts from missing evidence', t=>{
  const {collect,git,root}=fixture(t);
  const r=collect('src',true);
  assert.equal(r.head,git('rev-parse','HEAD'));
  assert.equal(r.branch,'main');
  assert.equal(r.defaultBranchHint,null);
  assert.deepEqual(r.status,[{code:' M',path:'src/main.js'},{code:'??',path:'notes.md'}]);
  assert.deepEqual(r.commands,[{script:'test',source:'package.json#scripts.test',status:'not run'}]);
  assert.equal(existsSync(join(root,'ran-test')),false);
  assert.equal(r.treeStatus,'created: cgit/tree.md');
  const tree=readFileSync(join(root,'cgit/tree.md'),'utf8');
  for(const p of r.files) assert.ok(tree.includes(JSON.stringify(p)));
  assert.ok(!tree.includes('artifact'));
});

test('publication ignores the whole report directory and repairs a missing rule', t=>{
  const {collect,git,root,put}=fixture(t);
  put('.gitignore','build/');
  const file=join(root,'.gitignore');
  assert.equal(collect('src',true).treeIgnoreStatus,'added /cgit/ to .gitignore');
  assert.equal(readFileSync(file,'utf8'),'build/\n/cgit/\n');
  for (const path of ['cgit/tree.md','cgit/project_summary.md','cgit/nested/file.txt']) {
    assert.equal(git('check-ignore',path),path);
  }
  assert.equal(existsSync(join(root,'tree.md')),false);
  put('.gitignore','build/');
  assert.equal(collect('.',true).treeIgnoreStatus,'added /cgit/ to .gitignore');
  assert.equal(collect('.',true).treeIgnoreStatus,'already ignored');
  assert.equal(readFileSync(file,'utf8'),'build/\n/cgit/\n');
});

test('a preserved report cannot hide a newly added module', t=>{
  const {collect,put,root}=fixture(t);
  assert.equal(collect('.',true).treeFreshness,'current snapshot');
  const file=join(root,'cgit/tree.md'), original=readFileSync(file);
  put('src/new.js','// new module');
  const second=collect('src',true);
  assert.ok(second.files.includes('src/new.js'));
  assert.equal(second.treeFreshness,'existing entry; freshness unknown');
  assert.deepEqual(readFileSync(file),original);
});
