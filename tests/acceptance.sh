#!/usr/bin/env bash
# Run with Bash and Git. All simulated report writes are confined to temp fixtures.
set -eu
skill=$(cd "$(dirname "$0")/.." && pwd -P)
gate="$skill/scripts/repo-root.sh"
# Guard the package/dispatcher contracts alongside the runtime gate tests.
grep -Fq '"./prompts/cgit.md"' "$skill/package.json"
for lang in zh en; do
  template="prompts/check-git-repo-$lang.md"
  test -f "$skill/$template" && test ! -e "$skill/check-git-repo-$lang.md" || exit 1
  grep -Fq "$template" "$skill/SKILL.md"
done
grep -Fq '[$ARGUMENTS]' "$skill/prompts/cgit.md"
grep -Fq 'Step1 only' "$skill/SKILL.md"
if grep -Eq 'rev-parse|repo-root\.sh' "$skill/prompts/cgit.md"; then
  printf 'FAIL: dispatcher duplicates the skill gate\n' >&2
  exit 1
fi
printf 'PASS: template paths, language forwarding, single gate, Step1 scope\n'
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR
repo="$tmp/project with spaces"
outside="$tmp/outside"
mkdir -p "$repo/src" "$outside"
git init -q "$repo"
# The test driver, not the read-only gate, writes a sentinel at the Step1 output path.
simulate_step1() (
  cd "$1"
  root=$(bash "$gate") || exit 1
  printf 'fixture\n' > "$root/tree.md"
)
for cwd in "$repo" "$repo/src"; do
  simulate_step1 "$cwd"
  test -f "$repo/tree.md" && test ! -e "$repo/src/tree.md" || exit 1
  rm "$repo/tree.md"
  printf 'PASS: %s -> repository root/tree.md\n' "$cwd"
done
if simulate_step1 "$outside"; then exit 1; fi
test -z "$(ls -A "$outside")"
printf 'PASS: outside worktree -> stop, no files\n'
for var in GIT_DIR GIT_WORK_TREE GIT_COMMON_DIR GIT_INDEX_FILE; do
  if (cd "$outside" && env "$var=$repo" bash "$gate") > "$tmp/root"; then exit 1; fi
  test ! -s "$tmp/root"
done
if (export GIT_DIR="$repo/.git" GIT_WORK_TREE="$repo"; simulate_step1 "$outside"); then exit 1; fi
test ! -e "$repo/tree.md"
test -z "$(ls -A "$outside")"
printf 'PASS: explicit Git overrides rejected before selecting a project\n'
