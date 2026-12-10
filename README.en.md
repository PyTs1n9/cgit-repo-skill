# check-git-repo

[中文](README.md) · **English**

## Introduction

Before changing an unfamiliar repository, find out where the code lives, which edits are already in the working tree, and which build and test commands the project actually uses. `check-git-repo` asks your coding agent to collect that baseline and create `tree.md` at the repository root. Its report separates verified facts from configuration-based inferences and open questions.

## Installation

You'll need Git, Bash (Git Bash on Windows), and Node.js. **Pick one** installation method for your agent. The examples use [GitHub](https://github.com/PyTs1n9/cgit-repo-skill); you can also clone from the [Gitee mirror](https://gitee.com/PyTs1N9/cgit-repo-skill).

| Agent | Install |
| --- | --- |
| Claude Code | From the target project root, run `git clone https://github.com/PyTs1n9/cgit-repo-skill.git .claude/skills/check-git-repo`, then open Claude Code. |
| Codex | From the target project root, run `git clone https://github.com/PyTs1n9/cgit-repo-skill.git .agents/skills/check-git-repo`, then open Codex. |
| Pi | From the directory where you keep your tools, run `git clone https://github.com/PyTs1n9/cgit-repo-skill.git`, then `pi install ./cgit-repo-skill`. In an existing session, enter `/reload`. |
| DeepSeek harness | If you use DeepSeek through Claude Code, use the Claude Code instructions. For a different DeepSeek client without a skill installer, use the manual method below. The client, not the model, determines the install path. |
| Any other agent | Run `git clone https://github.com/PyTs1n9/cgit-repo-skill.git check-git-repo` somewhere the agent can read. Keep the whole directory and note the location of `SKILL.md`. The agent needs local file and terminal access. |

## Run

Open a session **in the repository you want to inspect**, at the root or in a subdirectory. Don't launch from the downloaded skill directory unless you intend to inspect the skill itself.

| Agent | Enter in the session |
| --- | --- |
| Claude Code (including with a DeepSeek model) | `/check-git-repo` |
| Codex | `$check-git-repo` |
| Pi | `/cgit`, or `/cgit zh` or `/cgit en` to select the report language |
| Manually loaded DeepSeek harness or other agent | `Read <install-dir>/SKILL.md and run Step1 against the current working directory. Report in English.` Replace the install directory with yours. |

The first run collects the baseline only. It stops outside a Git worktree and preserves any existing `tree.md`. To go further, ask for “Step2: generate `project_summary.md`.” After the architecture review, you can request a `repo_handover.md` handover report.

## Why These Skills Exist

- **Finding a test command isn't the same as passing a test.** CI may define a test suite whose dependencies aren't installed locally. The report records where the command came from, whether it ran, and what blocked it if it didn't.
- **Taking over a project shouldn't mean taking over someone's working tree.** Start in `src/` and the report still belongs at the repository root. The agent won't discard uncommitted changes to manufacture a clean baseline.

## Reference

- [Agent Skills specification](https://agentskills.io/specification): directory layout and `SKILL.md` format.
- [mattpocock/skills](https://github.com/mattpocock/skills): the reference for this README's per-agent installation and invocation instructions.

## License

[MIT](LICENSE)
