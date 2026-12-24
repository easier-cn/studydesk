param(
    [switch]$NoBump,
    # aapt2 不支持中文路径，暂存目录必须落在纯 ASCII 路径；可用 -Stage 或 FOCS_STAGE 覆盖
    [string]$Stage = $(if ($env:FOCS_STAGE) { $env:FOCS_STAGE } else { Join-Path $env:SystemDrive "Android\build\tmp\focs-build" }),
    # Android SDK 根目录：默认读 ANDROID_HOME / ANDROID_SDK_ROOT，再回落到系统盘下的 Android\Sdk
    [string]$SdkRoot = $(if ($env:ANDROID_HOME) { $env:ANDROID_HOME } elseif ($env:ANDROID_SDK_ROOT) { $env:ANDROID_SDK_ROOT } else { Join-Path $env:SystemDrive "Android\Sdk" }),
    [string]$BuildTools = "",
    [string]$DexBuildTools = "",
    [string]$PlatformJar = "",
    # 签名参数不写死在脚本里：用参数或环境变量传入
    [string]$Keystore = $env:FOCS_KEYSTORE,
    [string]$KeystorePass = $env:FOCS_KEYSTORE_PASS,
    [string]$KeyAlias = $env:FOCS_KEY_ALIAS
)
# 原生工具（javac/d8 等）的警告会写到 stderr；Windows PowerShell 5.1 在 Stop 下会把它当终止错误。
# 这里统一用 Continue，并逐步检查 $LASTEXITCODE。
$ErrorActionPreference = "Continue"

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
& node (Join-Path $repoRoot "tools\build-content.mjs")
if ($LASTEXITCODE -ne 0) { throw "content build failed" }

if (-not $BuildTools) { $BuildTools = Join-Path $SdkRoot "build-tools\34.0.0" }
if (-not $DexBuildTools) { $DexBuildTools = Join-Path $SdkRoot "build-tools\36.0.0" }
if (-not $PlatformJar) { $PlatformJar = Join-Path $SdkRoot "platforms\android-34\android.jar" }
if ($Stage -match '[^\x00-\x7F]') { throw "Stage 路径必须是纯 ASCII（aapt2 不支持中文路径）：$Stage" }
if (-not $Keystore) { throw "缺少签名 keystore：用 -Keystore 或环境变量 FOCS_KEYSTORE 指定" }
if (-not (Test-Path -LiteralPath $Keystore)) { throw "keystore 不存在：$Keystore" }
if (-not $KeystorePass) { throw "缺少签名口令：用 -KeystorePass 或环境变量 FOCS_KEYSTORE_PASS 指定" }
foreach ($tool in @(
        (Join-Path $BuildTools "aapt2.exe"),
        (Join-Path $BuildTools "zipalign.exe"),
        (Join-Path $BuildTools "apksigner.bat"),
        (Join-Path $DexBuildTools "d8.bat"),
        (Join-Path $SdkRoot "platforms\android-34\android.jar")
    )) {
    if (-not (Test-Path -LiteralPath $tool)) { throw "找不到构建工具或依赖：$tool" }
}

$ROOT = $PSScriptRoot
$APP = Join-Path $ROOT "app"
$OUT = Join-Path $ROOT "out"
New-Item -ItemType Directory -Force $OUT | Out-Null

# 版本号：每次打包自动 +1（versionCode 与 versionName 同步递增）
$verFile = Join-Path $OUT "version.txt"
if (Test-Path $verFile) {
    $parts = (Get-Content $verFile -Raw).Trim() -split "\s+"
    $vCode = [int]$parts[0]
    $vName = $parts[1]
} else {
    $vCode = 1
    $vName = "1.0"
}
Write-Host "build version: $vName ($vCode)"

# 0) 同步源码到 ASCII 暂存目录
if (Test-Path -LiteralPath $Stage) { Remove-Item -Recurse -Force -LiteralPath $Stage }
New-Item -ItemType Directory -Force $Stage | Out-Null
Copy-Item -Recurse -Force (Join-Path $APP "res") $Stage
Copy-Item -Recurse -Force (Join-Path $APP "assets") $Stage
Copy-Item -Recurse -Force (Join-Path $APP "src") $Stage
Copy-Item -Force (Join-Path $APP "AndroidManifest.xml") $Stage

