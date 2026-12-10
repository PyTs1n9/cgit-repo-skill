# cgit-repo-skill

**中文** · [English](README.en.md)

在陌生的 Git 仓库里调用一次 Skill，智能体会检查工作区、定位入口、梳理模块关系，并把接手报告放进仓库根目录的 `cgit/`。适合第一次接手项目，也适合在修改代码前确认已有改动和测试入口。

## 第一次使用

1. 准备 Git、Bash 和 Node.js。Windows 使用 Git for Windows 自带的 Bash，Skill 会通过 `git.exe` 定位安装位置。
2. 把这句话发给智能体：`请安装 https://github.com/PyTs1n9/cgit-repo-skill 中的 cgit-repo-skill。` 如果需要手动安装，见下方命令。
3. 在**要分析的仓库**中打开新会话，子目录也可以。在 Codex 输入 `$cgit-repo-skill`，在 Pi 输入 `/cgit`，其他宿主通过 Skill 选择器调用。也可以说“使用 cgit-repo-skill 接手当前仓库”。
4. 等待 Step1～4 连续完成，打开 `cgit/repo_handover.md`。最后的待确认事项和风险清单可以用来选定第一个开发任务。

## 每个阶段会得到什么

| 阶段 | 结果 |
| --- | --- |
| Step1 工作区基线 | 确认 Git 根目录、分支、已有修改和文件清单，生成 `cgit/tree.md`。重复运行时保留已有快照，本轮分析使用重新采集的清单。 |
| Step2 项目摘要 | `cgit/project_summary.md` 记录项目用途、入口、推荐阅读顺序，以及启动、测试和构建命令的来源。 |
| Step3 架构分析 | 追踪核心模块和数据流。大型项目先描述服务边界、集成点和未读范围，之后可按需求深入某个模块。 |
| Step4 接手报告 | `cgit/repo_handover.md` 汇总架构、开发流程、风险和未确认事项。 |
| Step5 后续开发 | 你提出具体任务后，智能体按现有约定检查影响范围，保留工作区已有改动，实施并验证变更。 |

默认接手流程只做本地静态检查。报告里的“未验证”表示命令来自文档或配置，尚未实际运行。根目录验证失败或报告更新与已有修改冲突时，智能体会说明原因。

## 报告目录和 Git

```text
项目根目录/
├── .gitignore
└── cgit/
    ├── tree.md
    ├── project_summary.md
    └── repo_handover.md
```

Skill 将 `/cgit/` 写入根 `.gitignore`。这一条规则覆盖根目录下的 `cgit/` 及其全部子文件，也适用于后续新增的报告。可运行 `git check-ignore -v -- cgit/tree.md` 查看生效规则。旧版生成在根目录的同名报告会保留，确认内容后可自行整理。

## 分步执行与继续开发

在同一个智能体会话中发送以下任一句，把方括号里的内容换成实际需求。

| 你的目标 | 可直接发送的消息 |
| --- | --- |
| 只看工作区 | 使用 cgit-repo-skill，只执行 Step1。 |
| 从基线生成摘要 | 执行 Step2，生成 `cgit/project_summary.md`，标明未验证的命令。 |
| 已有摘要，继续完成交接 | 从 Step3 继续，根据摘要核对代码入口和核心数据流，然后执行 Step4，生成 `cgit/repo_handover.md`。 |
| 分析一个模块 | 针对【模块路径】执行 Step3，列出调用方、直接依赖和相关测试。 |
| 开始开发 | 我要实现【预期行为】，请先说明最小改动方案、涉及文件和验证方式。 |

## 手动安装

每个宿主选择一种安装方式。以下命令在终端中运行。

| 宿主 | 命令（同一行内的命令按顺序执行） |
| --- | --- |
| Codex | `codex plugin marketplace add PyTs1n9/cgit-repo-skill`，然后 `codex plugin add cgit-repo-skill@pyts1n9` |
| Claude Code | `claude plugin marketplace add PyTs1n9/cgit-repo-skill`，然后 `claude plugin install cgit-repo-skill@pyts1n9` |
| GitHub Copilot CLI | `copilot plugin marketplace add PyTs1n9/cgit-repo-skill`，然后 `copilot plugin install cgit-repo-skill@pyts1n9` |
| Pi | `pi install git:github.com/PyTs1n9/cgit-repo-skill`，在已有会话中执行 `/reload` |
| Gemini CLI | `gemini skills install https://github.com/PyTs1n9/cgit-repo-skill.git --path skills/cgit-repo-skill` |
| DeepSeek Harness | 在项目根目录执行 `npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a universal --copy -y` |
| 其他宿主或可编辑安装 | `npx skills@latest add PyTs1n9/cgit-repo-skill`，按提示选择宿主和安装范围。此方式也适用于缺少 `plugin` 子命令的 Codex。 |

## 更新已安装的 Skill

把这句话发给已安装 Skill 的智能体：

```text
请从 https://github.com/PyTs1n9/cgit-repo-skill 更新 cgit-repo-skill，沿用现有安装方式和位置。如有本地修改请先提示，完成后告诉我实际更新路径。
```

若通过 `npx skills` 安装，在原项目执行 `npx skills@latest add PyTs1n9/cgit-repo-skill --skill cgit-repo-skill`，选择原宿主和范围。手动复制安装时，先备份本地修改，再更新整个 `skills/cgit-repo-skill/`（含脚本和中英文模板）。打开新会话后调用新版。

## 维护与许可

维护者可在装有 Git、Bash、Node/npm、Pi 和 Claude Code 的环境运行 `bash tests/release.sh`，检查基线采集、报告保护、宿主发现、插件清单和打包资源。

[MIT 许可证](LICENSE)
