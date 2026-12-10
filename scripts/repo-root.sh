#!/usr/bin/env bash
# Run from the target directory. stdout is reserved for the verified worktree root.
if root=$(git rev-parse --show-toplevel); then
  if [[ -n $root && -d $root ]]; then
    printf '%s\n' "$root"
    exit 0
  fi
fi
# Keep Git's diagnostic on stderr (non-repository, permissions, missing Git, etc.).
exit 1
