// StudyDesk 内容写入、校验与题型规范化。只用 Node.js 内置模块。
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

export const TYPE_DEFS = {
  fill: { key: "blank", name: "填空题", badge: "填", kind: "fill", hint: "每题一个空，答案在交卷后给出" },
  choice: { key: "choice", name: "单项选择题", badge: "选", kind: "choice", hint: "四个选项选一个最佳答案" },
  tf: { key: "tf", name: "判断题", badge: "判", kind: "tf", hint: "判断说法是否正确" },
  calc: { key: "calc", name: "计算题", badge: "算", kind: "calc", hint: "只填最终结果" },
  essay: { key: "essay", name: "简答题", badge: "答", kind: "essay", hint: "交卷后对照参考答案自评" },
};

export function normalizeTypes(types) {
  if (types === undefined) return ["fill", "choice", "tf", "essay"];
  if (!Array.isArray(types) || !types.length) throw new Error("types 应为非空数组：fill / choice / tf / calc / essay");
  const out = [];
  for (const raw of types) {
    const text = String(raw).toLowerCase();
    const kind = text === "blank" ? "fill" : text;
    if (!TYPE_DEFS[kind]) throw new Error(`不支持的题型：${raw}`);
    if (!out.includes(kind)) out.push(kind);
  }
  return out;
}

export function isStudyRepo(dir) {
  return fs.existsSync(path.join(dir, "content", "majors.json")) && fs.existsSync(path.join(dir, "tools", "build-content.mjs"));
}

export function resolveRepoPath({ args, config, ctx, exec }) {
  const candidates = [];
  const push = (value) => {
    if (typeof value === "string" && value.trim()) candidates.push(value.trim());
  };
  push(args?.repoPath);
  push(config?.repoPath);
  push(process.env.STUDYDESK_REPO);
  try {
    const wd = ctx?.get?.("workingDirectory");
    if (wd && exec?.agent?.session) push(wd.get(exec.agent.session));
    if (wd?.defaultDirectory) push(wd.defaultDirectory);
  } catch {}
  push(process.cwd());
  for (const candidate of candidates) {
    const abs = path.resolve(candidate);
    if (isStudyRepo(abs)) return abs;
  }
  throw new Error(
    `找不到 StudyDesk 仓库（需要 content/majors.json 与 tools/build-content.mjs）。尝试过：${candidates.join("、") || "无"}。` +
      "请传 repoPath，或在插件配置里设置 repoPath，或把 DSH 会话开在 studydesk 仓库目录。"
  );
}

export function runNode(repo, scriptRel, argv = []) {
  try {
    return execFileSync(process.execPath, [path.join(repo, scriptRel), ...argv], {
      cwd: repo,
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
      windowsHide: true,
    });
  } catch (error) {
    const output = `${error.stdout ?? ""}${error.stderr ?? ""}`.trim();
    throw new Error(`${scriptRel} 失败：${output || error.message}`);
  }
}

export function validateAndBuild(repo) {
  const result = {};
  for (const script of ["tools/validate-content.mjs", "tools/build-content.mjs", "tools/test-content.mjs"]) {
    result[script] = runNode(repo, script).trim();
  }
  return result;
}

export function chunkText(text, maxChars = 20000, maxChunks = 8) {
  const normalized = String(text).replace(/\r\n?/g, "\n").trim();
  const parts = normalized.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);
  const build = (limit) => {
    const chunks = [];
    let current = "";
    const flush = () => {
      if (current) {
        chunks.push(current);
        current = "";
      }
    };
    for (const part of parts) {
      let rest = part;
      while (rest.length > limit) {
        let cut = rest.lastIndexOf("\n", limit);
        if (cut < Math.floor(limit * 0.5)) cut = limit;
        const piece = rest.slice(0, cut).trim();
        rest = rest.slice(cut).trim();
        flush();
        if (piece) chunks.push(piece);
      }
      if (!rest) continue;
      if (current && current.length + 2 + rest.length > limit) {
        chunks.push(current);
        current = rest;
      } else {
        current = current ? `${current}\n\n${rest}` : rest;
      }
    }
    flush();
    return chunks;
  };
  let chunks = build(maxChars);
  if (chunks.length > maxChunks) {
    chunks = build(Math.ceil(normalized.length / maxChunks));
  }
  if (chunks.length > maxChunks) {
    const head = chunks.slice(0, maxChunks - 1);
    const tail = chunks.slice(maxChunks - 1).join("\n\n");
    chunks = [...head, tail];
  }
  return chunks.filter(Boolean);
}

