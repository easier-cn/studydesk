# 发布产物

| 产物 | 平台 | 版本 | 说明 |
| --- | --- | --- | --- |
| `学习台-v1.3-win64.zip` | PC | v1.3 / versionCode 4 | 解压后运行 `学习台.exe`；需要 .NET 10 桌面运行时与 WebView2；含英语四级真题、数分题库与 KaTeX |
| `学习台-v1.5.apk` | Android | v1.5 / versionCode 5 | 可直接传到手机安装；纯离线；含英语四级真题、数分题库与 KaTeX |
| `学习台-手机版-v1.5.zip` | Android | v1.5 / versionCode 5 | APK + 说明文档 + 协议的打包 |

- `SHA256SUMS.txt` 是以上文件的校验值。
- 两个平台的包都只包含本仓库 `content/` 的题库与当前应用代码。
- 本地重新构建：PC 用 `app/pc/build.ps1`，Android 用 `app/android/build.ps1`（签名参数见 README）。
