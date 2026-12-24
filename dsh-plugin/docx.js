// 文档文本提取：只支持 docx / md / markdown / txt，不依赖第三方库。
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

function readZipEntries(buf) {
  let eocd = -1;
  const stop = Math.max(0, buf.length - 22 - 0xffff);
  for (let i = buf.length - 22; i >= stop; i -= 1) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("docx 不是合法 zip");
  const total = buf.readUInt16LE(eocd + 10);
  let offset = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let n = 0; n < total; n += 1) {
    if (buf.readUInt32LE(offset) !== 0x02014b50) throw new Error("docx zip 目录损坏");
    const method = buf.readUInt16LE(offset + 10);
    const compSize = buf.readUInt32LE(offset + 20);
    const uncompSize = buf.readUInt32LE(offset + 24);
    const nameLen = buf.readUInt16LE(offset + 28);
    const extraLen = buf.readUInt16LE(offset + 30);
    const commentLen = buf.readUInt16LE(offset + 32);
    const localOffset = buf.readUInt32LE(offset + 42);
    if (compSize === 0xffffffff || uncompSize === 0xffffffff || localOffset === 0xffffffff) {
      throw new Error("不支持 zip64 格式的 docx");
    }
    const name = buf.subarray(offset + 46, offset + 46 + nameLen).toString("utf8");
    if (buf.readUInt32LE(localOffset) !== 0x04034b50) throw new Error(`docx 本地头损坏：${name}`);
    const localNameLen = buf.readUInt16LE(localOffset + 26);
    const localExtraLen = buf.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + localNameLen + localExtraLen;
    const compressed = buf.subarray(dataStart, dataStart + compSize);
    let data;
    if (method === 0) data = compressed;
    else if (method === 8) data = zlib.inflateRawSync(compressed);
    else throw new Error(`docx 使用了不支持的压缩方式 ${method}`);
    if (data.length !== uncompSize) throw new Error(`docx 解压长度不符：${name}`);
    entries.push({ name, data });
    offset += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

function decodeXmlEntities(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

export function extractDocxTextFromBuffer(buf) {
  const entries = readZipEntries(buf);
  const doc = entries.find((entry) => entry.name === "word/document.xml");
  if (!doc) throw new Error("docx 中找不到 word/document.xml");
  let xml = doc.data.toString("utf8");
  xml = xml
    .replace(/<w:tab\b[^>]*\/>/g, "\t")
    .replace(/<w:br\b[^>]*\/>/g, "\n")
    .replace(/<w:cr\b[^>]*\/>/g, "\n")
    .replace(/<\/w:p>/g, "\n");
  let text = decodeXmlEntities(xml.replace(/<[^>]+>/g, ""));
  text = text.replace(/\r\n?/g, "\n").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  return text;
}

export function readDocumentText(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".docx") return extractDocxTextFromBuffer(fs.readFileSync(filePath));
  if (ext === ".md" || ext === ".markdown" || ext === ".txt") return fs.readFileSync(filePath, "utf8");
  throw new Error("只支持 .docx / .md / .markdown / .txt 文档；PDF、旧版 .doc 请先转成 docx 或 txt");
}
