// Install and locate the official GitHub CLI for the StudyDesk DSH plugin.
// Only Node.js built-ins and the operating system's existing shell tools are used.
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const RELEASE_API = "https://api.github.com/repos/cli/cli/releases/latest";
const USER_AGENT = "studydesk-dsh-plugin";
const BINARY_NAME = process.platform === "win32" ? "gh.exe" : "gh";

function quotePowerShell(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function runPowerShell(script, timeout = 300000) {
  return execFileSync(
    "powershell.exe",
    ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-Command", script],
    {
      encoding: "utf8",
      timeout,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    }
  ).trim();
}

function dataDirectory() {
  if (process.platform === "win32") {
    const base = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    return path.join(base, "StudyDeskDSH", "gh");
  }
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "StudyDeskDSH", "gh");
  }
  const base = process.env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share");
  return path.join(base, "studydesk-dsh", "gh");
}

export function managedGitHubCliPath() {
  return path.join(dataDirectory(), "bin", BINARY_NAME);
}

function isExecutable(file) {
  try {
    const stat = fs.statSync(file);
    if (!stat.isFile()) return false;
    if (process.platform !== "win32") fs.accessSync(file, fs.constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function executableCandidates() {
  const candidates = [];
  const pathEntries = (process.env.PATH || "").split(path.delimiter);
  for (const entry of pathEntries) {
    if (entry.trim()) candidates.push(path.join(entry.replace(/^"|"$/g, ""), BINARY_NAME));
  }
  if (process.platform === "win32") {
    const programFiles = process.env.ProgramFiles || "C:\\Program Files";
    const localPrograms = path.join(
      process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"),
      "Programs"
    );
    candidates.push(path.join(programFiles, "GitHub CLI", BINARY_NAME));
    candidates.push(path.join(localPrograms, "GitHub CLI", BINARY_NAME));
  } else if (process.platform === "darwin") {
    candidates.push("/opt/homebrew/bin/gh", "/usr/local/bin/gh");
  } else {
    candidates.push("/usr/bin/gh", "/usr/local/bin/gh", "/snap/bin/gh");
  }
  candidates.push(managedGitHubCliPath());
  return [...new Set(candidates)];
}

function githubCliVersion(executable) {
  try {
    const output = execFileSync(executable, ["--version"], {
      encoding: "utf8",
      timeout: 15000,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
    return output.split(/\r?\n/)[0] || null;
  } catch {
    return null;
  }
}

export function findGitHubCli() {
  for (const candidate of executableCandidates()) {
    if (!isExecutable(candidate)) continue;
    const version = githubCliVersion(candidate);
    if (version) return { path: candidate, version };
  }
  return null;
}

export function releaseAsset(tag, platform = process.platform, arch = process.arch) {
  const version = String(tag).replace(/^v/, "");
  const names = {
    win32: { x64: "windows_amd64.zip", arm64: "windows_arm64.zip", ia32: "windows_386.zip" },
    darwin: { x64: "macOS_amd64.zip", arm64: "macOS_arm64.zip" },
    linux: {
      x64: "linux_amd64.tar.gz",
      arm64: "linux_arm64.tar.gz",
      arm: "linux_armv6.tar.gz",
      ia32: "linux_386.tar.gz",
    },
  };
  const platformNames = names[platform];
  const suffix = platformNames?.[arch];
  if (!suffix) {
    throw new Error(`当前平台不支持自动安装 GitHub CLI（${platform}/${arch}）`);
  }
  const fileName = `gh_${version}_${suffix}`;
  const kind = fileName.endsWith(".zip") ? "zip" : "tar.gz";
  const baseName = fileName.slice(0, -`.${kind}`.length);
  return {
    version,
    fileName,
    kind,
    baseName,
    downloadUrl: `https://github.com/cli/cli/releases/download/${tag}/${fileName}`,
    checksumsUrl: `https://github.com/cli/cli/releases/download/${tag}/gh_${version}_checksums.txt`,
  };
}

export function parseChecksum(text, fileName) {
  for (const line of String(text).split(/\r?\n/)) {
    const match = /^([a-f0-9]{64})\s+\*?(.+?)\s*$/i.exec(line.trim());
    if (match && match[2] === fileName) return match[1].toLowerCase();
  }
  return null;
}

function ensureWindowsUserPath(binDirectory) {
  if (process.platform !== "win32") return;
  const script = [
    "$ErrorActionPreference = 'Stop'",
    "$dir = " + quotePowerShell(binDirectory),
    "$current = [Environment]::GetEnvironmentVariable('Path', 'User')",
    "if ($null -eq $current) { $current = '' }",
    "$parts = @($current -split ';' | Where-Object { $_ -ne '' })",
    "$normalized = $dir.TrimEnd([IO.Path]::DirectorySeparatorChar, [IO.Path]::AltDirectorySeparatorChar)",
    "$present = $false",
    "foreach ($part in $parts) {",
    "  $value = $part.TrimEnd([IO.Path]::DirectorySeparatorChar, [IO.Path]::AltDirectorySeparatorChar)",
    "  if ($value -ieq $normalized) { $present = $true; break }",
    "}",
    "if (-not $present) {",
    "  $newPath = ($parts + $dir) -join ';'",
    "  [Environment]::SetEnvironmentVariable('Path', $newPath, 'User')",
    "}",
  ].join("; ");
  runPowerShell(script, 30000);
}

function addToProcessPath(directory) {
  const separator = path.delimiter;
  const entries = (process.env.PATH || "").split(separator);
  const normalize = (value) =>
    process.platform === "win32" ? value.toLowerCase() : value;
  if (entries.some((entry) => normalize(path.resolve(entry || ".")) === normalize(path.resolve(directory)))) {
    return;
  }
  process.env.PATH = [directory, process.env.PATH].filter(Boolean).join(separator);
}

async function latestReleaseTag() {
  if (process.platform === "win32") {
    const script = [
      "$ErrorActionPreference = 'Stop'",
      "$ProgressPreference = 'SilentlyContinue'",
      "[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)",
      "[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12",
      "$release = Invoke-RestMethod -Uri " + quotePowerShell(RELEASE_API) +
        " -Headers @{ 'User-Agent' = " + quotePowerShell(USER_AGENT) + "; 'Accept' = 'application/vnd.github+json' }",
      "Write-Output $release.tag_name",
    ].join("; ");
    const tag = runPowerShell(script, 60000);
    if (!/^v?\d+\.\d+\.\d+/.test(tag)) throw new Error("无法读取 GitHub CLI 最新版本");
    return tag;
  }
  const response = await fetch(RELEASE_API, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok) throw new Error(`查询 GitHub CLI 版本失败（HTTP ${response.status}）`);
  const release = await response.json();
  if (!release?.tag_name) throw new Error("查询 GitHub CLI 版本失败：响应中没有 tag_name");
  return release.tag_name;
}

async function downloadFile(url, destination, timeout = 300000) {
  if (process.platform === "win32") {
    const script = [
      "$ErrorActionPreference = 'Stop'",
      "$ProgressPreference = 'SilentlyContinue'",
      "[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12",
      "Invoke-WebRequest -Uri " + quotePowerShell(url) +
        " -OutFile " + quotePowerShell(destination) +
        " -Headers @{ 'User-Agent' = " + quotePowerShell(USER_AGENT) + " } -UseBasicParsing",
    ].join("; ");
    runPowerShell(script, timeout);
    return;
  }
  const response = await fetch(url, {
    headers: { "User-Agent": USER_AGENT },
    signal: AbortSignal.timeout(timeout),
  });
  if (!response.ok) throw new Error(`下载失败（HTTP ${response.status}）`);
  fs.writeFileSync(destination, Buffer.from(await response.arrayBuffer()));
}

function extractArchive(archive, destination, kind) {
  fs.mkdirSync(destination, { recursive: true });
  if (process.platform === "win32") {
    const script = [
      "$ErrorActionPreference = 'Stop'",
      "$ProgressPreference = 'SilentlyContinue'",
      "Expand-Archive -LiteralPath " + quotePowerShell(archive) +
        " -DestinationPath " + quotePowerShell(destination) + " -Force",
    ].join("; ");
    runPowerShell(script, 180000);
    return;
  }
  const command = kind === "zip" ? "unzip" : "tar";
  const args =
    kind === "zip"
      ? ["-q", "-o", archive, "-d", destination]
      : ["-xzf", archive, "-C", destination];
  execFileSync(command, args, {
    timeout: 180000,
    windowsHide: true,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

function findBinary(directory, name, depth = 0) {
  if (depth > 3) return null;
  let entries;
  try {
    entries = fs.readdirSync(directory, { withFileTypes: true });
  } catch {
    return null;
  }
  for (const entry of entries) {
    const candidate = path.join(directory, entry.name);
    if (entry.isFile() && entry.name === name) return candidate;
    if (entry.isDirectory()) {
      const nested = findBinary(candidate, name, depth + 1);
      if (nested) return nested;
    }
  }
  return null;
}

function writeInstallMetadata(info) {
  try {
    fs.writeFileSync(
      path.join(dataDirectory(), "install.json"),
      `${JSON.stringify(info, null, 2)}\n`,
      "utf8"
    );
  } catch {
    // Metadata is advisory; a failure must not undo a working installation.
  }
}

export async function installGitHubCli() {
  const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "studydesk-gh-"));
  try {
    const tag = await latestReleaseTag();
    const asset = releaseAsset(tag);
    const checksumsPath = path.join(tempDirectory, "checksums.txt");
    const archivePath = path.join(tempDirectory, asset.fileName);
    await downloadFile(asset.checksumsUrl, checksumsPath, 60000);
    const expected = parseChecksum(fs.readFileSync(checksumsPath, "utf8"), asset.fileName);
    if (!expected) throw new Error("GitHub CLI 校验文件中没有目标安装包");
    await downloadFile(asset.downloadUrl, archivePath);
    const actual = crypto.createHash("sha256").update(fs.readFileSync(archivePath)).digest("hex");
    if (actual !== expected) throw new Error("GitHub CLI 安装包 SHA-256 校验失败");
    const extractedDirectory = path.join(tempDirectory, "extract");
    extractArchive(archivePath, extractedDirectory, asset.kind);
    let source = path.join(extractedDirectory, asset.baseName, "bin", BINARY_NAME);
    if (!fs.existsSync(source)) source = findBinary(extractedDirectory, BINARY_NAME);
    if (!source) throw new Error("GitHub CLI 安装包中找不到 gh 可执行文件");
    const destination = managedGitHubCliPath();
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(source, destination);
    if (process.platform !== "win32") fs.chmodSync(destination, 0o755);
    addToProcessPath(path.dirname(destination));
    if (process.platform === "win32") {
      try {
        ensureWindowsUserPath(path.dirname(destination));
      } catch {
        // The plugin can still use the absolute path; PATH is only convenience.
      }
    }
    const version = githubCliVersion(destination);
    if (!version) throw new Error("已安装 GitHub CLI，但无法执行 gh --version");
    const info = {
      path: destination,
      version,
      installed: true,
      release: tag,
      source: asset.downloadUrl,
      installedAt: new Date().toISOString(),
    };
    writeInstallMetadata(info);
    return info;
  } finally {
    fs.rmSync(tempDirectory, { recursive: true, force: true });
  }
}

export async function ensureGitHubCli() {
  const existing = findGitHubCli();
  if (existing) return { ...existing, installed: false };
  return installGitHubCli();
}
