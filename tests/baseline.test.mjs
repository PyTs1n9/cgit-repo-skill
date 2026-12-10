import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inspectScripts} from '../skills/cgit-repo-skill/scripts/inspect-scripts.mjs';

test('a declared test is evidence, not permission to execute', t => {
  const root = mkdtempSync(join(tmpdir(), 'cgit-'));
  t.after(() => rmSync(root, {recursive:true, force:true}));
  writeFileSync(join(root,'package.json'), JSON.stringify({scripts:{test:`node -e "require('fs').writeFileSync('ran-test','1')"`}}));
  assert.deepEqual(inspectScripts(root).commands, [{script:'test', source:'package.json#scripts.test', status:'not run'}]);
  assert.equal(existsSync(join(root,'ran-test')), false);
});
