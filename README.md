# check-git-repo

面向本地 Git 仓库的 Agent Skill：检查工作树、采集开发基线，并在仓库根目录生成 `tree.md`。本项目在 Pi 中开发，但核心工作流不依赖 Pi。宿主需要能读取 Skill 文件、从目标目录执行 Git、Bash 和 Node.js，并获准写入报告。Windows 可用 Git Bash。

## 安装与使用

### Codex 及其他支持 Agent Skills 的宿主

保留完整目录，不要只复制 `SKILL.md`。例如，在目标项目根目录执行以下命令，可安装为 Codex 的项目级 Skill（面向团队共享时可将该目录纳入版本管理）：

```bash
git clone https://github.com/PyTs1n9/cgit-repo-skill.git .agents/skills/check-git-repo
```

重新打开目标项目的 Codex 会话，选择 `$check-git-repo`，或要求“使用 check-git-repo 检查当前仓库，输出中文”。也可从 [Gitee 镜像](https://gitee.com/PyTs1N9/cgit-repo-skill) 克隆。其他宿主的 Skill 搜索目录和调用语法可能不同，请按其约定安装。

### 没有 Skill 发现机制的宿主

对于使用 DeepSeek 等模型的 agent harness，能否执行 Skill 取决于**宿主工具**，而不是模型名称。将本仓库克隆到宿主可读的位置，在目标 Git 项目中打开会话，明确要求：“读取我指定的 `check-git-repo/SKILL.md`，以当前工作目录为目标，从入口检查开始执行 Step1。” 将提示中的路径替换为实际安装位置。没有本地文件或命令执行能力的纯聊天界面不能直接运行此流程。

### Pi：可选的 `/cgit` 快捷命令

从源码目录的上一级安装整个 Pi 包：

```bash
pi install ./cgit-repo-skill
```

在**目标仓库**的根目录或任一工作树子目录启动 `pi`。已打开的会话先执行 `/reload`。在 Pi 中输入：

| 命令 | 模板语言 | 执行范围 |
| --- | --- | --- |
| `/cgit` | 沿用对话语言，无法判断时中文 | 仅 Step1 |
| `/cgit zh` | 中文 | 仅 Step1 |
| `/cgit en` | 英文 | 仅 Step1 |

入口先验证工作树。不是工作树或无法验证时，提示原因并停止，不搜索其他仓库，不生成文件。通过后，按所选模板检查 Git 状态、项目结构和构建测试基线，报告仓库根目录的 `tree.md` 状态。已有文件不会被静默覆盖。需要摘要、架构分析或交接报告时，再明确要求执行相应阶段。

## 维护与验收

在 Pi 中，`prompts/cgit.md` 是唯一注册的提示词命令，负责转交请求。`SKILL.md` 定义入口、语言和阶段规则；`scripts/repo-root.sh` 执行只读 Git 检查。`prompts/check-git-repo-{zh,en}.md` 只维护各阶段的检查清单与输出格式，不注册为命令。入口、语言、阶段选择和报告写入策略只改 `SKILL.md`；检查清单变更则同步更新两种语言。

运行 `bash tests/acceptance.sh` 验证入口、报告落点及已有文件/符号链接保护（Windows 测试需要能创建原生符号链接）。运行 `bash tests/pi-discovery.sh` 在隔离配置下检查 Pi 实际加载的命令。两项测试均不调用模型，不代表完整 Step1 分析已经执行。报告通过同文件系统硬链接发布；不支持硬链接时会报错，不降级为覆盖写入。

## 许可证

本项目使用 [MIT 许可证](LICENSE)。
