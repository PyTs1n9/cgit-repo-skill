#!/usr/bin/env bash
# Ask an isolated Pi for its actual commands; do not run a model or install the package.
set -eu -o pipefail
skill=$(cd "$(dirname "$0")/.." && pwd -P)
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
cd "$tmp"
printf '%s\n' '{"id":"discovery","type":"get_commands"}' |
  pi --agent-dir "$tmp/agent" --mode rpc --offline --no-session -e "$skill" |
  node -e '
    const assert = require("node:assert/strict");
    const events = require("node:fs").readFileSync(0,"utf8").trim().split(/\r?\n/).filter(s => s.startsWith("{")).map(s => JSON.parse(s));
    const response = events.find(e => e.id === "discovery");
    assert.ok(response?.success, "missing get_commands result");
    const resources = response.data.commands.filter(c => ["prompt","skill"].includes(c.source));
    assert.deepEqual(resources.map(c => `${c.source}:${c.name}`).sort(), ["prompt:cgit","skill:skill:cgit-repo-skill"]);
    console.log("PASS: isolated Pi command discovery");'