export function parseModelJson(text) {
  let cleaned = String(text).trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("[");
    const end = cleaned.lastIndexOf("]");
    if (start >= 0 && end > start) {
      parsed = JSON.parse(cleaned.slice(start, end + 1));
    } else {
      const objStart = cleaned.indexOf("{");
      const objEnd = cleaned.lastIndexOf("}");
      if (objStart >= 0 && objEnd > objStart) parsed = JSON.parse(cleaned.slice(objStart, objEnd + 1));
      else throw new Error("模型输出里找不到 JSON");
    }
  }
  if (Array.isArray(parsed)) return parsed;
  if (parsed && Array.isArray(parsed.questions)) return parsed.questions;
  if (parsed && typeof parsed === "object") {
    const arrays = Object.entries(parsed).filter(([, value]) => Array.isArray(value));
    if (arrays.length) {
      const flattened = [];
      for (const [kind, values] of arrays) {
        for (const value of values) {
          flattened.push(value && typeof value === "object" ? { kind, ...value } : { kind });
        }
      }
      return flattened;
    }
  }
  throw new Error("模型输出不是题目 JSON 数组");
}

function coerceChoiceAnswer(value) {
  if (Number.isInteger(value) && value >= 0 && value < 4) return value;
  if (typeof value === "string") {
    const text = value.trim();
    if (/^[0-3]$/.test(text)) return Number(text);
    const index = "ABCD".indexOf(text.toUpperCase());
    if (index >= 0) return index;
  }
  return null;
}

function coerceBoolean(value) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const text = value.trim().toLowerCase();
    if (["true", "t", "1", "yes", "正确", "对"].includes(text)) return true;
    if (["false", "f", "0", "no", "错误", "错"].includes(text)) return false;
  }
  return null;
}

function normalizeQuestion(raw, allowedKinds) {
  if (!raw || typeof raw !== "object") throw new Error("题目不是对象");
  let kind = String(raw.kind ?? raw.type ?? "").toLowerCase();
  if (kind === "blank") kind = "fill";
  if (!TYPE_DEFS[kind]) throw new Error(`未知题型 kind=${raw.kind ?? raw.type}`);
  if (!allowedKinds.includes(kind)) throw new Error(`题型 ${kind} 不在请求列表中`);
  const q = typeof raw.q === "string" ? raw.q.trim() : "";
  if (!q) throw new Error("q 缺失");
  if (kind === "choice") {
    if (!Array.isArray(raw.o) || raw.o.length !== 4) throw new Error("choice 需要 4 个选项 o");
    const options = raw.o.map((option) => (typeof option === "string" ? option.trim() : ""));
    if (options.some((option) => !option)) throw new Error("choice 选项为空");
    const a = coerceChoiceAnswer(raw.a);
    if (a === null) throw new Error("choice 的 a 应为 0-3 下标");
    const e = typeof raw.e === "string" ? raw.e.trim() : "";
    if (!e) throw new Error("choice 缺少解析 e");
    return { kind, item: { q, o: options, a, e } };
  }
  if (kind === "tf") {
    const a = coerceBoolean(raw.a);
    if (a === null) throw new Error("tf 的 a 应为 true/false");
    const e = typeof raw.e === "string" ? raw.e.trim() : "";
    if (!e) throw new Error("tf 缺少解析 e");
    return { kind, item: { q, a, e } };
  }
  if (kind === "fill" || kind === "calc") {
    let answers = raw.a;
    if (typeof answers === "string" || typeof answers === "number") answers = [answers];
    if (!Array.isArray(answers) || !answers.length) throw new Error(`${kind} 需要非空答案数组 a`);
    const normalized = answers.map((answer) => (typeof answer === "string" ? answer.trim() : answer)).filter((answer) => answer !== "");
    if (!normalized.length) throw new Error(`${kind} 答案为空`);
    const e = typeof raw.e === "string" ? raw.e.trim() : "";
    if (!e) throw new Error(`${kind} 缺少解析 e`);
    return { kind, item: { q, a: normalized, e } };
  }
  const ref = typeof raw.ref === "string" ? raw.ref.trim() : "";
  const key = typeof raw.key === "string" ? raw.key.trim() : "";
  if (!ref) throw new Error("essay 缺少参考答案 ref");
  if (!key) throw new Error("essay 缺少踩分要点 key");
  return { kind, item: { q, ref, key } };
}

export function normalizeQuestions(rawItems, allowedKinds) {
  if (!Array.isArray(rawItems)) throw new Error("题目列表应为数组");
  const itemsByKind = Object.fromEntries(allowedKinds.map((kind) => [kind, []]));
  const warnings = [];
  for (let i = 0; i < rawItems.length; i += 1) {
    try {
      const { kind, item } = normalizeQuestion(rawItems[i], allowedKinds);
      itemsByKind[kind].push(item);
    } catch (error) {
      warnings.push(`第 ${i + 1} 题被跳过：${error.message}`);
    }
  }
  for (const kind of allowedKinds) itemsByKind[kind] = dedupe(itemsByKind[kind]);
  return { itemsByKind, warnings };
}

