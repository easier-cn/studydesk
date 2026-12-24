# StudyDesk DSH 插件

DeepSeek Harness（DSH）插件：用当前配置的大模型把学习文档转成学习台题库，校验后提交 GitHub 分支，并检查/拉取远端更新。

## 安装

在 DSH 中把本目录作为本地插件安装（插件面板的“添加插件/安装本地目录”，或由插件管理器以本地目录为目标安装）。插件包名为 `studydesk-dsh-plugin`。

## 使用

把 DSH 会话开在 `studydesk` 仓库目录，或在调用工具时传 `repoPath`。典型流程：

1. `studydesk_import_document`：提供题目文档、课程 id（如 `operating-systems`）、专业 id（如 `computer-science`）；生成后检查题目质量。
2. `studydesk_submit_branch`：创建 `content/<course>-<时间>` 分支，提交 `content/` 与两端生成产物并推送。
3. 维护者/自动化扫描分支并合并。
4. `studydesk_check_updates` / `studydesk_pull_updates`：检查并拉取远端更新（可下载并切换到指定分支）。

## 配置

- 仓库路径：工具参数 `repoPath`、插件配置 `repoPath`、环境变量 `STUDYDESK_REPO`、会话工作目录，任一命中即可。
- 模型：默认用 DSH 默认模型；可在调用时提供 `provider`/`model`。API Key 由 DSH 的模型配置管理，不写入插件或仓库。
- git：提交/推送使用本机 git 身份与凭据；仓库需配置 `origin` 远程。

详细工具与限制见 `docs/DETAIL.md`。
