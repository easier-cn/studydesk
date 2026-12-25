// 题库内容公共逻辑：加载 content/、校验专业/课程/题型，供校验与构建脚本复用。
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const CONTENT_DIR = path.join(ROOT, "content");

const VALID_KINDS = new Set(["fill", "choice", "tf", "calc", "essay"]);

export function walkFiles(dir) {
  const out = [];
  const visit = (abs, rel) => {
    for (const ent of fs.readdirSync(abs, { withFileTypes: true })) {
      const childAbs = path.join(abs, ent.name);
      const childRel = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.isDirectory()) visit(childAbs, childRel);
      else if (ent.isFile()) out.push(childRel);
    }
  };
  visit(dir, "");
  return out.sort();
}

export function namespaceOf(id) {
  return `QB_${String(id).replace(/-/g, "_").toUpperCase()}`;
}

function validateQuestion(kind, item, label, problems) {
  if (!item || typeof item !== "object") {
    problems.push(`${label}: 不是对象`);
    return;
  }
  if (typeof item.q !== "string" || item.q.trim() === "") problems.push(`${label}: q 缺失或为空`);
  if (kind === "choice") {
    if (!Array.isArray(item.o) || item.o.length !== 4) problems.push(`${label}: o 应为 4 个选项`);
    else if (!item.o.every((opt) => typeof opt === "string" && opt.trim() !== "")) problems.push(`${label}: 选项为空`);
    if (!Number.isInteger(item.a) || item.a < 0 || item.a >= 4) problems.push(`${label}: a 应为 0-3 的整数`);
    if (typeof item.e !== "string" || item.e.trim() === "") problems.push(`${label}: e 解析缺失`);
  } else if (kind === "tf") {
    if (typeof item.a !== "boolean") problems.push(`${label}: a 应为 true/false`);
    if (typeof item.e !== "string" || item.e.trim() === "") problems.push(`${label}: e 解析缺失`);
  } else if (kind === "fill" || kind === "calc") {
    if (!Array.isArray(item.a) || item.a.length === 0) problems.push(`${label}: a 应为非空答案数组`);
    else if (!item.a.every((ans) => (typeof ans === "string" && ans.trim() !== "") || typeof ans === "number")) {
      problems.push(`${label}: 答案为空`);
    }
    if (typeof item.e !== "string" || item.e.trim() === "") problems.push(`${label}: e 解析缺失`);
  } else if (kind === "essay") {
    if (typeof item.ref !== "string" || item.ref.trim() === "") problems.push(`${label}: ref 参考答案缺失`);
    if (typeof item.key !== "string" || item.key.trim() === "") problems.push(`${label}: key 要点缺失`);
  } else {
    problems.push(`${label}: 未知题型 kind=${String(kind)}`);
  }
}

