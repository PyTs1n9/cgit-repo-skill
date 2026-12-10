# cgit-repo-skill

**中文** · [English](README.en.md)

## 简介

接手一个陌生仓库时，先弄清三件事：代码在哪、工作区里有没有别人的改动、哪些构建和测试命令有依据。`cgit-repo-skill` 让编码智能体从当前 Git 工作树采集这些信息，并在仓库根目录生成 `tree.md`。报告区分已验证的事实、根据配置做出的推断和仍待确认的事项。

## 安装

把这句话发给你的 agent：

```text
帮我安装 https://github.com/PyTs1n9/cgit-repo-skill 里的 cgit-repo-skill。
```

### 按智能体手动安装

准备 Git、Bash（Windows 必须使用 Git for Windows 的 Git Bash，不走 WSL）和 Node.js，然后展开你的智能体。**每个宿主只选一种安装方式**：原生插件由宿主管理；`npx skills` 则把可编辑的 Skill 安装到项目目录。两种方式用的是同一份 Skill。

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin marketplace add PyTs1n9/cgit-repo-skill
claude plugin install cgit-repo-skill@pyts1n9
```

第一条注册本项目自己的插件市场，第二条安装插件；无需加入官方市场。

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add PyTs1n9/cgit-repo-skill
codex plugin add cgit-repo-skill@pyts1n9
```

`pyts1n9` 是市场名，`cgit-repo-skill` 是插件名。如果你的 Codex 没有 `plugin` 子命令，请升级，或使用下方 `npx` 方式。

</details>

<details>
<summary><strong>DeepSeek Harness（DSH）</strong></summary>

在目标项目根目录执行：

```bash
npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a universal --copy -y
```

这会把 Skill 安装到 `.agents/skills/cgit-repo-skill/`，属于 [DeepSeek Harness 官方支持的项目级技能目录](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/subsystems/skills.md)。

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

此方式同时注册 `/cgit`。已有会话执行 `/reload`。

</details>

<details>
<summary><strong>其他智能体，或需要可编辑文件</strong></summary>

```bash
npx skills@latest add PyTs1n9/cgit-repo-skill
```

在目标项目运行，按提示选择宿主，或追加 `-a codex` 等参数。已用 `npx` 安装且能正常使用的用户不需要改装插件。

</details>

## 更新 Skill

把这条指令发给已安装 Skill 的智能体：

```text
请从 https://github.com/PyTs1n9/cgit-repo-skill 更新已安装的 cgit-repo-skill。沿用现有安装方式和位置，不要另装一份；如发现本地修改，先询问我。更新后告诉我实际更新的路径。
```

如果是用 `npx skills` 安装的，也可以在原安装项目目录运行 `npx skills@latest add PyTs1n9/cgit-repo-skill --skill cgit-repo-skill`，选择与原来相同的宿主和安装范围。若是手动复制到 Codex 的，先备份本地修改，再用新版 `skills/cgit-repo-skill/` 更新原目录；不要只复制 `SKILL.md` 而遗漏配套脚本。更新后打开新会话再调用 Skill。

## 运行

安装后在**要分析的仓库**打开新会话，根目录或子目录均可。

| 智能体 | 在会话中输入 |
| --- | --- |
| DeepSeek Harness | `/cgit-repo-skill`；也可输入「使用 cgit-repo-skill 检查当前仓库」。 |
| Claude Code | 输入 `/`，选择插件提供的 `cgit-repo-skill` 技能 |
| Codex | `$cgit-repo-skill` |
| Pi | `/cgit`，或用 `/cgit zh`、`/cgit en` 指定报告语言 |
| 其他支持 Skill 的宿主 | 使用宿主的 Skill 选择器选择 `cgit-repo-skill`。 |

首次运行只做本地静态采集，不执行目标仓库的测试、构建或安装脚本：不在 Git 工作树中就停止；已有 `tree.md` 会保留并注明时效未知，当前文件清单仍会重新采集。

首次新建 `tree.md` 后，若它尚未被 Git 跟踪或忽略，Skill 会在目标仓库根目录的 `.gitignore` 中追加 `/tree.md`，不会暂存或提交任何文件。该规则只匹配根目录的报告；`.gitignore` 是可共享的工作区文件，不是 `.git/info/exclude`。

示例基线（来自自动化验收仓库，节选）：

```text
当前分支：main；默认分支：未知（没有本地 origin/HEAD 线索）
工作区：src/main.js 有未暂存修改；notes.md 未跟踪
测试：package.json#scripts.test 已声明，未执行
目录清单：包含 notes.md；不包含被 Git 忽略的 build/artifact
```

### 一次完成仓库接手（默认）

在目标仓库打开 Codex，发送 `$cgit-repo-skill` 即可。无需逐步回复“继续”。默认流程如下：

