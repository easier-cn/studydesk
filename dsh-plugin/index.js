// StudyDesk DSH 插件：DeepSeek/大模型文档转题、题库校验、分支提交与检查更新。
// Host-only bundle；不依赖第三方 npm 包，DSH 包也不在运行时导入。
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { readDocumentText } from "./docx.js";
import {
  TYPE_DEFS,
  normalizeTypes,
  resolveRepoPath,
  validateAndBuild,
  chunkText,
  parseModelJson,
  normalizeQuestions,
  checkCourseWritable,
  writeCourse,
} from "./content.js";
import {
  OFFICIAL_REPOSITORY,
  buildCompareUrl,
  buildGhHead,
  parseGitHubRepo,
  parseRepository,
  sameRepository,
} from "./pr.js";
import { ensureGitHubCli } from "./github-cli.js";

export const inject = ["tools"];

const SYSTEM_PROMPT = [
  "You convert study material into structured question-bank items for StudyDesk.",
  "Only use facts present in the supplied document. Do not invent facts.",
  "Return only a JSON array; no markdown fences, no commentary.",
].join(" ");

function requiredString(args, name) {
  const value = args?.[name];
  if (typeof value !== "string" || value.trim() === "") throw new Error(`缺少参数 ${name}`);
  return value.trim();
}

