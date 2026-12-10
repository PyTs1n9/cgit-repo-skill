# cgit-repo-skill

**中文** · [English](README.en.md)

## 简介

接手一个陌生仓库时，先弄清三件事：代码在哪、工作区里有没有别人的改动、哪些构建和测试命令有依据。`cgit-repo-skill` 让编码智能体从当前 Git 工作树采集这些信息，并在仓库根目录生成 `tree.md`。报告区分已验证的事实、根据配置做出的推断和仍待确认的事项。

## 安装

需要 Git、Bash（Windows 可用 Git Bash）和 Node.js。按智能体选择一条命令，无需手动克隆仓库或选择 Skill 目录。

| 智能体 | 安装命令 |
| --- | --- |
| Claude Code | `npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a claude-code --copy -y` |
| Codex | `npx --yes skills@latest add PyTs1n9/cgit-repo-skill -a codex --copy -y` |
| Pi | `pi install git:github.com/PyTs1n9/cgit-repo-skill` |
| DeepSeek harness | 若通过 Claude Code 使用 DeepSeek，使用 Claude Code 的命令；其他客户端按实际宿主选择。 |
| 其他智能体 | `npx skills@latest add PyTs1n9/cgit-repo-skill`，按提示选择支持的宿主。 |

`npx` 命令默认安装到当前项目，请在目标项目根目录执行；加 `-g` 可安装到用户级目录。Pi 命令默认安装到用户配置，并一起注册 `/cgit`。安装后重新打开智能体会话；Pi 中也可输入 `/reload`。

## 运行

在**要分析的仓库**打开会话，根目录或子目录均可。

| 智能体 | 在会话中输入 |
| --- | --- |
| Claude Code（含使用 DeepSeek 模型时） | `/cgit-repo-skill` |
| Codex | `$cgit-repo-skill` |
| Pi | `/cgit`，或用 `/cgit zh`、`/cgit en` 指定报告语言 |
| 其他支持 Skill 的宿主 | 使用宿主的 Skill 选择器选择 `cgit-repo-skill`。 |

首次运行只做基线采集：不在 Git 工作树中就停止；已有 `tree.md` 会保留。需要进一步接手时，再要求“执行 Step2，生成 `project_summary.md`”；完成架构分析后，可要求生成 `repo_handover.md`。

## 为什么做这个 Skill（Why These Skills Exist）

- **找到测试命令，不等于测试通过。** 仓库的 CI 可能定义了测试，但本地缺少依赖。报告会分别记录命令来源、是否执行，以及未执行的原因。
- **接手仓库，不等于接管工作区。** 从 `src/` 启动时，报告仍归到当前仓库根目录；智能体不会为了得到一个“干净基线”而清理未提交的改动。

## 参考

- [Agent Skills 规范](https://agentskills.io/specification)：Skill 的目录结构与 `SKILL.md` 格式。
- [mattpocock/skills](https://github.com/mattpocock/skills)：本 README 按智能体区分安装与调用方式的写法参考。

## 许可证

[MIT](LICENSE)
