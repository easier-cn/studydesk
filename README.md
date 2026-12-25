# 学习台 StudyDesk

一个离线、可插件化扩展题库的学习刷题工具：PC 端（WinForms + WebView2）与 Android 端（WebView）共用同一套题库内容，支持“专业 → 课程 → 题型”选择与分组练习。

> **共创原则**：题库必须开源；基于本项目的题库修改必须回提官方仓库。详见 [CO-CREATION.md](CO-CREATION.md)。
> 代码 MIT（[LICENSE](LICENSE)），题库与文档内容 CC BY-SA 4.0（[LICENSE-CONTENT](LICENSE-CONTENT)）。

## 目前有什么

- **专业/课程选择**：内置 6 个专业、7 个课程位；当前可用题库为「计算机科学概论」400 题（填空 100 / 单选 140 / 判断 70 / 计算 50 / 简答 40，题目、选项、答案与解析均为英文）、「数学分析」179 题（9 套真题 + 3 套模拟，5 种题型）与「英语四级真题」161 题（2024 年 12 月—2025 年 12 月 7 套，不含听力；信息匹配按整套合并）。「英语四级真题」已作为公共课程加入全部 6 个专业，其余 4 门专业课程为待接入占位。
- **离线公式渲染**：PC 与 Android 都内置离线 KaTeX，题库里 `$...$` / `$$...$$` 的数学公式会在题干、解析与答案中排版显示。
- **题库统一来源**：`content/` 是唯一来源，`tools/build-content.mjs` 生成 PC 与 Android 两端所需的题库文件。
- **插件化题库格式**：每个课程是一个独立目录与 `meta.js`，入口约定见 [docs/题库格式.md](docs/题库格式.md)。
- **离线优先**：PC 端数据在 WebView2 本地存储，Android 端在 WebView 本地存储；不联网也能答题。
- **DSH 插件**：`dsh-plugin/` 提供 DeepSeek/大模型文档转题、校验、GitHub 分支/PR 提交与检查更新；缺少 GitHub CLI 时会自动安装（当前 v0.2.0，安装与用法见该目录 README）。
- **当前发布**：`releases/学习台-v1.3-win64.zip`（PC）与 `releases/学习台-手机版-v1.5.zip`（Android）；已包含英语四级真题、数学分析题库与离线 KaTeX。

## 仓库结构

```text
app/pc/                 PC 宿主（WinForms + WebView2）与前端
app/android/            Android 工程与前端
content/                题库内容（majors.json + banks/<course>/）
tools/                  内容校验、生成、测试与本地预览脚本
dsh-plugin/             DSH 专用题库共创插件
docs/                   题库格式、维护说明与使用说明
releases/               发布产物
```

## 本地预览与校验

需要 Node.js 20+（无需安装依赖）。

```powershell
node tools/validate-content.mjs   # 校验专业/课程/题目格式
node tools/build-content.mjs      # 生成 PC 与 Android 题库产物
node tools/test-content.mjs       # 核心逻辑测试
```

预览：

```powershell
node tools/dev-server.mjs app/pc/web 8787              # PC 前端：http://127.0.0.1:8787/
node tools/dev-server.mjs app/android/app/assets 8788  # 手机前端：http://127.0.0.1:8788/
```

## 打包

- **PC**：`cd app\pc` 后运行 `.\build.ps1`（需要 .NET 10 SDK；构建前会自动运行 `node tools/build-content.mjs`）。
- **Android**：`cd app\android` 后传入签名参数运行 `.\build.ps1`（需要 Android SDK、JDK 与 keystore；口令不写入仓库）：

```powershell
$env:FOCS_KEYSTORE = "<keystore 路径>"
$env:FOCS_KEYSTORE_PASS = "<签名口令>"
$env:FOCS_KEY_ALIAS = "<密钥别名>"
.\build.ps1
```

## 如何贡献题库

1. 阅读 [CO-CREATION.md](CO-CREATION.md) 与 [docs/题库格式.md](docs/题库格式.md)。
2. 用 DSH 题库插件导入文档，或手动编辑 `content/`。
3. 运行校验、生成、测试命令。
4. 从 `main` 开分支，提交分支/PR；自动化流程会扫描分支并在审核后合并。

详细步骤见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可与协议

- 代码：[MIT](LICENSE)
- 题库与文档内容：[CC BY-SA 4.0](LICENSE-CONTENT)
- 共创规则：[CO-CREATION.md](CO-CREATION.md)

题目仅用于学习练习，不保证与任何官方考试答案完全一致。
