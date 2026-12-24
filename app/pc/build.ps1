# 学习台（PC 版）打包脚本
# 用法：
#   .\build.ps1              自动把版本号 +0.1（1.0 → 1.1）后打包
#   .\build.ps1 -NoBump      保持当前版本号打包
#   .\build.ps1 -SelfContained   打自带 .NET 运行时的版本（约 100MB，别人电脑没装 .NET 也能跑）
#   .\build.ps1 -Zip         打完顺手压一个 zip 到 dist\ 下
param(
  [switch]$NoBump,
  [switch]$SelfContained,
  [switch]$Zip
)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
& node (Join-Path $repoRoot "tools\build-content.mjs")
if ($LASTEXITCODE -ne 0) { throw "content build failed" }
$verFile = Join-Path $root "version.json"

if (-not (Test-Path $verFile)) {
  '{ "versionName": "1.0", "versionCode": 1 }' | Set-Content $verFile -Encoding UTF8
}
$v = Get-Content $verFile -Raw -Encoding UTF8 | ConvertFrom-Json

if (-not $NoBump) {
  $parts = $v.versionName.Split('.')
  $major = [int]$parts[0]
  $minor = if ($parts.Length -gt 1) { [int]$parts[1] } else { 0 }
  $v.versionName = "$major.$($minor + 1)"
  $v.versionCode = [int]$v.versionCode + 1
  $v | ConvertTo-Json | Set-Content $verFile -Encoding UTF8
}

$ver4 = "$($v.versionName).0"
Write-Host "打包版本：v$($v.versionName)（versionCode $($v.versionCode)）"

# 界面要显示的版本号（exe 旁边的 web/version.json 由 csproj 的 Content 规则一起复制）
@{ versionName = $v.versionName; versionCode = $v.versionCode; built = (Get-Date -Format "yyyy-MM-dd HH:mm") } |
  ConvertTo-Json | Set-Content (Join-Path $root "web\version.json") -Encoding UTF8

$out = Join-Path $root "dist\学习台"
dotnet publish (Join-Path $root "host\StudyDesk.csproj") -c Release -r win-x64 `
  --self-contained:$($SelfContained.IsPresent) `
  -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true `
  -p:Version=$ver4 -p:FileVersion=$ver4 -p:AssemblyVersion=$ver4 `
  -o $out | Out-Host

Remove-Item (Join-Path $out "*.pdb"), (Join-Path $out "*.xml") -Force -ErrorAction SilentlyContinue

$docsSource = Join-Path $repoRoot "docs"
Copy-Item (Join-Path $docsSource "使用说明.md") (Join-Path $out "使用说明.md") -Force
Copy-Item (Join-Path $docsSource "题库格式.md") (Join-Path $out "题库格式.md") -Force
Copy-Item (Join-Path $docsSource "维护文档.md") (Join-Path $out "维护文档.md") -Force
foreach ($name in "LICENSE", "LICENSE-CONTENT", "CO-CREATION.md", "CONTRIBUTING.md", "README.md") {
  Copy-Item (Join-Path $repoRoot $name) (Join-Path $out $name) -Force
}

if ($Zip) {
  $zipName = "学习台-v" + $v.versionName + "-win64.zip"
  $zipPath = Join-Path (Join-Path $root "dist") $zipName
  if (Test-Path -LiteralPath $zipPath) { Remove-Item -LiteralPath $zipPath -Force }
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [System.IO.Compression.ZipFile]::CreateFromDirectory($out, $zipPath, [System.IO.Compression.CompressionLevel]::Optimal, $true)
  Write-Host "已生成 $zipPath"
}

Write-Host "完成：$out"
