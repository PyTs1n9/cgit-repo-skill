import {execFileSync} from 'node:child_process';
import {mkdtempSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const script = name => fileURLToPath(new URL('../skills/cgit-repo-skill/scripts/'+name, import.meta.url));
export function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'cgit fixture '));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  const cmd=(program,args,cwd=root)=>execFileSync(program,args,{cwd,encoding:'utf8'}).trim();
  const git=(...args)=>cmd('git',args);
  const put=(path,data)=>writeFileSync(join(root,path),data);
  git('init','-q','-b','main'); mkdirSync(join(root,'src'));
  put('.gitignore','build/\n'); put('src/main.js','// initial\n');
  put('package.json',JSON.stringify({scripts:{test:`node -e "require('fs').writeFileSync('ran-test','1')"`}}));
  git('add','.'); git('-c','user.name=Fixture','-c','user.email=test@invalid.example','-c','commit.gpgSign=false','commit','-qm','fixture');
  put('src/main.js','// user edit\n'); put('notes.md','untracked\n'); mkdirSync(join(root,'build')); put('build/artifact','ignored');
  function collect(subdir='.',publish=false) {
    const cwd=join(root,subdir);
    const verified=cmd('bash',[script('repo-root.sh')],cwd);
    return JSON.parse(cmd(process.execPath,[script('baseline.mjs'),verified,...(publish?['--publish']:[])],cwd));
  }
  return {collect,git,put,root};
}