function optionalString(args, name) {
  const value = args?.[name];
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

function optionalInt(args, name, fallback) {
  if (args?.[name] === undefined) return fallback;
  const value = Number(args[name]);
  if (!Number.isInteger(value)) throw new Error(`${name} 必须是整数`);
  return value;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function git(repo, args, options = {}) {
  try {
    return execFileSync("git", ["-c", "core.quotePath=false", ...args], {
      cwd: repo,
      encoding: "utf8",
      maxBuffer: 16 * 1024 * 1024,
      windowsHide: true,
      ...options,
    }).trim();
  } catch (error) {
    const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
    throw new Error(`git ${args.join(" ")} 失败：${output || error.message}`);
  }
}

function tryGit(repo, args) {
  try {
    return git(repo, args);
  } catch {
    return null;
  }
}

function gh(executable, repo, args) {
  return execFileSync(executable, args, {
    cwd: repo,
    encoding: "utf8",
    maxBuffer: 256 * 1024,
    windowsHide: true,
    timeout: 60000,
    env: { ...process.env, GH_PROMPT_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
}

function resolveBaseRepository(repo, args) {
  const baseRepoArg = optionalString(args, "baseRepo");
  if (baseRepoArg) {
    const parsed = parseRepository(baseRepoArg);
    if (!parsed) throw new Error("baseRepo 应为 owner/repo 或 GitHub 仓库地址");
    return parsed;
  }
  const remotes = (tryGit(repo, ["remote"]) || "").split(/\r?\n/).filter(Boolean);
  const upstreamUrl = remotes.includes("upstream")
    ? tryGit(repo, ["remote", "get-url", "upstream"])
    : null;
  return parseGitHubRepo(upstreamUrl) || parseRepository(OFFICIAL_REPOSITORY);
}

function currentBranch(repo) {
  const branch = git(repo, ["rev-parse", "--abbrev-ref", "HEAD"]);
  if (!branch || branch === "HEAD") throw new Error("当前不在任何分支上");
  return branch;
}

function timestamp() {
  return new Date().toISOString().replace(/\.\d+Z$/, "").replace(/[-:]/g, "").replace("T", "-");
}

function changedCourseId(repo) {
  const status = tryGit(repo, ["status", "--porcelain", "--", "content"]);
  if (!status) return "update";
  for (const line of status.split("\n")) {
    const matched = /content\/banks\/([a-z0-9-]+)\//.exec(line);
    if (matched) return matched[1];
  }
  return "update";
}

function uniqueBranchName(repo, base) {
  let name = base;
  let suffix = 2;
  while (tryGit(repo, ["rev-parse", "--verify", "--quiet", `refs/heads/${name}`]) !== null) {
    name = `${base}-${suffix}`;
    suffix += 1;
  }
  return name;
}

function selectModel(ctx, args) {
  const provider = optionalString(args, "provider");
  const model = optionalString(args, "model");
  if (provider || model) {
    if (!provider || !model) throw new Error("provider 与 model 必须同时提供");
    return { provider, model };
  }
  const defaults = ctx.get("agentDefaultModel");
  if (!defaults) throw new Error("当前 DSH 组合没有 agentDefaultModel；请在参数里提供 provider 与 model");
  const selection = defaults.currentSelection();
  if (!selection?.provider || !selection?.model) throw new Error("无法读取 DSH 默认模型");
  return selection;
}

async function callModel(ctx, selection, prompt, signal, maxTokens) {
  const llm = ctx.get("llm");
  if (!llm) throw new Error("当前 DSH 组合没有 llm 服务");
  let text = "";
  let finish = null;
  for await (const chunk of llm.stream({
    provider: selection.provider,
    model: selection.model,
    ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: [{ type: "text", text: prompt }] }],
    maxTokens,
    temperature: 0.4,
    signal,
  })) {
    if (chunk.type === "text-delta") text += chunk.text;
    else if (chunk.type === "finish") finish = chunk.reason;
  }
  if (finish && finish.kind === "error") {
    throw new Error(`模型调用失败：${finish.failure?.code ?? ""} ${finish.failure?.message ?? ""}`.trim());
  }
  if (finish && finish.kind === "aborted") throw new Error("模型调用已取消");
  if (!text.trim()) throw new Error("模型没有返回文本");
  return text;
}

function buildPrompt({ chunk, kinds, count, documentName }) {
  return [
    "Convert the study material below into StudyDesk question-bank items.",
    `Allowed kinds for this batch: ${kinds.join(", ")}. Generate at most ${count} questions total.`,
    "Use only facts present in the document. Prefer covering the document's key points. Do not duplicate questions.",
    "Each item must match one of these shapes:",
    '- {"kind":"choice","q":"...","o":["option A","option B","option C","option D"],"a":0,"e":"explanation"}',
    '- {"kind":"tf","q":"...","a":true,"e":"explanation"}',
    '- {"kind":"fill","q":"...","a":["accepted answer"],"e":"explanation"}',
    '- {"kind":"calc","q":"...","a":["final answer"],"e":"explanation"}',
    '- {"kind":"essay","q":"...","ref":"reference answer","key":"scoring points"}',
    "Rules: choice has exactly 4 options and a is 0-3; tf a is boolean; fill/calc a is a non-empty array; non-essay items need e; essay needs ref and key; write in the document's language.",
    `Document: ${documentName}`,
    "---",
    chunk,
    "---",
  ].join("\n");
}

async function generateQuestions({ ctx, exec, args, text, kinds, maxQuestions, maxInputChars, documentName }) {
  const selection = selectModel(ctx, args);
  const chunks = chunkText(text, maxInputChars, Math.min(8, maxQuestions));
  const base = Math.floor(maxQuestions / chunks.length);
  const remainder = maxQuestions % chunks.length;
  const byKind = Object.fromEntries(kinds.map((kind) => [kind, []]));
  const warnings = [];
  const seen = new Set();
  const targetTotal = maxQuestions;

  for (let index = 0; index < chunks.length; index += 1) {
    const target = base + (index < remainder ? 1 : 0);
    if (target <= 0) continue;
    let lastError = null;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      const prompt =
        buildPrompt({ chunk: chunks[index], kinds, count: target, documentName }) +
        (lastError ? `\nPrevious output was invalid: ${lastError.message}\nReturn only valid JSON array.` : "");
      try {
        const raw = await callModel(ctx, selection, prompt, exec?.signal, 8192);
        const rawItems = parseModelJson(raw);
        if (!Array.isArray(rawItems)) throw new Error("模型输出不是数组");
        const normalized = normalizeQuestions(rawItems, kinds);
        const validCount = Object.values(normalized.itemsByKind).reduce((sum, items) => sum + items.length, 0);
        if (validCount === 0) {
          throw new Error(
            `没有有效题目${normalized.warnings.length ? `：${normalized.warnings.slice(0, 3).join("；")}` : ""}`
          );
        }
        warnings.push(...normalized.warnings);
        for (const kind of kinds) {
          for (const item of normalized.itemsByKind[kind]) {
            const key = `${kind}|${String(item.q).replace(/\s+/g, " ").trim().toLowerCase()}`;
            if (seen.has(key)) continue;
            seen.add(key);
            byKind[kind].push(item);
          }
        }
        lastError = null;
        break;
      } catch (error) {
        lastError = error;
      }
    }
    if (lastError) throw new Error(`第 ${index + 1}/${chunks.length} 段生成失败：${lastError.message}`);
  }

  let remaining = targetTotal;
  const trimmed = {};
  for (const kind of kinds) {
    const items = byKind[kind].slice(0, Math.max(0, remaining));
    trimmed[kind] = items;
    remaining -= items.length;
  }
  return { itemsByKind: trimmed, warnings, chunkCount: chunks.length };
}

function makeTool({ name, description, properties, required = [], execute }) {
  return {
    name,
    description,
    parameters: {
      type: "object",
      properties,
      required,
    },
    output: {
      schema: {
        type: "object",
        additionalProperties: false,
        properties: {
          ok: { type: "boolean" },
          message: { type: "string" },
        },
        required: ["ok", "message"],
      },
      render: (_args, value) => [{ type: "text", text: String(value.message ?? "") }],
    },
    async execute(args, exec) {
      try {
        const message = await execute(args ?? {}, exec ?? {});
        return { ok: true, message: String(message ?? "") };
      } catch (error) {
        return { ok: false, message: `失败：${error?.message ?? String(error)}` };
      }
    },
  };
}

const repoPathProperty = {
  type: "string",
  description: "StudyDesk 仓库目录；省略时依次用插件配置、STUDYDESK_REPO、当前会话工作目录和进程工作目录中第一个有效仓库。",
};

const importTool = makeTool({
  name: "studydesk_import_document",
  description:
    "Import a study document (.docx/.md/.markdown/.txt) into the StudyDesk repository as a question-bank course using the configured DSH model (usually the configured DeepSeek route). Extracts text, splits it into at most 8 model calls, generates question items, writes content/banks/<courseId>/ and updates content/majors.json, then runs validate/build/test. It does not commit or push; call studydesk_submit_branch afterward. Human review is required; model output may contain mistakes.",
  properties: {
    documentPath: { type: "string", description: "要导入的题目/学习文档路径（绝对路径或相对仓库路径）。" },
    courseId: { type: "string", description: "新课程 id，小写字母/数字/短横线，例如 operating-systems。已有非 pending 课程需 overwrite=true。" },
    majorId: { type: "string", description: "目标专业 id，例如 software-engineering、computer-science、artificial-intelligence、data-science、cyber-security。" },
    courseName: { type: "string", description: "课程中文名；省略时用 courseId。" },
    courseShort: { type: "string", description: "课程简称；省略时用课程名。" },
    edition: { type: "string", description: "版本/范围说明，默认“共创题库”。" },
    intro: { type: "string", description: "课程简介。" },
    color: { type: "string", description: "课程颜色，默认 #2E5A4E。" },
    types: {
      type: "array",
      description: "要生成的题型，默认 [\"fill\",\"choice\",\"tf\",\"essay\"]；可选 fill/choice/tf/calc/essay（也接受 blank 表示 fill）。",
      items: { type: "string" },
    },
    maxQuestions: { type: "integer", description: "题目总数上限，默认 20，范围 1-200。" },
    maxInputChars: { type: "integer", description: "每次模型调用的文档分块字符上限，默认 20000，范围 2000-200000。" },
    overwrite: { type: "boolean", description: "是否覆盖已存在且非 pending 的课程，默认 false。" },
    provider: { type: "string", description: "可选；模型 provider，省略时用 DSH 默认模型。" },
    model: { type: "string", description: "可选；模型 id，省略时用 DSH 默认模型。" },
    repoPath: repoPathProperty,
  },
  required: ["documentPath", "courseId", "majorId"],
  async execute(args, exec) {
    const ctx = exec.ctx;
    const repo = resolveRepoPath({ args, config: exec.config, ctx, exec });
    const documentRaw = requiredString(args, "documentPath");
    const documentPath = path.isAbsolute(documentRaw) ? documentRaw : path.resolve(repo, documentRaw);
    if (!fs.existsSync(documentPath) || !fs.statSync(documentPath).isFile()) {
      throw new Error(`文档不存在：${documentPath}`);
    }
    const courseId = requiredString(args, "courseId");
    if (!/^[a-z0-9][a-z0-9-]*$/.test(courseId)) throw new Error("courseId 只能包含小写字母、数字和短横线");
    const majorId = requiredString(args, "majorId");
    const kinds = normalizeTypes(args.types);
    const maxQuestions = clamp(optionalInt(args, "maxQuestions", 20), 1, 200);
    const maxInputChars = clamp(optionalInt(args, "maxInputChars", 20000), 2000, 200000);
    const overwrite = args.overwrite === true;
    checkCourseWritable({ repo, courseId, majorId, overwrite });
    const text = readDocumentText(documentPath).trim();
    if (!text) throw new Error("文档没有可用文本");
    const generated = await generateQuestions({
      ctx,
      exec,
      args,
      text,
      kinds,
      maxQuestions,
      maxInputChars,
      documentName: path.basename(documentPath),
    });
    const total = Object.values(generated.itemsByKind).reduce((sum, items) => sum + items.length, 0);
    if (!total) throw new Error("模型没有生成任何有效题目");
    const courseName = optionalString(args, "courseName") || courseId;
    const meta = {
      courseId,
      majorId,
      name: courseName,
      short: optionalString(args, "courseShort") || courseName,
      edition: optionalString(args, "edition") || "共创题库",
      intro: optionalString(args, "intro") || `根据 ${path.basename(documentPath)} 生成的课程题库。`,
      color: optionalString(args, "color") || "#2E5A4E",
    };
    const written = writeCourse({
      repo,
      courseId,
      majorId,
      name: meta.name,
      short: meta.short,
      edition: meta.edition,
      intro: meta.intro,
      color: meta.color,
      typeOrder: kinds,
      itemsByKind: generated.itemsByKind,
      overwrite,
    });
    const checks = validateAndBuild(repo);
    const warningText = generated.warnings.length
      ? `\n跳过 ${generated.warnings.length} 个无效项：${generated.warnings.slice(0, 6).join("；")}${generated.warnings.length > 6 ? " …" : ""}`
      : "";
    return [
      `已导入课程 ${courseId}（${majorId}）：${Object.entries(written.counts).map(([k, v]) => `${k}=${v}`).join(" / ")}`,
      `模型调用 ${generated.chunkCount} 段；文件：${written.files.join("、")}`,
      `校验/生成/测试：${Object.keys(checks).join("、")} 全部通过`,
      "尚未提交；下一步调用 studydesk_submit_branch 创建分支并提交。",
    ].join("\n") + warningText;
  },
});

const validateTool = makeTool({
  name: "studydesk_validate",
  description: "Run StudyDesk content validation, regenerate PC/Android content outputs, and run core tests in the repository.",
  properties: { repoPath: repoPathProperty },
  async execute(args, exec) {
    const repo = resolveRepoPath({ args, config: exec.config, ctx: exec.ctx, exec });
    const checks = validateAndBuild(repo);
    return [
      `仓库：${repo}`,
      ...Object.entries(checks).map(([script, output]) => `${script}: ${output.split(/\r?\n/).slice(-1)[0]}`),
      "校验、生成与测试全部通过。",
    ].join("\n");
  },
});

const submitTool = makeTool({
  name: "studydesk_submit_branch",
  description:
    "Validate StudyDesk content, create or use a git branch, commit content/ and the generated PC/Android question-bank outputs, and (by default) push the branch to origin. Use after studydesk_import_document or manual content edits. Never commits unrelated staged files. Requires a configured git remote and credentials for push.",
  properties: {
    repoPath: repoPathProperty,
    branch: { type: "string", description: "目标分支名；省略时若在 main 上则自动生成 content/<course>-<timestamp>，否则沿用当前分支。" },
    message: { type: "string", description: "提交信息；默认 content: update question banks。" },
    push: { type: "boolean", description: "是否推送到 origin，默认 true。" },
  },
  async execute(args, exec) {
    const repo = resolveRepoPath({ args, config: exec.config, ctx: exec.ctx, exec });
    validateAndBuild(repo);
    const paths = ["content", "app/pc/web/banks", "app/android/app/assets/js/catalog.js"];
    const changed = git(repo, ["status", "--porcelain", "--", ...paths]);
    if (!changed) throw new Error("没有可提交的题库改动（content 或生成产物没有变化）");
    const stagedBefore = git(repo, ["diff", "--cached", "--name-only"]).split("\n").filter(Boolean);
    const outside = stagedBefore.filter((file) => !paths.some((prefix) => file === prefix || file.startsWith(`${prefix}/`)));
    if (outside.length) throw new Error(`暂存区已有无关改动，请先处理：${outside.slice(0, 5).join("、")}`);
    const current = currentBranch(repo);
    let branch = optionalString(args, "branch");
    if (!branch) {
      branch = current === "main" || current === "master"
        ? uniqueBranchName(repo, `content/${changedCourseId(repo)}-${timestamp()}`)
        : current;
    }
    if (branch !== current) {
      if (tryGit(repo, ["rev-parse", "--verify", "--quiet", `refs/heads/${branch}`]) !== null) {
        throw new Error(`分支已存在：${branch}`);
      }
      git(repo, ["checkout", "-b", branch]);
    }
    git(repo, ["add", "--", ...paths]);
    const staged = git(repo, ["diff", "--cached", "--name-only", "--", ...paths]);
    if (!staged) throw new Error("暂存区没有题库改动");
    const message = optionalString(args, "message") || "content: update question banks";
    git(repo, ["commit", "-m", message]);
    const commit = git(repo, ["rev-parse", "--short", "HEAD"]);
    const push = args.push !== false;
    let pushMessage = "未推送（push=false）";
    if (push) {
      const remotes = git(repo, ["remote"]).split("\n").filter(Boolean);
      if (!remotes.includes("origin")) throw new Error(`已提交 ${commit}（分支 ${branch}），但仓库没有 origin 远程，无法推送`);
      try {
        git(repo, ["push", "-u", "origin", branch]);
        pushMessage = "已推送 origin";
      } catch (error) {
        throw new Error(`已提交 ${commit}（分支 ${branch}），但推送失败：${error.message}`);
      }
    }
    return [
      `分支：${branch}；提交：${commit}；${pushMessage}`,
      `题目改动文件：${staged.split("\n").length} 个（content 与两端生成产物）`,
      push
        ? "下一步：调用 studydesk_create_pull_request 创建 PR，或打开 GitHub 自行创建。"
        : "下一步：先把分支推送到 origin；推送后可调用 studydesk_create_pull_request 创建 PR。",
    ].join("\n");
  },
});

const pullRequestTool = makeTool({
  name: "studydesk_create_pull_request",
  description:
    "Create or prepare a GitHub pull request for a branch already pushed to origin. Use after studydesk_submit_branch. By default the PR targets easier-cn/studydesk:main, or the repository configured by the upstream remote. If GitHub CLI (gh) is missing, the plugin automatically downloads and installs the official release with SHA-256 verification. If gh is installed and authenticated, the PR is created automatically; otherwise a compare URL is returned for opening the PR form in a browser. This tool does not fork a repository: clone your own fork so origin points to it.",
  properties: {
    repoPath: repoPathProperty,
    branch: {
      type: "string",
      description: "要提交 PR 的分支；省略时使用当前分支。该分支必须已经推送到 origin。",
    },
    baseRepo: {
      type: "string",
      description: "PR 的目标仓库 owner/repo 或 GitHub 地址；省略时使用 upstream 远程，否则使用 easier-cn/studydesk。",
    },
    baseBranch: {
      type: "string",
      description: "PR 的目标分支，默认 main。",
    },
    title: {
      type: "string",
      description: "PR 标题；省略时使用该分支最新提交的标题。",
    },
    body: {
      type: "string",
      description: "PR 说明。建议写清题目来源与授权、课程/专业 ID、是否新课程和验证结果。",
    },
  },
  async execute(args, exec) {
    const repo = resolveRepoPath({ args, config: exec.config, ctx: exec.ctx, exec });
    const originUrl = tryGit(repo, ["remote", "get-url", "origin"]);
    if (!originUrl) throw new Error("仓库没有 origin 远程；请先克隆自己的 Fork。");
    const headRepo = parseGitHubRepo(originUrl);
    if (!headRepo) throw new Error("origin 不是 GitHub 仓库；请把 origin 设置为自己的 Fork。");
    const baseRepo = resolveBaseRepository(repo, args);
    const baseBranch = optionalString(args, "baseBranch") || "main";
    const branch = optionalString(args, "branch") || currentBranch(repo);
    if (sameRepository(headRepo, baseRepo) && branch === baseBranch) {
      throw new Error("不能在同一个仓库的同一分支上创建 PR");
    }
    if (tryGit(repo, ["rev-parse", "--verify", "--quiet", `refs/heads/${branch}`]) === null) {
      throw new Error(`本地不存在分支：${branch}`);
    }
    const remote = tryGit(repo, ["rev-parse", "--verify", "--quiet", `refs/remotes/origin/${branch}`]);
    if (!remote) {
      throw new Error(`origin 还没有分支 ${branch}；请先调用 studydesk_submit_branch 并保持 push=true。`);
    }
    const local = tryGit(repo, ["rev-parse", "--verify", "--quiet", `refs/heads/${branch}`]);
    if (local !== remote) {
      throw new Error(`本地分支 ${branch} 与 origin/${branch} 不一致；请先推送最新提交。`);
    }
    const title =
      optionalString(args, "title") ||
      tryGit(repo, ["log", "-1", "--format=%s", branch]) ||
      "StudyDesk content update";
    const body =
      optionalString(args, "body") ||
      [
        "本 PR 由 StudyDesk DSH 插件创建。",
        "",
        "- 题目来源与授权：",
        "- 课程 / 专业：",
        "- 是否新课程：",
        "- 验证：node tools/validate-content.mjs / node tools/build-content.mjs / node tools/test-content.mjs",
      ].join("\n");
    const compareUrl = buildCompareUrl({ baseRepo, baseBranch, headRepo, branch });
    let ghInfo;
    try {
      ghInfo = await ensureGitHubCli();
    } catch (error) {
      return [
        `未自动创建 PR：自动安装 GitHub CLI 失败：${error?.message ?? String(error)}`,
        `PR 链接：${compareUrl}`,
        "打开链接确认 base / compare 分支后点击 Create pull request。",
      ].join("\n");
    }
    const installedNote = ghInfo.installed
      ? `已自动安装 GitHub CLI（${ghInfo.version}）。\n`
      : "";
    try {
      const output = gh(ghInfo.path, repo, [
        "pr",
        "create",
        "--repo",
        `${baseRepo.owner}/${baseRepo.repo}`,
        "--base",
        baseBranch,
        "--head",
        buildGhHead({ baseRepo, headRepo, branch }),
        "--title",
        title,
        "--body",
        body,
      ]);
      const createdUrl = output.match(/https:\/\/github\.com\/[^\s]+\/pull\/\d+/)?.[0];
      return [
        `${installedNote}${createdUrl ? `PR 已创建：${createdUrl}` : `PR 已创建。\n${output}`}`,
        `分支：${headRepo.owner}/${headRepo.repo}:${branch} → ${baseRepo.owner}/${baseRepo.repo}:${baseBranch}`,
      ].join("\n");
    } catch (error) {
      const output = `${error?.stdout ?? ""}${error?.stderr ?? ""}`.trim();
      const existingUrl = output.match(/https:\/\/github\.com\/[^\s]+\/pull\/\d+/)?.[0];
      if (existingUrl) {
        return [
          `PR 已存在：${existingUrl}`,
          `分支：${headRepo.owner}/${headRepo.repo}:${branch} → ${baseRepo.owner}/${baseRepo.repo}:${baseBranch}`,
        ].join("\n");
      }
      const authMissing = /auth login|GH_TOKEN|not logged/i.test(output);
      const detail = authMissing
        ? ghInfo.installed
          ? `已自动安装 GitHub CLI（${ghInfo.version}），但尚未登录`
          : "GitHub CLI 已安装，但尚未登录"
        : `GitHub CLI 创建失败：${output || error?.message || String(error)}`;
      return [
        `未自动创建 PR：${detail.split(/\r?\n/).slice(0, 3).join(" ")}`,
        ...(authMissing
          ? [`请先运行 gh auth login 完成一次登录（或执行：${ghInfo.path} auth login）。`]
          : []),
        `PR 链接：${compareUrl}`,
        "打开链接确认 base / compare 分支后点击 Create pull request。",
      ].filter(Boolean).join("\n");
    }
  },
});

const checkTool = makeTool({
  name: "studydesk_check_updates",
  description:
    "Fetch all remotes and report the current StudyDesk branch, ahead/behind state, and remote branches that may contain new question-bank updates. Read-only apart from git fetch.",
  properties: { repoPath: repoPathProperty },
  async execute(args, exec) {
    const repo = resolveRepoPath({ args, config: exec.config, ctx: exec.ctx, exec });
    git(repo, ["fetch", "--all", "--prune"]);
    const branch = currentBranch(repo);
    let divergence = "无 origin 对应分支";
    const counts = tryGit(repo, ["rev-list", "--left-right", "--count", `HEAD...origin/${branch}`]);
    if (counts) {
      const [ahead, behind] = counts.split(/\s+/);
      divergence = `本地领先 ${ahead}，落后 ${behind}`;
    }
    const refs = git(repo, ["for-each-ref", "--format=%(refname:short)|%(objectname:short)|%(subject)", "refs/remotes/origin"])
      .split("\n")
      .filter((line) => {
        if (!line) return false;
        const name = line.split("|")[0];
        return name !== "origin" && name !== "origin/HEAD";
      });
    const dirty = git(repo, ["status", "--porcelain"]).split("\n").filter(Boolean).length;
    return [
      `仓库：${repo}`,
      `当前分支：${branch}（${divergence}）；未提交文件：${dirty} 个`,
      `远端分支（最多显示 30 个）：`,
      ...refs.slice(0, 30).map((line) => `- ${line.replace(/\|/g, " | ")}`),
      refs.length > 30 ? `…还有 ${refs.length - 30} 个` : "",
      "需要更新时调用 studydesk_pull_updates（可指定 branch，下载并切换到该远端分支）。",
    ].filter(Boolean).join("\n");
  },
});

const pullTool = makeTool({
  name: "studydesk_pull_updates",
  description:
    "Fetch and apply remote StudyDesk updates to the local repository, then regenerate content. By default fast-forwards the current branch from origin. With branch, checks out that remote branch (resetting the local branch name) after verifying a clean working tree. Refuses to overwrite uncommitted changes.",
  properties: {
    repoPath: repoPathProperty,
    branch: { type: "string", description: "要下载/切换的远端分支名；省略时更新当前分支。" },
  },
  async execute(args, exec) {
    const repo = resolveRepoPath({ args, config: exec.config, ctx: exec.ctx, exec });
    const dirty = git(repo, ["status", "--porcelain"]);
    if (dirty) throw new Error("工作区有未提交改动；请先提交或暂存，再拉取更新。");
    git(repo, ["fetch", "--all", "--prune"]);
    const current = currentBranch(repo);
    const target = optionalString(args, "branch");
    if (!target) {
      git(repo, ["merge", "--ff-only", `origin/${current}`]);
    } else {
      const remoteRef = tryGit(repo, ["rev-parse", "--verify", "--quiet", `refs/remotes/origin/${target}`]);
      if (!remoteRef) throw new Error(`远端不存在分支 origin/${target}`);
      if (target !== current) git(repo, ["checkout", "-B", target, `origin/${target}`]);
      else git(repo, ["merge", "--ff-only", `origin/${target}`]);
    }
    const checks = validateAndBuild(repo);
    const after = git(repo, ["status", "--porcelain"]);
    const finalBranch = currentBranch(repo);
    return [
      `已更新到 ${finalBranch}（${git(repo, ["rev-parse", "--short", "HEAD"])}）`,
      `内容校验/生成/测试：通过`,
      after ? `注意：更新后工作区仍有未提交改动：${after.split("\n").slice(0, 5).join("、")}` : "工作区干净。",
    ].join("\n");
  },
});

export function apply(ctx, config) {
  const tools = [importTool, validateTool, submitTool, pullRequestTool, checkTool, pullTool].map((definition) => ({
    ...definition,
    async execute(args, exec) {
      // 给 execute 提供插件配置与 Cordis 上下文，不进入模型可见 schema。
      return definition.execute(args, { ...exec, ctx, config: config ?? {} });
    },
  }));
  for (const tool of tools) {
    if (typeof ctx.effect === "function") ctx.effect(() => ctx.tools.register(tool));
    else ctx.tools.register(tool);
  }
}
