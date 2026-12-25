# 学习台题库共创 · 插件的功能与边界

## 工具

| 工具 | 作用 |
| --- | --- |
| `studydesk_import_document` | 读取 `.docx` / `.md` / `.txt`，调用 DSH 默认模型（通常是 DeepSeek 路由）生成题目，写入 `content/banks/<courseId>/`，更新 `content/majors.json`，运行校验、生成与测试；不自动提交。 |
| `studydesk_validate` | 对仓库运行内容校验、两端内容生成和核心测试。 |
| `studydesk_submit_branch` | 校验后把 `content/` 与两端生成产物提交到分支，默认推送到 `origin`。 |
| `studydesk_create_pull_request` | 为已推送到 `origin` 的分支创建 PR；缺失时自动安装 GitHub CLI，有已登录的 `gh` 时自动创建，否则返回 GitHub compare 链接。 |
| `studydesk_check_updates` | 拉取远端信息，显示当前分支、领先/落后状态和远端分支列表。 |
| `studydesk_pull_updates` | 工作区干净时拉取当前分支，或下载并切换到指定远端分支，然后重新生成内容。 |

## 仓库路径

工具优先按以下顺序寻找仓库：

1. 工具参数 `repoPath`
2. 插件配置 `repoPath`
3. 环境变量 `STUDYDESK_REPO`
4. 当前 DSH 会话工作目录
5. 进程工作目录

找到第一个包含 `content/majors.json` 与 `tools/build-content.mjs` 的目录。把 DSH 会话开在 `studydesk` 仓库目录即可自动识别；否则在调用时传 `repoPath`。注意插件配置中的 `repoPath` 优先于会话工作目录，使用 Fork 时请显式传参或更新配置。

## Fork + PR

1. 在 GitHub 上 Fork 官方仓库并克隆自己的 Fork，把 `origin` 保留为自己的 Fork。
2. 把 DSH 工作区设为 Fork 目录，调用 `studydesk_import_document`。
3. 调用 `studydesk_submit_branch`，分支会推送到 `origin`（Fork）。
4. 调用 `studydesk_create_pull_request`：
   - 默认目标仓库为 `easier-cn/studydesk`，默认目标分支为 `main`；可通过 `baseRepo`、`baseBranch` 覆盖。
   - 插件会先查找 `gh`；未安装时自动从 GitHub 官方 Release 下载最新版，校验 SHA-256 后安装到用户目录。
   - 有已登录的 GitHub CLI（`gh`）时自动创建 PR；没有登录或安装失败时返回 compare 链接，手动确认后创建。

插件不会自动 Fork，也不会自动合并 PR。

## 模型

使用 DSH 的默认模型路由（由 `agentDefaultModel` 提供）；也可以在工具调用里显式传 `provider` 与 `model`。**插件不保存 API Key**，密钥由 DSH 已有的模型配置管理。

## 限制

- 只支持 `.docx`、`.md`、`.txt`；PDF 和旧版 `.doc` 需要先转换。
- 长文档最多拆成 8 段调用模型；`maxInputChars` 控制分块大小，`maxQuestions` 限制总题数。
- 模型可能生成错误或重复内容；插件会做结构校验并跳过无效项，但**必须人工复核**后再合并。
- 导入会直接改写当前工作区的 `content/`，不创建分支；`studydesk_submit_branch` 才创建/使用分支并提交。
- 推送需要本机 git 已配置 `origin` 与凭据；失败时本地提交会保留，错误会返回。
- PR 创建需要分支已推送到 `origin`；`gh` 未安装或未登录时会返回手动创建链接。
- GitHub CLI 自动安装需要访问 GitHub Release，并依赖 PowerShell（Windows）或 unzip/tar（macOS/Linux）；自动安装不会自动登录 GitHub。
- 不重建 PC exe / Android APK；拉取或导入后需要按仓库说明重新打包，才能在安装包里看到新题库。

## 共创要求

提交前请阅读仓库的 `CO-CREATION.md`：上传题库必须开源（CC BY-SA 4.0），修改必须回提官方仓库；不要提交私有题库或未获授权的内容。
