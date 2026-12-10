# cgit-repo-skill

[中文](README.md) · **English**

## Introduction

Before changing an unfamiliar repository, find out where the code lives, which edits are already in the working tree, and which build and test commands the project actually uses. `cgit-repo-skill` asks your coding agent to collect that baseline and create `tree.md` at the repository root. Its report separates verified facts from configuration-based inferences and open questions.

## Installation

Send this to your agent:

```text
Please install the cgit-repo-skill skill from https://github.com/PyTs1n9/cgit-repo-skill for me.
```

### Manual installation by agent

You'll need Git, Bash (on Windows, Git Bash from Git for Windows is required; WSL is not used), and Node.js. **Pick one method per host.** The native plugin is managed by your agent; `npx skills` installs editable skill files in your project. Both deliver the same skill.

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin marketplace add PyTs1n9/cgit-repo-skill
claude plugin install cgit-repo-skill@pyts1n9
```

The first command registers this project's own marketplace; the second installs the plugin. No official marketplace listing is required.

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add PyTs1n9/cgit-repo-skill
codex plugin add cgit-repo-skill@pyts1n9
```

`pyts1n9` is the marketplace and `cgit-repo-skill` is the plugin. If your Codex CLI lacks the `plugin` subcommand, upgrade it or use the `npx` option below.

</details>

<details>
<summary><strong>DeepSeek Harness (DSH)</strong></summary>

From the target project root, run:

```bash
npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a universal --copy -y
```

This installs into `.agents/skills/cgit-repo-skill/`, a [project skill location supported by DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/subsystems/skills.md).

</details>

<details>
<summary><strong>GitHub Copilot CLI</strong></summary>

```bash
copilot plugin marketplace add PyTs1n9/cgit-repo-skill
copilot plugin install cgit-repo-skill@pyts1n9
```

</details>

<details>
<summary><strong>Gemini CLI</strong></summary>

```bash
gemini skills install https://github.com/PyTs1n9/cgit-repo-skill.git --path skills/cgit-repo-skill
```

</details>

<details>
<summary><strong>Pi</strong></summary>

```bash
pi install git:github.com/PyTs1n9/cgit-repo-skill
```

This also registers `/cgit`. Enter `/reload` in an existing session.

</details>

<details>
<summary><strong>Any other agent, or editable files</strong></summary>

```bash
npx skills@latest add PyTs1n9/cgit-repo-skill
```

Run this from the target project. Pick your host when prompted, or append a flag such as `-a codex`. Existing `npx` users need not switch to the plugin.

</details>

## Run

After installing, open a new session **in the repository you want to inspect**, at the root or in a subdirectory.

| Agent | Enter in the session |
| --- | --- |
| DeepSeek Harness | `/cgit-repo-skill`, or ask “Use cgit-repo-skill to inspect this repository.” |
| Claude Code | Type `/` and select the plugin's `cgit-repo-skill` skill |
| Codex | `$cgit-repo-skill` |
| Pi | `/cgit`, or `/cgit zh` or `/cgit en` to select the report language |
| Other skill-aware hosts | Select `cgit-repo-skill` in the host's skill picker. |

The first run inspects local evidence only; it never runs the project's test, build or setup scripts. It stops outside a Git worktree and preserves any existing `tree.md` as a historical file of unknown freshness. The current path inventory is always collected again.

Example baseline (excerpt from the automated test repository):

```text
Branch: main; default branch: unknown (no local origin/HEAD hint)
Worktree: src/main.js has unstaged changes; notes.md is untracked
Tests: package.json#scripts.test declared, not run
Inventory: includes notes.md; excludes Git-ignored build/artifact
```

### Full onboarding in one request (default)

Invoke `$cgit-repo-skill` in Codex from the target repository. The skill proceeds from **Step1** (Git baseline and `tree.md`) to **Step2** (`project_summary.md`), **Step3** (architecture and data flow; a macro review for large repositories), and **Step4** (`repo_handover.md`) without waiting for “continue” between stages. A failed gate or a conflicting report update still stops the workflow. Read the handover, then provide a concrete development task. **Step5** governs later development; it does not authorize running project commands, changing business code or pushing commits.

For a quick check, ask for “Step1 only.” If Step2 is already complete, ask: “Resume at Step3, then run Step4 and generate the handover. Do not run the project.”

### Manual workflow: how to request Step2

When you see “Step1 preprocessing complete,” send the following message in the **same Codex or other agent conversation**. It's a chat request, not a terminal command; you don't need to invoke the skill again.

```text
Run Step2: use the current repository files to generate project_summary.md in the repository root. Describe the project's purpose, main entry points, module responsibilities, and declared start and test commands. Mark anything not verified.
```

Open `project_summary.md` in the repository root. Where `tree.md` lists files, the summary helps you decide what to read first. If you already have a specific development task, you can skip Step2 and describe it directly.

## Why These Skills Exist

- **Finding a test command isn't the same as passing a test.** CI may define a test suite whose dependencies aren't installed locally. The report records where the command came from, whether it ran, and what blocked it if it didn't.
- **Taking over a project shouldn't mean taking over someone's working tree.** Start in `src/` and the report still belongs at the repository root. The agent won't discard uncommitted changes to manufacture a clean baseline.

### Compatibility checks

| Host | Verified scope |
| --- | --- |
| Pi | The isolated session discovers `/cgit` and the native skill command. |
| Claude Code / Codex | Local plugin installation previously tested; the release check validates Claude's plugin and marketplace manifests. |
| DeepSeek Harness | Shared skill installation path tested; DSH session not tested. |
| Copilot / Gemini CLI | Install instructions provided; host loading not tested. |

Before release, run `bash tests/release.sh` for the Git gate, report evidence and write protection, Pi discovery, manifest validation, and the actual packed bilingual entry points, references and scripts. Step1 loads only the matching language entry; later stages load their references on request. These checks do not invoke a model or test full analysis in every host.

## Reference

- [Agent Skills specification](https://agentskills.io/specification): directory layout and `SKILL.md` format.
- [mattpocock/skills](https://github.com/mattpocock/skills): the reference for this README's per-agent installation and invocation instructions.

## License

[MIT](LICENSE)
