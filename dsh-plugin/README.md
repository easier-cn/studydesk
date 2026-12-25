# StudyDesk DSH 插件

DeepSeek Harness（DSH）插件：用当前配置的大模型把学习文档转成学习台题库，校验后提交 GitHub 分支、创建 PR（必要时自动安装 GitHub CLI），并检查/拉取远端更新。

## 安装

在 DSH 中把本目录作为本地插件安装（插件面板的“添加插件/安装本地目录”，或由插件管理器以本地目录为目标安装）。插件包名为 `studydesk-dsh-plugin`。

## 使用

把 DSH 会话开在 `studydesk` 仓库目录，或在调用工具时传 `repoPath`。普通贡献者推荐使用 Fork + PR：

1. 在 GitHub 上 Fork 官方仓库，克隆自己的 Fork；`origin` 应指向你的 Fork。请把 DSH 工作区开在这个 Fork 目录。
2. `studydesk_import_document`：提供题目文档、课程 id（如 `operating-systems`）、专业 id（如 `computer-science`）；生成后检查题目质量。
3. `studydesk_submit_branch`：创建 `content/<course>-<时间>` 分支，提交 `content/` 与两端生成产物，并推送到 `origin`（你的 Fork）。
4. `studydesk_create_pull_request`：把已推送的分支提交 PR。默认目标仓库是 `easier-cn/studydesk`，默认目标分支是 `main`；如果仓库配置了 `upstream` 远程，则优先用该远程。
   - 插件会自动查找 `gh`；未安装时从 GitHub 官方 Release 下载最新版本，校验 SHA-256 后安装到用户目录。Windows 还会把安装目录加入用户 PATH。
   - 本机安装了 GitHub CLI 且已登录（`gh auth login`）时，自动创建 PR；
   - 未安装成功或未登录时返回 GitHub compare 链接，打开浏览器确认后点击创建。插件不会自动完成 GitHub 登录。
5. 维护者审核合并 PR。
6. `studydesk_check_updates` / `studydesk_pull_updates`：检查并拉取 `origin` 的更新（可下载并切换到指定分支）。

## 配置

- 仓库路径优先级：工具参数 `repoPath` > 插件配置 `repoPath` > 环境变量 `STUDYDESK_REPO` > 当前会话工作区 > 进程工作目录。若插件配置里已写死旧路径，它会覆盖当前工作区；使用 Fork 时请显式传 `repoPath`，或更新插件配置。
- 模型：默认用 DSH 默认模型；可在调用时提供 `provider`/`model`。API Key 由 DSH 的模型配置管理，不写入插件或仓库。
- git：提交/推送使用本机 git 身份与凭据；仓库需配置 `origin` 远程。Fork 流程中 `origin` 必须是你的 Fork；没有写权限的官方仓库无法直接推送。
- GitHub CLI：无需手动安装。首次调用 `studydesk_create_pull_request` 且找不到 `gh` 时，插件会自动下载并安装官方版本；首次使用前仍需完成一次 `gh auth login`。如果宿主无法访问 GitHub Release，会自动退回到手动 PR 链接。

详细工具与限制见 `docs/DETAIL.md`。
