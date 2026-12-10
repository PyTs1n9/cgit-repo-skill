# check-git-repo

用 `/cgit` 在本地 Git 工作树采集开发基线。需要 Pi、Git、Node.js 和 Bash（Windows 可用 Git Bash）。

## 安装与使用

例如，从源码目录的上一级安装整个 Pi 包，而不是单独复制 `SKILL.md`：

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

`prompts/cgit.md` 是唯一注册的提示词命令，负责转交请求。`SKILL.md` 定义入口、语言和阶段规则；`scripts/repo-root.sh` 执行只读 Git 检查。`prompts/check-git-repo-{zh,en}.md` 只维护各阶段的检查清单与输出格式，不注册为命令。入口、语言、阶段选择和报告写入策略只改 `SKILL.md`；检查清单变更则同步更新两种语言。

运行 `bash tests/acceptance.sh` 验证入口、报告落点及已有文件/符号链接保护（Windows 测试需要能创建原生符号链接）。运行 `bash tests/pi-discovery.sh` 在隔离配置下检查 Pi 实际加载的命令。两项测试均不调用模型，不代表完整 Step1 分析已经执行。报告通过同文件系统硬链接发布；不支持硬链接时会报错，不降级为覆盖写入。
