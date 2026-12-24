using System;
using System.Drawing;
using System.IO;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace StudyDesk
{
    /// <summary>
    /// 独立窗口宿主：用 Edge WebView2 渲染 web/ 里的题库界面。
    /// 题库放在 exe 旁边的 web 文件夹，新增科目只改 web/banks，不用重新编译。
    /// </summary>
    public class MainForm : Form
    {
        private readonly WebView2 web = new WebView2();
        private string webRoot;
        private bool fullscreen;
        private Rectangle boundsBeforeFullscreen;
        private FormWindowState stateBeforeFullscreen;

        private static readonly string AppDataDir =
            Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "StudyDesk");

        /// <summary>版本号：优先读 exe 旁 web/version.json（build.ps1 写入），否则用程序集版本</summary>
        private static readonly string AppVersion = ResolveVersion();

        private static string ResolveVersion()
        {
            try
            {
                var f = Path.Combine(AppContext.BaseDirectory, "web", "version.json");
                if (File.Exists(f))
                {
                    using (var doc = JsonDocument.Parse(File.ReadAllText(f)))
                    {
                        JsonElement el;
                        if (doc.RootElement.TryGetProperty("versionName", out el))
                        {
                            var s = el.GetString();
                            if (!string.IsNullOrWhiteSpace(s)) return s;
                        }
                    }
                }
            }
            catch { }
            return (System.Reflection.Assembly.GetExecutingAssembly().GetName().Version ?? new Version(1, 0)).ToString(3);
        }

        public MainForm()
        {
            Text = "学习台  ·  v" + AppVersion;
            Width = 1300;
            Height = 860;
            MinimumSize = new Size(1040, 700);
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = ColorTranslator.FromHtml("#F6F4EE");
            KeyPreview = true;

            web.Dock = DockStyle.Fill;
            Controls.Add(web);

            Load += async (s, e) => await InitAsync();
            KeyDown += OnKeyDown;
            FormClosing += (s, e) => SaveWinState();
        }

        protected override void OnResize(EventArgs e)
        {
            base.OnResize(e);
            // 手工同步一次，避免 WebView2 在某些 DPI 设置下没跟上窗口尺寸
            if (web != null && ClientSize.Width > 0 && ClientSize.Height > 0)
            {
                web.Bounds = new Rectangle(0, 0, ClientSize.Width, ClientSize.Height);
            }
            Dbg("resize client=" + ClientSize.Width + "x" + ClientSize.Height + " web=" + web.Width + "x" + web.Height);
        }

        private static void Dbg(string s)
        {
            if (Environment.GetEnvironmentVariable("STUDYDESK_DEBUG") != "1") return;
            try
            {
                File.AppendAllText(Path.Combine(Path.GetTempPath(), "studydesk-debug.log"),
                    DateTime.Now.ToString("HH:mm:ss.fff") + " " + s + Environment.NewLine);
            }
            catch { }
        }

        private static string ResolveWebRoot()
        {
            var bases = new[]
            {
                AppContext.BaseDirectory,
                Path.Combine(AppContext.BaseDirectory, ".."),
                Path.Combine(AppContext.BaseDirectory, "..", ".."),
                Path.Combine(AppContext.BaseDirectory, "..", "..", "..")
            };
            foreach (var b in bases)
            {
                var p = Path.GetFullPath(Path.Combine(b, "web"));
                if (File.Exists(Path.Combine(p, "index.html"))) return p;
            }
            return null;
        }

        private async Task InitAsync()
        {
            webRoot = ResolveWebRoot();
            if (webRoot == null)
            {
                MessageBox.Show(this,
                    "找不到题库目录 web。\n请把 学习台.exe 和 web 文件夹放在同一层目录里。",
                    "学习台", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
                return;
            }

            try
            {
                var userData = Path.Combine(AppDataDir, "WebView2");
                Directory.CreateDirectory(userData);
                var env = await CoreWebView2Environment.CreateAsync(null, userData);
                await web.EnsureCoreWebView2Async(env);

                var core = web.CoreWebView2;
                var st = core.Settings;
                st.AreDefaultContextMenusEnabled = false;
                st.AreDevToolsEnabled = true;
                st.IsStatusBarEnabled = false;
                st.IsZoomControlEnabled = false;
                st.AreBrowserAcceleratorKeysEnabled = false;
                st.IsSwipeNavigationEnabled = false;

                core.SetVirtualHostNameToFolderMapping("study.local", webRoot, CoreWebView2HostResourceAccessKind.Allow);
                core.DocumentTitleChanged += (s, e) =>
                {
                    var title = core.DocumentTitle;
                    if (string.IsNullOrWhiteSpace(title)) title = "学习台";
                    // 页面标题形如「填空题 · 第 1 组 — 学习台」，窗口标题里去掉重复的应用名
                    title = title.Replace(" — 学习台", "").Trim();
                    Text = title + "  ·  v" + AppVersion;
                };
                core.NavigationCompleted += async (s, e) =>
                {
                    try
                    {
                        var inner = await core.ExecuteScriptAsync("window.innerWidth+'x'+window.innerHeight+' dpr='+devicePixelRatio");
                        Dbg("inner=" + inner + " client=" + ClientSize.Width + "x" + ClientSize.Height);
                    }
                    catch { }
                };
                core.DownloadStarting += OnDownloadStarting;
                core.WebMessageReceived += OnWebMessageReceived;

                // WebView2 是独立子窗口，会吃掉按键，用消息过滤器接 F11
                Application.AddMessageFilter(new F11Filter(this));

                web.DefaultBackgroundColor = ColorTranslator.FromHtml("#F6F4EE");
                RestoreWinState();
                web.Source = new Uri("https://study.local/index.html");
            }
            catch (WebView2RuntimeNotFoundException)
            {
                MessageBox.Show(this,
                    "这台电脑缺少 WebView2 运行时。\n安装 Microsoft Edge WebView2 Runtime 后即可打开。",
                    "学习台", MessageBoxButtons.OK, MessageBoxIcon.Warning);
                Close();
            }
            catch (Exception ex)
            {
                MessageBox.Show(this, "初始化失败：" + ex.Message, "学习台", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
        }

        private void OnDownloadStarting(object sender, CoreWebView2DownloadStartingEventArgs e)
        {
            e.Handled = true;
            var suggested = "学习台进度.json";
            try
            {
                var p = e.DownloadOperation.ResultFilePath;
                if (!string.IsNullOrEmpty(p)) suggested = Path.GetFileName(p);
            }
            catch { }

            using (var dlg = new SaveFileDialog
            {
                Title = "保存进度文件",
                FileName = suggested,
                Filter = "JSON 文件|*.json|所有文件|*.*",
                InitialDirectory = Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments)
            })
            {
                if (dlg.ShowDialog(this) == DialogResult.OK)
                {
                    e.ResultFilePath = dlg.FileName;
                }
                else
                {
                    e.Cancel = true;
                }
            }
        }

        private void OnKeyDown(object sender, KeyEventArgs e)
        {
            if (e.KeyCode == Keys.F11)
            {
                ToggleFullscreen();
                e.Handled = true;
                e.SuppressKeyPress = true;
            }
        }

        /// <summary>网页里的按钮 → 宿主能力（全屏 / 打开题库目录），后续要加别的宿主能力也走这里。</summary>
        private void OnWebMessageReceived(object sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            string cmd = null;
            try { cmd = e.TryGetWebMessageAsString(); } catch { }
            if (string.IsNullOrEmpty(cmd)) return;
            switch (cmd)
            {
                case "fullscreen":
                    ToggleFullscreen();
                    break;
                case "openBanks":
                    OpenFolder(Path.Combine(webRoot, "banks"));
                    break;
                case "openData":
                    OpenFolder(AppDataDir);
                    break;
                case "quit":
                    Close();
                    break;
            }
        }

        private void OpenFolder(string path)
        {
            try
            {
                if (!Directory.Exists(path)) Directory.CreateDirectory(path);
                System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
                {
                    FileName = path,
                    UseShellExecute = true
                });
            }
            catch (Exception ex)
            {
                MessageBox.Show(this, "打不开目录：" + ex.Message, "学习台");
            }
        }

        private sealed class F11Filter : IMessageFilter
        {
            private readonly MainForm form;
            public F11Filter(MainForm f) { form = f; }
            public bool PreFilterMessage(ref Message m)
            {
                const int WM_KEYDOWN = 0x0100;
                const int WM_SYSKEYDOWN = 0x0104;
                if (m.Msg == WM_KEYDOWN || m.Msg == WM_SYSKEYDOWN)
                {
                    if ((Keys)m.WParam == Keys.F11)
                    {
                        form.ToggleFullscreen();
                        return true;
                    }
                }
                return false;
            }
        }

        private void ToggleFullscreen()
        {
            if (!fullscreen)
            {
                boundsBeforeFullscreen = Bounds;
                stateBeforeFullscreen = WindowState;
                FormBorderStyle = FormBorderStyle.None;
                WindowState = FormWindowState.Maximized;
                fullscreen = true;
            }
            else
            {
                FormBorderStyle = FormBorderStyle.Sizable;
                WindowState = stateBeforeFullscreen == FormWindowState.Minimized
                    ? FormWindowState.Normal
                    : stateBeforeFullscreen;
                Bounds = boundsBeforeFullscreen;
                fullscreen = false;
            }
        }

        private sealed class WinState
        {
            public int X { get; set; }
            public int Y { get; set; }
            public int W { get; set; }
            public int H { get; set; }
            public bool Maximized { get; set; }
        }

        private void RestoreWinState()
        {
            try
            {
                var file = Path.Combine(AppDataDir, "window.json");
                if (File.Exists(file))
                {
                    var st = JsonSerializer.Deserialize<WinState>(File.ReadAllText(file));
                    if (st != null && st.W >= MinimumSize.Width && st.H >= MinimumSize.Height)
                    {
                        var screen = Screen.FromPoint(new Point(st.X + 40, st.Y + 40)).WorkingArea;
                        if (st.X > screen.Left - 200 && st.Y > screen.Top - 200)
                        {
                            StartPosition = FormStartPosition.Manual;
                            Bounds = new Rectangle(st.X, st.Y, st.W, st.H);
                            if (st.Maximized) WindowState = FormWindowState.Maximized;
                            return;
                        }
                    }
                }
            }
            catch { }

            // 首次运行：整屏铺开最舒服（正文区越宽越好），之后记住用户调整过的尺寸
            try
            {
                var wa = Screen.PrimaryScreen.WorkingArea;
                StartPosition = FormStartPosition.Manual;
                Bounds = new Rectangle(wa.X + 40, wa.Y + 40, Math.Max(MinimumSize.Width, wa.Width - 120), Math.Max(MinimumSize.Height, wa.Height - 120));
                WindowState = FormWindowState.Maximized;
            }
            catch { }
        }

        private void SaveWinState()
        {
            try
            {
                Directory.CreateDirectory(AppDataDir);
                var b = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
                var st = new WinState
                {
                    X = b.X,
                    Y = b.Y,
                    W = b.Width,
                    H = b.Height,
                    Maximized = WindowState == FormWindowState.Maximized
                };
                File.WriteAllText(Path.Combine(AppDataDir, "window.json"), JsonSerializer.Serialize(st));
            }
            catch { }
        }
    }
}
