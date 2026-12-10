# check-git-repo

**中文** · [English](README.en.md)

## 简介

接手一个陌生仓库时，先弄清三件事：代码在哪、工作区里有没有别人的改动、哪些构建和测试命令有依据。`check-git-repo` 让编码智能体从当前 Git 工作树采集这些信息，并在仓库根目录生成 `tree.md`。报告区分已验证的事实、根据配置做出的推断和仍待确认的事项。

## 安装

准备好 Git、Bash（Windows 可用 Git Bash）和 Node.js。下面按智能体**选一种**安装方式。示例使用 [GitHub](https://github.com/PyTs1n9/cgit-repo-skill)；`git clone` 也可以使用 [Gitee 镜像](https://gitee.com/PyTs1N9/cgit-repo-skill)。

| 智能体 | 如何安装 |
| --- | --- |
| Claude Code | 在目标项目根目录运行 `git clone https://github.com/PyTs1n9/cgit-repo-skill.git .claude/skills/check-git-repo`，再打开 Claude Code。 |
| Codex | 在目标项目根目录运行 `git clone https://github.com/PyTs1n9/cgit-repo-skill.git .agents/skills/check-git-repo`，再打开 Codex。 |
| Pi | 在存放工具的目录运行 `git clone https://github.com/PyTs1n9/cgit-repo-skill.git`，然后执行 `pi install ./cgit-repo-skill`。已有会话输入 `/reload`。 |
| DeepSeek harness | 如果通过 Claude Code 使用 DeepSeek，按 Claude Code 一行安装。如果使用其他 DeepSeek 客户端且它没有 Skill 安装器，按下一行手动加载；模型名称不决定安装目录。 |
| 其他智能体 | 在智能体可读的位置运行 `git clone https://github.com/PyTs1n9/cgit-repo-skill.git check-git-repo`。保留整个目录，记下 `SKILL.md` 的位置。智能体需要有本地文件和终端权限。 |

## 运行

在**要分析的仓库**打开会话，根目录或子目录均可。不要在刚下载的 Skill 目录中启动，除非你想分析 Skill 自身。

| 智能体 | 在会话中输入 |
| --- | --- |
| Claude Code（含使用 DeepSeek 模型时） | `/check-git-repo` |
| Codex | `$check-git-repo` |
| Pi | `/cgit`，或用 `/cgit zh`、`/cgit en` 指定报告语言 |
| 手动加载的 DeepSeek harness 或其他智能体 | `读取 <安装目录>/SKILL.md，以当前工作目录为目标执行 Step1，用中文输出。` 请替换安装目录。 |

首次运行只做基线采集：不在 Git 工作树中就停止；已有 `tree.md` 会保留。需要进一步接手时，再要求“执行 Step2，生成 `project_summary.md`”；完成架构分析后，可要求生成 `repo_handover.md`。

## 为什么做这个 Skill（Why These Skills Exist）

- **找到测试命令，不等于测试通过。** 仓库的 CI 可能定义了测试，但本地缺少依赖。报告会分别记录命令来源、是否执行，以及未执行的原因。
- **接手仓库，不等于接管工作区。** 从 `src/` 启动时，报告仍归到当前仓库根目录；智能体不会为了得到一个“干净基线”而清理未提交的改动。

## 参考

- [Agent Skills 规范](https://agentskills.io/specification)：Skill 的目录结构与 `SKILL.md` 格式。
- [mattpocock/skills](https://github.com/mattpocock/skills)：本 README 按智能体区分安装与调用方式的写法参考。

## 许可证

[MIT](LICENSE)