function dedupe(items) {
  const seen = new Set();
  const out = [];
  for (const item of items) {
    const key = `${item.q}`.replace(/\s+/g, " ").trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

export function checkCourseWritable({ repo, courseId, majorId, overwrite }) {
  const majorsFile = path.join(repo, "content", "majors.json");
  if (!fs.existsSync(majorsFile)) throw new Error("仓库缺少 content/majors.json");
  const majorsDoc = JSON.parse(fs.readFileSync(majorsFile, "utf8"));
  const major = (majorsDoc.majors || []).find((item) => item.id === majorId);
  if (!major) {
    throw new Error(`专业 ${majorId} 不存在；现有专业：${(majorsDoc.majors || []).map((item) => item.id).join("、")}`);
  }
  const other = (majorsDoc.majors || []).find((item) => item.id !== majorId && (item.courses || []).includes(courseId));
  if (other) throw new Error(`课程 ${courseId} 已属于专业 ${other.id}`);
  const courseDir = path.join(repo, "content", "banks", courseId);
  const exists = fs.existsSync(courseDir);
  if (exists && !overwrite) {
    const metaFile = path.join(courseDir, "meta.js");
    const metaText = fs.existsSync(metaFile) ? fs.readFileSync(metaFile, "utf8") : "";
    if (!/pending\s*:\s*true/.test(metaText)) {
      throw new Error(`课程 ${courseId} 已存在；传 overwrite: true 覆盖，或换一个 courseId`);
    }
  }
  return { majorsDoc, major, courseDir, exists };
}

export function writeCourse({
  repo,
  courseId,
  majorId,
  name,
  short,
  edition,
  intro,
  color,
  typeOrder,
  itemsByKind,
  overwrite,
}) {
  const { majorsDoc, major, courseDir } = checkCourseWritable({ repo, courseId, majorId, overwrite });
  fs.rmSync(courseDir, { recursive: true, force: true });
  fs.mkdirSync(courseDir, { recursive: true });

  const ns = `QB_${courseId.replace(/-/g, "_").toUpperCase()}`;
  const active = typeOrder.filter((kind) => itemsByKind[kind] && itemsByKind[kind].length > 0);
  if (!active.length) throw new Error("没有可写入的有效题目");
  const types = active.map((kind) => TYPE_DEFS[kind]);
  const files = active.map((kind) => `banks/${courseId}/${TYPE_DEFS[kind].key}.js`);
  const counts = {};
  for (const kind of active) counts[TYPE_DEFS[kind].key] = itemsByKind[kind].length;

  for (const kind of active) {
    const type = TYPE_DEFS[kind];
    const file = path.join(courseDir, `${type.key}.js`);
    const content = [
      `/* Generated by studydesk-dsh-plugin. */`,
      `window.${ns} = window.${ns} || {};`,
      `window.${ns}[${JSON.stringify(type.key)}] = ${JSON.stringify(itemsByKind[kind], null, 2)};`,
      "",
    ].join("\n");
    fs.writeFileSync(file, content, "utf8");
  }

  const meta = [
    `/* Generated by studydesk-dsh-plugin. */`,
    `window.STUDY_BANKS = window.STUDY_BANKS || {};`,
    `window.STUDY_BANKS[${JSON.stringify(courseId)}] = {`,
    `  id: ${JSON.stringify(courseId)},`,
    `  majorId: ${JSON.stringify(majorId)},`,
    `  name: ${JSON.stringify(name)},`,
    `  short: ${JSON.stringify(short)},`,
    `  edition: ${JSON.stringify(edition)},`,
    `  color: ${JSON.stringify(color)},`,
    `  intro: ${JSON.stringify(intro)},`,
    `  files: ${JSON.stringify(files, null, 2)},`,
    `  types: ${JSON.stringify(types, null, 2)},`,
    `  bank: function () { return window.${ns} || {}; }`,
    `};`,
    "",
  ].join("\n");
  fs.writeFileSync(path.join(courseDir, "meta.js"), meta, "utf8");

  if (!(major.courses || []).includes(courseId)) {
    major.courses = [...(major.courses || []), courseId];
    fs.writeFileSync(
      path.join(repo, "content", "majors.json"),
      `${JSON.stringify(majorsDoc, null, 2)}\n`,
      "utf8"
    );
  }

  return {
    courseId,
    majorId,
    ns,
    counts,
    files: [`content/banks/${courseId}/meta.js`, ...files.map((file) => `content/${file}`)],
  };
}