# 1) 资源编译 + 链接
& (Join-Path $BuildTools "aapt2.exe") compile --dir "$Stage\res" -o "$Stage\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }

& (Join-Path $BuildTools "aapt2.exe") link -o "$Stage\base.apk" -I $PlatformJar --manifest "$Stage\AndroidManifest.xml" `
    --min-sdk-version 21 --target-sdk-version 34 `
    --version-code $vCode --version-name $vName "$Stage\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

# 2) 写入 assets
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open("$Stage\base.apk", 'Update')
foreach ($f in Get-ChildItem -Recurse -File "$Stage\assets") {
    $rel = $f.FullName.Substring("$Stage\assets".Length + 1) -replace '\\', '/'
    $entryName = "assets/" + $rel
    $old = $zip.GetEntry($entryName); if ($old) { $old.Delete() }
    $e = $zip.CreateEntry($entryName, [System.IO.Compression.CompressionLevel]::Optimal)
    $es = $e.Open()
    $fs = [System.IO.File]::OpenRead($f.FullName)
    $fs.CopyTo($es)
    $fs.Dispose(); $es.Dispose()
}
$zip.Dispose()
Write-Host "assets written"

# 3) 编译 Java + 生成 dex
New-Item -ItemType Directory -Force "$Stage\classes" | Out-Null
$javaFiles = Get-ChildItem -Recurse -Filter *.java "$Stage\src" | ForEach-Object { $_.FullName }
& javac --release 8 -Xlint:-options -encoding UTF-8 -classpath $PlatformJar -d "$Stage\classes" $javaFiles
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

New-Item -ItemType Directory -Force "$Stage\dex" | Out-Null
$cls = Get-ChildItem -Recurse -Filter *.class "$Stage\classes" | ForEach-Object { $_.FullName }
& (Join-Path $DexBuildTools "d8.bat") --lib $PlatformJar --min-api 21 --output "$Stage\dex" $cls
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

$zip = [System.IO.Compression.ZipFile]::Open("$Stage\base.apk", 'Update')
$old = $zip.GetEntry("classes.dex"); if ($old) { $old.Delete() }
[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$Stage\dex\classes.dex", "classes.dex") | Out-Null
$zip.Dispose()
Write-Host "dex written"

# 4) 对齐 + 签名（同样在暂存目录里完成）
& (Join-Path $BuildTools "zipalign.exe") -f 4 "$Stage\base.apk" "$Stage\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

$signedName = "focs-v$vName.apk"
Remove-Item "$Stage\$signedName" -ErrorAction SilentlyContinue
$signArgs = @("sign", "--ks", $Keystore, "--ks-pass", "pass:$KeystorePass", "--key-pass", "pass:$KeystorePass",
    "--min-sdk-version", "21", "--out", "$Stage\$signedName", "$Stage\aligned.apk")
if ($KeyAlias) {
    $signArgs = @("sign", "--ks", $Keystore, "--ks-key-alias", $KeyAlias, "--ks-pass", "pass:$KeystorePass", "--key-pass", "pass:$KeystorePass",
        "--min-sdk-version", "21", "--out", "$Stage\$signedName", "$Stage\aligned.apk")
}
& (Join-Path $BuildTools "apksigner.bat") @signArgs
if ($LASTEXITCODE -ne 0) { throw "apksigner failed" }
& (Join-Path $BuildTools "apksigner.bat") verify "$Stage\$signedName"
if ($LASTEXITCODE -ne 0) { throw "verify failed" }

# 5) 交付到工程 out 目录
$deliver = Join-Path $OUT "学习台-v$vName.apk"
Copy-Item -Force "$Stage\$signedName" $deliver

# 6) 记录下一版版本号
if (-not $NoBump) {
    $nextCode = $vCode + 1
    "$nextCode 1.$nextCode" | Set-Content -Encoding ASCII $verFile
}

$size = [math]::Round((Get-Item $deliver).Length / 1MB, 2)
Write-Host "signed: $deliver  ($size MB)  version $vName / $vCode"
