#!/usr/bin/env bash
# Runtime fixtures only. No model, credentials or existing target repository required.
set -eu -o pipefail
skill=$(cd "$(dirname "$0")/../skills/cgit-repo-skill" && pwd -P)
gate="$skill/scripts/repo-root.sh"
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR
repo="$tmp/project with spaces"
outside="$tmp/outside"
mkdir -p "$repo/src" "$outside"
git init -q "$repo"
step1_writer() (
  cd "$1"
  root=$(bash "$gate") || exit 1
  printf '# Fixture tree\n' | node "$skill/scripts/create-tree.mjs" "$root"
)
for cwd in "$repo" "$repo/src"; do
  step1_writer "$cwd"
  test -f "$repo/cgit/tree.md" && test ! -e "$repo/src/cgit/tree.md" || exit 1
  rm "$repo/cgit/tree.md"
done
if step1_writer "$outside"; then exit 1; fi
test -z "$(ls -A "$outside")"
for var in GIT_DIR GIT_WORK_TREE GIT_COMMON_DIR GIT_INDEX_FILE; do
  if (cd "$outside" && env "$var=$repo" bash "$gate") > "$tmp/root"; then exit 1; fi
  test ! -s "$tmp/root"
done
if (export GIT_DIR="$repo/.git" GIT_WORK_TREE="$repo"; step1_writer "$outside"); then exit 1; fi
test ! -e "$repo/cgit/tree.md"
test -z "$(ls -A "$outside")"
printf 'PASS: root/subdir, non-worktree, Git overrides\n'
printf 'user content\r\n' > "$tmp/expected"
cp "$tmp/expected" "$repo/cgit/tree.md"
step1_writer "$repo"
cmp "$tmp/expected" "$repo/cgit/tree.md"
rm "$repo/cgit/tree.md"
# Use native symlinks, not Git Bash ln's possible copy emulation.
node -e 'require("node:fs").symlinkSync(process.argv[1], process.argv[2], "file")' "$tmp/expected" "$repo/cgit/tree.md"
step1_writer "$repo"
node -e 'if (!require("node:fs").lstatSync(process.argv[1]).isSymbolicLink()) process.exit(1)' "$repo/cgit/tree.md"
printf 'user content\r\n' | cmp - "$tmp/expected"
rm "$tmp/expected"
step1_writer "$repo"
test ! -e "$tmp/expected"
printf 'PASS: existing report, live and dangling symlinks preserved\n'
