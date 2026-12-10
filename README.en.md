# cgit-repo-skill

[中文](README.md) · **English**

Invoke this skill in a Git worktree to inspect existing changes, locate entry points, trace module relationships, and prepare a handover. Reports live in `cgit/` at the root of the repository you are inspecting.

## First run

1. Install Git, Bash, and Node.js. On Windows, the skill locates Git for Windows through `git.exe` and uses its Bash.
2. Ask your agent to `Install cgit-repo-skill from https://github.com/PyTs1n9/cgit-repo-skill`. Manual installation commands appear below.
3. Open a new conversation **in the repository you want to inspect**. A subdirectory works too. Enter `$cgit-repo-skill` in Codex or `/cgit` in Pi. In other hosts, select the skill or ask the agent to use it to inspect the current repository.
4. Let Steps 1–4 finish in the same turn. Open `cgit/repo_handover.md` and use the risks and open questions to choose a first development task.

## What each stage produces

| Stage | Result |
| --- | --- |
| Step1 · Baseline | Verifies the Git root, branch, working changes, and file inventory. Creates `cgit/tree.md`. Later runs preserve the snapshot and collect a fresh inventory for analysis. |
| Step2 · Project summary | `cgit/project_summary.md` describes the project, entry points, suggested reading, and sources for start, test, and build commands. |
| Step3 · Architecture | Traces core modules and data flow. For large projects the first pass covers boundaries, integration points, and areas that need a focused review. |
| Step4 · Handover | `cgit/repo_handover.md` brings together architecture, development practices, risks, and open questions. |
| Step5 · Development | Give the agent a task. It assesses the impact, preserves existing edits, and follows project conventions during implementation and verification. |

Onboarding uses local static evidence. Commands marked *unverified* were found in documentation or configuration and have yet to run. The agent reports a failed root check or a conflict with an existing report before proceeding.

## Report directory and Git

```text
repository/
├── .gitignore
└── cgit/
    ├── tree.md
    ├── project_summary.md
    └── repo_handover.md
```

The skill adds `/cgit/` to the root `.gitignore`. This rule covers the directory and everything beneath it, including future reports. Run `git check-ignore -v -- cgit/tree.md` to inspect the effective rule. Earlier releases wrote reports at the repository root. Those files remain available for manual review and cleanup.

## Running individual stages

Send any of these requests in the same agent conversation. Replace bracketed text with your task or module path.

| Goal | Message to send |
| --- | --- |
| Check the worktree | Use cgit-repo-skill and run Step1 only. |
| Turn a baseline into a summary | Run Step2, generate `cgit/project_summary.md`, and mark unverified commands. |
| Resume after the summary | Continue at Step3. Trace the entry points and main data flow, then run Step4 and generate `cgit/repo_handover.md`. |
| Understand one module | Run a focused Step3 review of [module path]. Identify callers, direct dependencies, and related tests. |
| Start development | I want [expected behavior]. Describe the smallest change, affected files, and verification plan first. |

## Manual installation

Choose one installation method per host. Run these commands in a terminal.

| Host | Commands in execution order |
| --- | --- |
| Codex | `codex plugin marketplace add PyTs1n9/cgit-repo-skill` then `codex plugin add cgit-repo-skill@pyts1n9` |
| Claude Code | `claude plugin marketplace add PyTs1n9/cgit-repo-skill` then `claude plugin install cgit-repo-skill@pyts1n9` |
| GitHub Copilot CLI | `copilot plugin marketplace add PyTs1n9/cgit-repo-skill` then `copilot plugin install cgit-repo-skill@pyts1n9` |
| Pi | `pi install git:github.com/PyTs1n9/cgit-repo-skill` then `/reload` in an existing session |
| Gemini CLI | `gemini skills install https://github.com/PyTs1n9/cgit-repo-skill.git --path skills/cgit-repo-skill` |
| DeepSeek Harness | Run `npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a universal --copy -y` at the project root. |
| Other hosts or editable installs | `npx skills@latest add PyTs1n9/cgit-repo-skill` and select the host and scope. This also works for Codex installations without the `plugin` subcommand. |

## Updating an existing installation

Send this request to the agent where the skill is installed.

```text
Update cgit-repo-skill from https://github.com/PyTs1n9/cgit-repo-skill using my existing installation method and location. Flag local edits before replacing files and report the updated path.
```

For an `npx skills` installation, run `npx skills@latest add PyTs1n9/cgit-repo-skill --skill cgit-repo-skill` from the original project and select the original host and scope. For a manual copy, back up local edits and update the entire `skills/cgit-repo-skill/` directory, including scripts and bilingual templates. Start a new conversation to use the updated version.

## Maintenance and license

With Git, Bash, Node/npm, Pi, and Claude Code installed, maintainers can run `bash tests/release.sh` to check baseline collection, report protection, host discovery, plugin manifests, and packaged resources.

[MIT license](LICENSE)