/** 读取并校验 content/，返回 { problems, majors, banks }。 */
export function loadContent() {
  const problems = [];
  const majorsFile = path.join(CONTENT_DIR, "majors.json");
  let majorsDoc = null;
  if (!fs.existsSync(majorsFile)) {
    problems.push("缺少 content/majors.json");
  } else {
    try {
      majorsDoc = JSON.parse(fs.readFileSync(majorsFile, "utf8"));
    } catch (error) {
      problems.push(`content/majors.json 不是合法 JSON：${error.message}`);
    }
  }
  const majors = Array.isArray(majorsDoc?.majors) ? majorsDoc.majors : [];
  if (!Array.isArray(majorsDoc?.majors)) problems.push("content/majors.json 缺少 majors 数组");

  const seenMajors = new Set();
  for (const major of majors) {
    if (!major || typeof major !== "object" || !/^[a-z0-9][a-z0-9-]*$/.test(String(major.id ?? ""))) {
      problems.push(`专业 id 不合法：${JSON.stringify(major?.id)}`);
      continue;
    }
    if (seenMajors.has(major.id)) problems.push(`专业 id 重复：${major.id}`);
    seenMajors.add(major.id);
    if (typeof major.name !== "string" || major.name.trim() === "") problems.push(`专业 ${major.id}: 缺少 name`);
    if (!Array.isArray(major.courses)) problems.push(`专业 ${major.id}: courses 应为数组`);
  }

  const banksDir = path.join(CONTENT_DIR, "banks");
  const bankIds = fs.existsSync(banksDir)
    ? fs.readdirSync(banksDir, { withFileTypes: true }).filter((item) => item.isDirectory()).map((item) => item.name).sort()
    : [];
  if (!bankIds.length) problems.push("content/banks/ 下没有课程目录");

  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const banks = [];
  for (const id of bankIds) {
    const bankDir = path.join(banksDir, id);
    const metaPath = path.join(bankDir, "meta.js");
    if (!fs.existsSync(metaPath)) {
      problems.push(`课程 ${id}: 缺少 meta.js`);
      continue;
    }
    try {
      vm.runInContext(fs.readFileSync(metaPath, "utf8"), sandbox, { filename: path.relative(ROOT, metaPath) });
    } catch (error) {
      problems.push(`课程 ${id}: 加载 meta.js 出错：${error.message}`);
      continue;
    }
    const meta = sandbox.window.STUDY_BANKS?.[id];
    if (!meta || typeof meta !== "object") {
      problems.push(`课程 ${id}: meta.js 未注册 window.STUDY_BANKS["${id}"]`);
      continue;
    }
    if (meta.id !== id) problems.push(`课程 ${id}: meta.id=${meta.id} 与目录名不一致`);
    if (typeof meta.name !== "string" || meta.name.trim() === "") problems.push(`课程 ${id}: 缺少 name`);
    if (typeof meta.majorId !== "string" || !meta.majorId) problems.push(`课程 ${id}: 缺少 majorId`);
    if (!Array.isArray(meta.files)) problems.push(`课程 ${id}: files 应为数组`);
    if (!Array.isArray(meta.types) || !meta.types.length) problems.push(`课程 ${id}: types 应为非空数组`);

    const typeKeys = new Set();
    for (const type of Array.isArray(meta.types) ? meta.types : []) {
      if (!type || typeof type !== "object" || !type.key) {
        problems.push(`课程 ${id}: 题型缺少 key`);
        continue;
      }
      if (typeKeys.has(type.key)) problems.push(`课程 ${id}: 题型 key 重复 ${type.key}`);
      typeKeys.add(type.key);
      if (!VALID_KINDS.has(type.kind)) problems.push(`课程 ${id}: 题型 ${type.key} 的 kind 不合法`);
      if (typeof type.name !== "string" || type.name.trim() === "") problems.push(`课程 ${id}: 题型 ${type.key} 缺 name`);
      if (type.groupSize !== undefined && (!Number.isInteger(type.groupSize) || type.groupSize < 1)) {
        problems.push(`课程 ${id}: 题型 ${type.key} 的 groupSize 不合法`);
      }
    }

    const files = [];
    const listed = new Set();
    for (const file of Array.isArray(meta.files) ? meta.files : []) {
      const normalized = String(file).replace(/\\/g, "/");
      if (!normalized.startsWith(`banks/${id}/`) || normalized.includes("..")) {
        problems.push(`课程 ${id}: 题库文件路径必须位于 banks/${id}/ 下：${file}`);
        continue;
      }
      const abs = path.join(CONTENT_DIR, normalized);
      if (!fs.existsSync(abs)) {
        problems.push(`课程 ${id}: 题库文件不存在 ${normalized}`);
        continue;
      }
      listed.add(normalized);
      files.push(normalized);
      try {
        vm.runInContext(fs.readFileSync(abs, "utf8"), sandbox, { filename: path.relative(ROOT, abs) });
      } catch (error) {
        problems.push(`课程 ${id}: 加载 ${normalized} 出错：${error.message}`);
      }
    }
    for (const rel of walkFiles(bankDir)) {
      if (!rel.endsWith(".js") || rel === "meta.js") continue;
      const normalized = `banks/${id}/${rel}`;
      if (!listed.has(normalized)) problems.push(`课程 ${id}: ${normalized} 未列入 meta.files`);
    }

    const ns = namespaceOf(id);
    const data = sandbox.window[ns];
    if (!meta.pending && (!data || typeof data !== "object")) {
      problems.push(`课程 ${id}: 未注册 window.${ns}`);
    } else if (!meta.pending && data) {
      for (const type of Array.isArray(meta.types) ? meta.types : []) {
        const arr = data[type.key];
        if (!Array.isArray(arr)) {
          problems.push(`课程 ${id}: 题型 ${type.key} 没有题目数组`);
          continue;
        }
        if (!meta.pending && arr.length === 0) problems.push(`课程 ${id}: 题型 ${type.key} 没有题目`);
        arr.forEach((item, i) => validateQuestion(type.kind, item, `${id}.${type.key}[${i}]`, problems));
      }
      for (const key of Object.keys(data)) {
        if (!typeKeys.has(key)) problems.push(`课程 ${id}: 题库里有未声明的题型 ${key}`);
      }
    }
    if (meta.pending && Array.isArray(meta.files) && meta.files.length > 0) {
      problems.push(`课程 ${id}: pending 课程不应有题库文件`);
    }
    try {
      if (!meta.pending && typeof meta.bank === "function" && meta.bank() !== data) {
        problems.push(`课程 ${id}: meta.bank() 未返回 window.${ns}`);
      }
    } catch (error) {
      problems.push(`课程 ${id}: meta.bank() 调用出错：${error.message}`);
    }

    banks.push({ id, meta, data, files, metaFile: `banks/${id}/meta.js` });
  }

  const bankById = new Map(banks.map((bank) => [bank.id, bank]));
  const listedByCourse = new Map();
  for (const major of majors) {
    for (const courseId of Array.isArray(major.courses) ? major.courses : []) {
      if (!bankById.has(courseId)) {
        problems.push(`专业 ${major.id}: 课程 ${courseId} 没有对应的 banks/${courseId}/meta.js`);
        continue;
      }
      const bank = bankById.get(courseId);
      const majorIds = Array.isArray(bank.meta.majorIds) && bank.meta.majorIds.length
        ? bank.meta.majorIds
        : [bank.meta.majorId];
      if (!majorIds.includes(major.id)) {
        problems.push(`课程 ${courseId}: meta.majorIds 未包含专业 ${major.id}`);
      }
      if (!listedByCourse.has(courseId)) listedByCourse.set(courseId, []);
      listedByCourse.get(courseId).push(major.id);
    }
  }
  for (const bank of banks) {
    const majorIds = Array.isArray(bank.meta.majorIds) && bank.meta.majorIds.length
      ? bank.meta.majorIds
      : [bank.meta.majorId];
    if (bank.meta.majorIds !== undefined && (!Array.isArray(bank.meta.majorIds) || !bank.meta.majorIds.length)) {
      problems.push(`课程 ${bank.id}: majorIds 应为非空数组`);
    }
    if (!majorIds.includes(bank.meta.majorId)) {
      problems.push(`课程 ${bank.id}: meta.majorId=${bank.meta.majorId} 必须包含在 majorIds 中`);
    }
    for (const majorId of majorIds) {
      if (!seenMajors.has(majorId)) problems.push(`课程 ${bank.id}: majorId=${majorId} 不存在`);
    }
    const listed = listedByCourse.get(bank.id) || [];
    if (!listed.length) problems.push(`课程 ${bank.id}: 没有被任何专业列入 courses`);
    for (const majorId of majorIds) {
      if (!listed.includes(majorId)) problems.push(`课程 ${bank.id}: 没有列入专业 ${majorId} 的 courses`);
    }
    for (const majorId of listed) {
      if (!majorIds.includes(majorId)) problems.push(`课程 ${bank.id}: 出现在专业 ${majorId} 但未列入 majorIds`);
    }
  }

  return { problems, majors, banks };
}
