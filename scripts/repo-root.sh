#!/usr/bin/env bash
# Run from the target directory. stdout is reserved for the verified worktree root.
# Explicit Git context can point at another project even from a non-Git directory.
if [[ ${GIT_DIR+x} || ${GIT_WORK_TREE+x} || ${GIT_COMMON_DIR+x} || ${GIT_INDEX_FILE+x} ]]; then
  printf 'Cannot verify current project: unset Git directory, worktree, common-dir or index overrides and retry.\n' >&2
  exit 1
fi
if root=$(git rev-parse --show-toplevel); then
  if [[ -n $root && -d $root ]]; then
    printf '%s\n' "$root"
    exit 0
  fi
fi
# Keep Git's diagnostic on stderr (non-repository, permissions, missing Git, etc.).
exit 1
