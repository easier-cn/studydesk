# 参与共建

## 先读

- [CO-CREATION.md](CO-CREATION.md)：上传题库必须开源，修改必须回提官方仓库。
- [docs/题库格式.md](docs/题库格式.md)：`content/` 的目录结构与字段。
- [LICENSE](LICENSE) / [LICENSE-CONTENT](LICENSE-CONTENT)：代码 MIT，题库内容 CC BY-SA 4.0。

## 推荐方式：DSH 题库插件

DSH（DeepSeek Harness）插件会自动完成：

1. 读取题目文档，调用当前配置的大模型 API 生成题库；
2. 校验题库结构与专业/课程归属；
3. 生成 PC 与 Android 需要的题库产物；
4. 创建工作分支、提交并推送到 GitHub。
5. 在 Fork 工作流中创建 PR；缺少 GitHub CLI 时插件会自动安装，首次使用前需要完成一次 `gh auth login`。

插件目录在 `dsh-plugin/`，安装和配置见该目录 README。**不要把 API Key、签名口令或个人绝对路径写进仓库。**

## 手动贡献

```powershell
# 1. 修改 content/majors.json 或 content/banks/<course>/
# 2. 校验内容
node tools/validate-content.mjs
# 3. 生成两端题库产物（必须一起提交）
node tools/build-content.mjs
# 4. 跑核心测试
node tools/test-content.mjs
```

> `app/pc/web/banks/` 与 `app/android/app/assets/js/catalog.js` 是生成物，不要手改；改 `content/` 后运行 `node tools/build-content.mjs`。

## 分支与 PR

- 从 `main` 开分支：
  - 题库内容：`content/<course-id>-<topic>`
  - 功能/修复：`feat/<topic>`、`fix/<topic>`
- 一次只做一件事；题库 PR 不要顺带改界面。
- PR 说明里写清：题目来源与授权、课程/专业 ID、是否为新课程、验证命令结果。
- 界面、交互、构建和发布流程的改动，先开 Issue 描述，由维护者确认后再实现并合并。
- 遵循 [CO-CREATION.md](CO-CREATION.md)：不得提交私有题库；基于本项目的题库修改必须回提。

## 题目内容规范

- 题型键：`blank`、`choice`、`tf`、`calc`、`essay`。
- 每道题必须包含 `q`；`choice` 必须有 4 个选项 `o` 和 0–3 的 `a`；`tf` 的 `a` 为布尔值；`fill`/`calc` 的 `a` 为非空字符串数组；`essay` 必须有 `ref` 与 `key`；非简答题必须有解析 `e`。
- 一个课程只放自己的题目文件，并在 `meta.js` 的 `files` 中按顺序登记；目录名、`meta.id`、`window.STUDY_BANKS` 的键必须一致。
- 新课程必须同时加入 `content/majors.json` 对应专业的 `courses`。

## 验证

CI 会运行：

```powershell
node tools/validate-content.mjs
node tools/build-content.mjs
node tools/test-content.mjs
```

提交前请确保 `git diff` 中包含重新生成的两端题库产物。
