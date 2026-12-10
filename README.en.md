# cgit-repo-skill

[中文](README.md) · **English**

## Introduction

Before changing an unfamiliar repository, find out where the code lives, which edits are already in the working tree, and which build and test commands the project actually uses. `cgit-repo-skill` asks your coding agent to collect that baseline and create `tree.md` at the repository root. Its report separates verified facts from configuration-based inferences and open questions.

## Installation

You'll need Git, Bash (Git Bash on Windows), and Node.js. Pick one command for your agent. The installer handles the download and the skill directory.

| Agent | Install command |
| --- | --- |
| Claude Code | `npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a claude-code --copy -y` |
| Codex | `npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a codex --copy -y` |
| Pi | `pi install git:github.com/PyTs1n9/cgit-repo-skill` |
| DeepSeek harness | For DeepSeek through Claude Code, use the Claude Code command. Otherwise select the client you actually use. |
| Any other agent | `npx skills@latest add PyTs1n9/cgit-repo-skill` and select a supported host when prompted. |

Run the `npx` commands from your target project root for a project-local install, or add `-g` for a user-wide install. The Pi command installs at user scope and also registers `/cgit`. Reopen the agent session after installing, or enter `/reload` in Pi.

## Run

Open a session **in the repository you want to inspect**, at the root or in a subdirectory.

| Agent | Enter in the session |
| --- | --- |
| Claude Code (including with a DeepSeek model) | `/cgit-repo-skill` |
| Codex | `$cgit-repo-skill` |
| Pi | `/cgit`, or `/cgit zh` or `/cgit en` to select the report language |
| Other skill-aware hosts | Select `cgit-repo-skill` in the host's skill picker. |

The first run collects the baseline only. It stops outside a Git worktree and preserves any existing `tree.md`. To go further, ask for “Step2: generate `project_summary.md`.” After the architecture review, you can request a `repo_handover.md` handover report.

## Why These Skills Exist

- **Finding a test command isn't the same as passing a test.** CI may define a test suite whose dependencies aren't installed locally. The report records where the command came from, whether it ran, and what blocked it if it didn't.
- **Taking over a project shouldn't mean taking over someone's working tree.** Start in `src/` and the report still belongs at the repository root. The agent won't discard uncommitted changes to manufacture a clean baseline.

## Reference

- [Agent Skills specification](https://agentskills.io/specification): directory layout and `SKILL.md` format.
- [mattpocock/skills](https://github.com/mattpocock/skills): the reference for this README's per-agent installation and invocation instructions.

## License

[MIT](LICENSE)
