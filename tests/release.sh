#!/usr/bin/env bash
# Run before release from a checkout. Requires Bash, Git, Node/npm, Pi and Claude Code.
set -eu -o pipefail
cd "$(dirname "$0")/.."
node --test tests/baseline.test.mjs
bash tests/acceptance.sh
bash tests/pi-discovery.sh
claude plugin validate .claude-plugin/plugin.json
claude plugin validate .claude-plugin/marketplace.json
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
artifact=$(npm pack --silent --ignore-scripts --pack-destination "$tmp")
(cd "$tmp" && tar -xzf "./${artifact%$'\r'}")
cd "$tmp/package"
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
const json = p => JSON.parse(readFileSync(p));
const pkg=json('package.json'), plugin=json('.claude-plugin/plugin.json'), market=json('.claude-plugin/marketplace.json');
const [skill]=pkg.pi.skills;
assert.deepEqual(plugin.skills,[skill]);
assert.equal(plugin.name,pkg.name);
assert.equal(market.plugins[0].name,pkg.name);
assert.equal(plugin.version,pkg.version);
assert.equal(market.plugins[0].version,pkg.version);
for(const path of [...pkg.pi.prompts,'LICENSE',...['SKILL.md','scripts/repo-root.sh','scripts/create-tree.mjs','scripts/baseline.mjs','scripts/inspect-scripts.mjs'].map(p=>`${skill}/${p}`)]) assert.ok(existsSync(path),path);
for(const lang of ['zh','en']) {
 const headings=p=>[...readFileSync(`${skill}/${p}`,'utf8').matchAll(/^# Step(\d+)/gm)].map(m=>m[1]);
 assert.deepEqual(headings(`prompts/check-git-repo-${lang}.md`),['1']);
 assert.deepEqual(headings(`references/follow-up-${lang}.md`),['2','3','4','5']);
}
console.log('PASS: packed resources, stage split and manifest consistency');
JS