| 阶段 | 会得到什么 |
| --- | --- |
| Step1：检查基线 | 确认 Git 根目录、工作区状态和文件清单，生成或保留 `tree.md`。 |
| Step2：整理摘要 | 根目录的 `project_summary.md` 说明项目用途、入口和已声明但未验证的命令。 |
| Step3：理解架构 | 说明核心模块、调用关系和数据流；大仓库先做宏观分析，标明未读范围。 |
| Step4：交接 | 根目录的 `repo_handover.md` 汇总证据、风险和待确认事项。 |

根目录无法验证或报告更新与已有修改冲突时仍会停下。正常完成后，先看 `repo_handover.md`，再发送实际开发需求，例如：“我要实现【需求】，请先定位相关代码和测试，提出最小改动方案。” **Step5 是后续开发约束**，不会自动启动项目、修改业务代码或提交推送。

只想快速检查时，明确说“使用 cgit-repo-skill，只执行 Step1”。如果当前会话已经做完 Step2，可直接说：“从 Step3 继续，完成架构分析后执行 Step4，生成交接报告；不运行项目。”

### 分步使用：如何单独执行 Step2

看到“Step1 预处理完成”后，如果想了解项目怎么工作，在**同一个 Codex（或其他智能体）会话**里发送下面这句话。这是聊天消息，不是终端命令，也不需要再次调用 Skill：

```text
执行 Step2：根据当前仓库的实际文件，在仓库根目录生成 project_summary.md。说明项目用途、主要入口、模块职责，以及项目声明了哪些启动和测试命令；标明哪些尚未验证。
```

完成后打开根目录的 `project_summary.md`：`tree.md` 告诉你“有哪些文件”，项目摘要则帮你决定“从哪里开始读”。如果已有明确的开发任务，可以跳过 Step2，直接描述需求。

### Step2 完成后：选下一步

看到“Step2 项目摘要已生成”后，先看 `project_summary.md` 的阅读建议。启动、测试、Lint 或 Docker 命令标为“未验证”，表示还没有运行，不表示失败，也不需要先运行它们才能继续。根据你的目标，在同一会话里选择下面一种请求。

**想弄清项目怎么工作 → Step3。** 可以直接发送：

```text
执行 Step3：从 project_summary.md 推荐的文档开始，对照实际入口和源码，说明一条主要业务流程从哪里进入、经过哪些模块、结果到哪里。结论附文件路径，分清已确认和待验证的部分。如果仓库较大，先给出架构概览，再让我选择要深入的模块。本轮只分析，不改代码、不运行项目。
```

**已有具体开发任务 → 围绕需求分析。** 不必先读完整个项目。把下面的占位内容换成你的需求：

```text
我要实现【具体需求和预期行为】。请先定位相关模块、调用方和测试，说明最小改动方案及验证方式，保留工作区已有修改。等我确认后再按 Step5 的开发约束实施，不要提交或推送。
```

**要给别人交接 → 在 Step3 分析完成后执行 Step4。** 发送：“执行 Step4，根据已确认的架构、开发流程、风险和待确认事项，在仓库根目录生成 `repo_handover.md`。” 如果只是自己继续开发，可以跳过交接报告；Step5 是开发时遵循的约束，不要求再生成文档。

## 为什么做这个 Skill（Why These Skills Exist）

- **找到测试命令，不等于测试通过。** 仓库的 CI 可能定义了测试，但本地缺少依赖。报告会分别记录命令来源、是否执行，以及未执行的原因。
- **接手仓库，不等于接管工作区。** 从 `src/` 启动时，报告仍归到当前仓库根目录；智能体不会为了得到一个“干净基线”而清理未提交的改动。

### 兼容性验收

| 宿主 | 已验证的范围 |
| --- | --- |
| Pi | 本次隔离会话发现 `/cgit` 和原生 Skill 命令。 |
| Claude Code / Codex | 此前已验证本地插件安装；本次校验 Claude 插件和市场清单。 |
| DeepSeek Harness | 已验证共享 Skill 安装目录；未实测 DSH 会话。 |
| Copilot / Gemini CLI | 提供安装指引，未实测宿主加载。 |

维护者发布前运行 `bash tests/release.sh`：检查 Git 入口、报告内容与写入保护、Pi 命令、插件清单，以及实际打包的中英文入口、后续参考和脚本。Step1 仅读取对应语言的入口；Step2～5 的资料按需加载。这些检查不调用模型，也不代表各宿主已完成端到端分析。

## 参考

- [Agent Skills 规范](https://agentskills.io/specification)：Skill 的目录结构与 `SKILL.md` 格式。
- [mattpocock/skills](https://github.com/mattpocock/skills)：本 README 按智能体区分安装与调用方式的写法参考。

## 许可证

[MIT](LICENSE)
