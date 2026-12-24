param(
    [int]$Port = 47200
)

$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$DataDir = Join-Path $RootDir "data"
if (-not (Test-Path $DataDir)) {
    New-Item -ItemType Directory -Path $DataDir -Force | Out-Null
}

$CSharpSource = @'
using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Web.Script.Serialization;

public class ArasakaHttpServer
{
    private readonly string _rootDir;
    private readonly string _stateFile;
    private readonly int _port;
    private readonly object _fileLock = new object();
    private TcpListener _listener;
    private volatile bool _running = false;

    private static readonly Dictionary<string, string> MimeTypes = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
    {
        { ".html", "text/html; charset=utf-8" },
        { ".css",  "text/css; charset=utf-8" },
        { ".js",   "application/javascript; charset=utf-8" },
        { ".json", "application/json; charset=utf-8" },
        { ".svg",  "image/svg+xml" },
        { ".png",  "image/png" },
        { ".jpg",  "image/jpeg" },
        { ".jpeg", "image/jpeg" },
        { ".webp", "image/webp" },
        { ".ico",  "image/x-icon" },
        { ".ttf",  "font/ttf" }
    };

    public ArasakaHttpServer(string rootDir, string stateFile, int port)
    {
        _rootDir = Path.GetFullPath(rootDir);
        _stateFile = stateFile;
        _port = port;
        try { ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12 | (SecurityProtocolType)3072; }
        catch { ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12; }
    }

    public void Run()
    {
        _listener = new TcpListener(IPAddress.Loopback, _port);
        _listener.Start();
        _running = true;

        while (_running)
        {
            try
            {
                if (!_listener.Pending())
                {
                    Thread.Sleep(15);
                    continue;
                }
                TcpClient client = _listener.AcceptTcpClient();
                ThreadPool.QueueUserWorkItem(_ => HandleClient(client));
            }
            catch (SocketException)
            {
                if (!_running) break;
            }
            catch
            {
                if (!_running) break;
            }
        }
    }

    public void Stop()
    {
        _running = false;
        try { if (_listener != null) _listener.Stop(); } catch { }
    }

    private void HandleClient(TcpClient client)
    {
        using (client)
        {
            try
            {
                client.ReceiveTimeout = 30000;
                client.SendTimeout = 30000;
                NetworkStream stream = client.GetStream();

                // Read HTTP headers up to \r\n\r\n
                List<byte> headerBuf = new List<byte>();
                byte[] oneByte = new byte[1];
                int matched = 0;
                while (headerBuf.Count < 65536)
                {
                    int read = stream.Read(oneByte, 0, 1);
                    if (read <= 0) return;
                    byte b = oneByte[0];
                    headerBuf.Add(b);
                    if ((matched == 0 || matched == 2) && b == '\r') matched++;
                    else if ((matched == 1 || matched == 3) && b == '\n') matched++;
                    else matched = (b == '\r') ? 1 : 0;
                    if (matched == 4) break;
                }

                string headerText = Encoding.ASCII.GetString(headerBuf.ToArray());
                string[] lines = headerText.Split(new[] { "\r\n" }, StringSplitOptions.RemoveEmptyEntries);
                if (lines.Length == 0) return;

                string[] reqParts = lines[0].Split(' ');
                if (reqParts.Length < 2) return;
                string method = reqParts[0].ToUpperInvariant();
                string rawTarget = reqParts[1];
                int qIdx = rawTarget.IndexOf('?');
                string path = (qIdx >= 0) ? rawTarget.Substring(0, qIdx) : rawTarget;

                int contentLength = 0;
                for (int i = 1; i < lines.Length; i++)
                {
                    int colon = lines[i].IndexOf(':');
                    if (colon <= 0) continue;
                    string k = lines[i].Substring(0, colon).Trim();
                    string v = lines[i].Substring(colon + 1).Trim();
                    if (k.Equals("Content-Length", StringComparison.OrdinalIgnoreCase))
                    {
                        int.TryParse(v, out contentLength);
                    }
                }

                string bodyText = "";
                if (contentLength > 0 && contentLength < 25 * 1024 * 1024)
                {
                    byte[] bodyBytes = new byte[contentLength];
                    int offset = 0;
                    while (offset < contentLength)
                    {
                        int n = stream.Read(bodyBytes, offset, contentLength - offset);
                        if (n <= 0) break;
                        offset += n;
                    }
                    bodyText = Encoding.UTF8.GetString(bodyBytes, 0, offset);
                }

                if (method == "OPTIONS")
                {
                    SendResponse(stream, 204, "No Content", "text/plain", new byte[0]);
                    return;
                }

                if (path == "/api/health")
                {
                    HandleHealth(stream);
                    return;
                }

                if (path == "/api/state")
                {
                    HandleState(stream, method, bodyText);
                    return;
                }

                if (path == "/api/ai-proxy" && method == "POST")
                {
                    HandleAiProxy(stream, bodyText);
                    return;
                }

                if (path == "/api/update-config")
                {
                    HandleUpdateConfig(stream, method, bodyText);
                    return;
                }

                if (path == "/api/check-update")
                {
                    HandleCheckUpdate(stream);
                    return;
                }

                if (path == "/api/apply-update" && method == "POST")
                {
                    HandleApplyUpdate(stream);
                    return;
                }

                if (path == "/api/install-zip" && method == "POST")
                {
                    HandleInstallZip(stream, bodyText);
                    return;
                }

                if (path == "/api/shutdown" && method == "POST")
                {
                    SendJson(stream, 200, "{\"stopping\":true}");
                    ThreadPool.QueueUserWorkItem(_ => { Thread.Sleep(80); Stop(); });
                    return;
                }

                HandleStatic(stream, path);
            }
            catch (Exception ex)
            {
                try
                {
                    var js = new JavaScriptSerializer();
                    string err = js.Serialize(new Dictionary<string, object> { { "error", ex.Message } });
                    SendJson(client.GetStream(), 500, err);
                }
                catch { }
            }
        }
    }

    private void HandleHealth(NetworkStream stream)
    {
        var js = new JavaScriptSerializer();
        var ollama = ProbeEndpoint("http://127.0.0.1:11434/api/tags");
        var lm = ProbeEndpoint("http://127.0.0.1:1234/v1/models");

        var ollamaModels = new List<string>();
        if (ollama.Item1 && !string.IsNullOrEmpty(ollama.Item2))
        {
            try
            {
                var doc = js.Deserialize<Dictionary<string, object>>(ollama.Item2);
                if (doc != null && doc.ContainsKey("models") && doc["models"] is object[])
                {
                    foreach (object item in (object[])doc["models"])
                    {
                        var d = item as Dictionary<string, object>;
                        if (d != null && d.ContainsKey("name")) ollamaModels.Add(Convert.ToString(d["name"]));
                    }
                }
            }
            catch { }
        }

        var lmModels = new List<string>();
        if (lm.Item1 && !string.IsNullOrEmpty(lm.Item2))
        {
            try
            {
                var doc = js.Deserialize<Dictionary<string, object>>(lm.Item2);
                if (doc != null && doc.ContainsKey("data") && doc["data"] is object[])
                {
                    foreach (object item in (object[])doc["data"])
                    {
                        var d = item as Dictionary<string, object>;
                        if (d != null && d.ContainsKey("id")) lmModels.Add(Convert.ToString(d["id"]));
                    }
                }
            }
            catch { }
        }

        var res = new Dictionary<string, object>
        {
            { "ok", true },
            { "server", "arasaka-deutsch" },
            { "ollama", new Dictionary<string, object> { { "online", ollama.Item1 }, { "models", ollamaModels } } },
            { "lmstudio", new Dictionary<string, object> { { "online", lm.Item1 }, { "models", lmModels } } }
        };
        SendJson(stream, 200, js.Serialize(res));
    }

    private Tuple<bool, string> ProbeEndpoint(string url)
    {
        try
        {
            var req = (HttpWebRequest)WebRequest.Create(url);
            req.Method = "GET";
            req.Timeout = 700;
            req.ReadWriteTimeout = 700;
            using (var resp = (HttpWebResponse)req.GetResponse())
            using (var sr = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
            {
                return Tuple.Create(true, sr.ReadToEnd());
            }
        }
        catch
        {
            return Tuple.Create(false, "");
        }
    }

    private void HandleState(NetworkStream stream, string method, string bodyText)
    {
        if (method == "GET")
        {
            string json = "{}";
            lock (_fileLock)
            {
                if (File.Exists(_stateFile))
                {
                    string content = File.ReadAllText(_stateFile, Encoding.UTF8);
                    if (!string.IsNullOrWhiteSpace(content)) json = content;
                }
            }
            SendJson(stream, 200, json);
            return;
        }

        if (method == "POST")
        {
            if (!string.IsNullOrWhiteSpace(bodyText))
            {
                lock (_fileLock)
                {
                    File.WriteAllText(_stateFile, bodyText, Encoding.UTF8);
                }
            }
            SendJson(stream, 200, "{\"saved\":true}");
            return;
        }

        SendJson(stream, 405, "{\"error\":\"Method not allowed\"}");
    }

    private void HandleAiProxy(NetworkStream stream, string bodyText)
    {
        var js = new JavaScriptSerializer();
        js.MaxJsonLength = 32 * 1024 * 1024;
        var reqObj = js.Deserialize<Dictionary<string, object>>(bodyText);
        string targetUrl = reqObj.ContainsKey("url") ? Convert.ToString(reqObj["url"]) : "";

        bool allowed = targetUrl.StartsWith("http://127.0.0.1:", StringComparison.OrdinalIgnoreCase)
            || targetUrl.StartsWith("http://localhost:", StringComparison.OrdinalIgnoreCase)
            || targetUrl.StartsWith("https://generativelanguage.googleapis.com/", StringComparison.OrdinalIgnoreCase)
            || targetUrl.StartsWith("https://api.openai.com/", StringComparison.OrdinalIgnoreCase)
            || targetUrl.StartsWith("https://openrouter.ai/", StringComparison.OrdinalIgnoreCase);

        if (!allowed)
        {
            SendJson(stream, 400, "{\"error\":\"Target URL not allowed\"}");
            return;
        }

        object payloadObj = reqObj.ContainsKey("payload") ? reqObj["payload"] : new Dictionary<string, object>();
        string payloadJson = js.Serialize(payloadObj);
        byte[] payloadBytes = Encoding.UTF8.GetBytes(payloadJson);

        var webReq = (HttpWebRequest)WebRequest.Create(targetUrl);
        webReq.Method = "POST";
        webReq.ContentType = "application/json; charset=utf-8";
        webReq.Timeout = 180000;
        webReq.ReadWriteTimeout = 180000;
        webReq.ContentLength = payloadBytes.Length;

        if (reqObj.ContainsKey("headers") && reqObj["headers"] is Dictionary<string, object>)
        {
            var hdrs = (Dictionary<string, object>)reqObj["headers"];
            foreach (var kv in hdrs)
            {
                string val = Convert.ToString(kv.Value);
                if (!string.IsNullOrWhiteSpace(val))
                {
                    webReq.Headers[kv.Key] = val;
                }
            }
        }

        using (var rs = webReq.GetRequestStream())
        {
            rs.Write(payloadBytes, 0, payloadBytes.Length);
        }

        try
        {
            using (var webResp = (HttpWebResponse)webReq.GetResponse())
            using (var sr = new StreamReader(webResp.GetResponseStream(), Encoding.UTF8))
            {
                SendJson(stream, (int)webResp.StatusCode, sr.ReadToEnd());
            }
        }
        catch (WebException ex)
        {
            HttpWebResponse errResp = ex.Response as HttpWebResponse;
            if (errResp != null)
            {
                using (errResp)
                using (var sr = new StreamReader(errResp.GetResponseStream(), Encoding.UTF8))
                {
                    string errBody = sr.ReadToEnd();
                    if (string.IsNullOrWhiteSpace(errBody))
                        errBody = js.Serialize(new Dictionary<string, object> { { "error", ex.Message } });
                    SendJson(stream, (int)errResp.StatusCode, errBody);
                }
            }
            else
            {
                string err = js.Serialize(new Dictionary<string, object> { { "error", ex.Message } });
                SendJson(stream, 502, err);
            }
        }
    }

    private void HandleStatic(NetworkStream stream, string rawPath)
    {
        string rel = Uri.UnescapeDataString(rawPath).TrimStart('/');
        if (string.IsNullOrWhiteSpace(rel)) rel = "index.html";
        rel = rel.Replace('/', Path.DirectorySeparatorChar);

        string fullPath = Path.GetFullPath(Path.Combine(_rootDir, rel));
        if (!fullPath.StartsWith(_rootDir, StringComparison.OrdinalIgnoreCase))
        {
            SendJson(stream, 403, "{\"error\":\"Forbidden\"}");
            return;
        }

        if (!File.Exists(fullPath))
        {
            SendJson(stream, 404, "{\"error\":\"Not found\"}");
            return;
        }

        string ext = Path.GetExtension(fullPath);
        string mime = MimeTypes.ContainsKey(ext) ? MimeTypes[ext] : "application/octet-stream";
        byte[] bytes = File.ReadAllBytes(fullPath);
        SendResponse(stream, 200, "OK", mime, bytes);
    }

    private Dictionary<string, object> ReadJsonFile(string path)
    {
        var js = new JavaScriptSerializer();
        js.MaxJsonLength = 32 * 1024 * 1024;
        lock (_fileLock)
        {
            if (!File.Exists(path)) return new Dictionary<string, object>();
            string txt = File.ReadAllText(path, Encoding.UTF8);
            if (string.IsNullOrWhiteSpace(txt)) return new Dictionary<string, object>();
            var obj = js.Deserialize<Dictionary<string, object>>(txt);
            return obj != null ? obj : new Dictionary<string, object>();
        }
    }

    private bool IsProtectedPath(string relUnix)
    {
        string p = relUnix.Replace('\\', '/').TrimStart('/').ToLowerInvariant();
        if (string.IsNullOrEmpty(p)) return true;
        if (p == "data/user-state.json") return true;
        if (p == "update-config.json") return true;
        if (p.StartsWith(".edge-profile/") || p == ".edge-profile") return true;
        if (p.StartsWith("dist/") || p == "dist") return true;
        return false;
    }

    private int CompareVersions(string a, string b)
    {
        string[] pa = (a ?? "0").Split('.');
        string[] pb = (b ?? "0").Split('.');
        int len = Math.Max(pa.Length, pb.Length);
        for (int i = 0; i < len; i++)
        {
            int va = 0;
            int vb = 0;
            if (i < pa.Length) int.TryParse(pa[i], out va);
            if (i < pb.Length) int.TryParse(pb[i], out vb);
            if (va != vb) return va.CompareTo(vb);
        }
        return 0;
    }

    private string DownloadString(string url)
    {
        string sep = url.Contains("?") ? "&" : "?";
        string fullUrl = url + sep + "_ts=" + DateTime.UtcNow.Ticks;
        using (var wc = new WebClient())
        {
            wc.Encoding = Encoding.UTF8;
            wc.Headers["User-Agent"] = "ArasakaDeutschUpdater/1.0";
            return wc.DownloadString(fullUrl);
        }
    }

    private byte[] DownloadBytes(string url)
    {
        string sep = url.Contains("?") ? "&" : "?";
        string fullUrl = url + sep + "_ts=" + DateTime.UtcNow.Ticks;
        using (var wc = new WebClient())
        {
            wc.Headers["User-Agent"] = "ArasakaDeutschUpdater/1.0";
            return wc.DownloadData(fullUrl);
        }
    }

    private List<Dictionary<string, object>> FindNewChapters(Dictionary<string, object> localMan, Dictionary<string, object> remoteMan)
    {
        var localIds = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        if (localMan.ContainsKey("chapters") && localMan["chapters"] is object[])
        {
            foreach (object item in (object[])localMan["chapters"])
            {
                var d = item as Dictionary<string, object>;
                if (d != null && d.ContainsKey("id")) localIds.Add(Convert.ToString(d["id"]));
            }
        }
        var result = new List<Dictionary<string, object>>();
        if (remoteMan.ContainsKey("chapters") && remoteMan["chapters"] is object[])
        {
            foreach (object item in (object[])remoteMan["chapters"])
            {
                var d = item as Dictionary<string, object>;
                if (d != null && d.ContainsKey("id"))
                {
                    string id = Convert.ToString(d["id"]);
                    if (!localIds.Contains(id)) result.Add(d);
                }
            }
        }
        return result;
    }

    private void HandleUpdateConfig(NetworkStream stream, string method, string bodyText)
    {
        var js = new JavaScriptSerializer();
        string cfgPath = Path.Combine(_rootDir, "update-config.json");
        string manPath = Path.Combine(_rootDir, "manifest.json");

        if (method == "POST")
        {
            var req = js.Deserialize<Dictionary<string, object>>(bodyText);
            string url = req != null && req.ContainsKey("manifestUrl") ? Convert.ToString(req["manifestUrl"]).Trim() : "";
            var cfg = new Dictionary<string, object> { { "manifestUrl", url } };
            lock (_fileLock)
            {
                File.WriteAllText(cfgPath, js.Serialize(cfg), Encoding.UTF8);
            }
        }

        var currentCfg = ReadJsonFile(cfgPath);
        var localMan = ReadJsonFile(manPath);
        string manifestUrl = currentCfg.ContainsKey("manifestUrl") ? Convert.ToString(currentCfg["manifestUrl"]) : "";
        string curVer = localMan.ContainsKey("version") ? Convert.ToString(localMan["version"]) : "1.0.0";
        string changelog = localMan.ContainsKey("changelog") ? Convert.ToString(localMan["changelog"]) : "";
        int chCount = (localMan.ContainsKey("chapters") && localMan["chapters"] is object[]) ? ((object[])localMan["chapters"]).Length : 0;

        var res = new Dictionary<string, object>
        {
            { "manifestUrl", manifestUrl },
            { "currentVersion", curVer },
            { "changelog", changelog },
            { "chaptersCount", chCount }
        };
        SendJson(stream, 200, js.Serialize(res));
    }

    private void HandleCheckUpdate(NetworkStream stream)
    {
        var js = new JavaScriptSerializer();
        var cfg = ReadJsonFile(Path.Combine(_rootDir, "update-config.json"));
        var localMan = ReadJsonFile(Path.Combine(_rootDir, "manifest.json"));
        string manifestUrl = cfg.ContainsKey("manifestUrl") ? Convert.ToString(cfg["manifestUrl"]).Trim() : "";
        string curVer = localMan.ContainsKey("version") ? Convert.ToString(localMan["version"]) : "1.0.0";

        if (string.IsNullOrEmpty(manifestUrl))
        {
            SendJson(stream, 200, js.Serialize(new Dictionary<string, object>
            {
                { "configured", false },
                { "hasUpdate", false },
                { "currentVersion", curVer }
            }));
            return;
        }

        try
        {
            string remoteJson = DownloadString(manifestUrl);
            var remoteMan = js.Deserialize<Dictionary<string, object>>(remoteJson);
            string remVer = remoteMan != null && remoteMan.ContainsKey("version") ? Convert.ToString(remoteMan["version"]) : curVer;
            string remLog = remoteMan != null && remoteMan.ContainsKey("changelog") ? Convert.ToString(remoteMan["changelog"]) : "";
            var newChapters = remoteMan != null ? FindNewChapters(localMan, remoteMan) : new List<Dictionary<string, object>>();
            bool hasUpdate = CompareVersions(remVer, curVer) > 0 || newChapters.Count > 0;

            SendJson(stream, 200, js.Serialize(new Dictionary<string, object>
            {
                { "configured", true },
                { "hasUpdate", hasUpdate },
                { "currentVersion", curVer },
                { "remoteVersion", remVer },
                { "changelog", remLog },
                { "newChapters", newChapters }
            }));
        }
        catch (Exception ex)
        {
            SendJson(stream, 200, js.Serialize(new Dictionary<string, object>
            {
                { "configured", true },
                { "hasUpdate", false },
                { "currentVersion", curVer },
                { "error", ex.Message }
            }));
        }
    }

    private int ExtractZipBytesSafe(byte[] zipBytes)
    {
        int updatedCount = 0;
        using (var ms = new MemoryStream(zipBytes))
        using (var archive = new ZipArchive(ms, ZipArchiveMode.Read))
        {
            // Определяем единый корневой префикс (если архив скачан с GitHub вида repo-main/)
            string prefix = "";
            foreach (var entry in archive.Entries)
            {
                string name = entry.FullName.Replace('\\', '/');
                if (name.EndsWith("/manifest.json", StringComparison.OrdinalIgnoreCase))
                {
                    int idx = name.IndexOf('/');
                    if (idx > 0 && name.Substring(idx + 1).Equals("manifest.json", StringComparison.OrdinalIgnoreCase))
                    {
                        prefix = name.Substring(0, idx + 1);
                    }
                    break;
                }
            }

            foreach (var entry in archive.Entries)
            {
                string rawName = entry.FullName.Replace('\\', '/');
                if (string.IsNullOrEmpty(entry.Name) || rawName.EndsWith("/")) continue;
                string relUnix = (!string.IsNullOrEmpty(prefix) && rawName.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                    ? rawName.Substring(prefix.Length)
                    : rawName;

                if (IsProtectedPath(relUnix)) continue;

                string targetPath = Path.GetFullPath(Path.Combine(_rootDir, relUnix.Replace('/', Path.DirectorySeparatorChar)));
                if (!targetPath.StartsWith(_rootDir, StringComparison.OrdinalIgnoreCase)) continue;

                string dir = Path.GetDirectoryName(targetPath);
                if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);

                lock (_fileLock)
                {
                    using (var zs = entry.Open())
                    using (var fs = File.Create(targetPath))
                    {
                        zs.CopyTo(fs);
                    }
                }
                updatedCount++;
            }
        }
        return updatedCount;
    }

    private void HandleApplyUpdate(NetworkStream stream)
    {
        var js = new JavaScriptSerializer();
        var cfg = ReadJsonFile(Path.Combine(_rootDir, "update-config.json"));
        var oldMan = ReadJsonFile(Path.Combine(_rootDir, "manifest.json"));
        string manifestUrl = cfg.ContainsKey("manifestUrl") ? Convert.ToString(cfg["manifestUrl"]).Trim() : "";
        if (string.IsNullOrEmpty(manifestUrl))
        {
            SendJson(stream, 400, "{\"error\":\"Не задан URL источника обновлений\"}");
            return;
        }

        string remoteJson = DownloadString(manifestUrl);
        var remoteMan = js.Deserialize<Dictionary<string, object>>(remoteJson);
        string zipUrl = remoteMan.ContainsKey("zipUrl") ? Convert.ToString(remoteMan["zipUrl"]).Trim() : "";
        var newChapters = FindNewChapters(oldMan, remoteMan);
        int count = 0;

        if (!string.IsNullOrEmpty(zipUrl))
        {
            byte[] zipBytes = DownloadBytes(zipUrl);
            count = ExtractZipBytesSafe(zipBytes);
        }
        else if (remoteMan.ContainsKey("files") && remoteMan["files"] is object[])
        {
            string baseUrl = remoteMan.ContainsKey("baseUrl") ? Convert.ToString(remoteMan["baseUrl"]).Trim() : "";
            if (string.IsNullOrEmpty(baseUrl))
            {
                int lastSlash = manifestUrl.LastIndexOf('/');
                baseUrl = (lastSlash > 0) ? manifestUrl.Substring(0, lastSlash + 1) : "";
            }
            if (!baseUrl.EndsWith("/")) baseUrl += "/";

            foreach (object item in (object[])remoteMan["files"])
            {
                string relUnix = Convert.ToString(item).Replace('\\', '/').TrimStart('/');
                if (IsProtectedPath(relUnix)) continue;
                string targetPath = Path.GetFullPath(Path.Combine(_rootDir, relUnix.Replace('/', Path.DirectorySeparatorChar)));
                if (!targetPath.StartsWith(_rootDir, StringComparison.OrdinalIgnoreCase)) continue;

                string fileUrl = baseUrl + Uri.EscapeUriString(relUnix);
                byte[] fileBytes = DownloadBytes(fileUrl);
                string dir = Path.GetDirectoryName(targetPath);
                if (!Directory.Exists(dir)) Directory.CreateDirectory(dir);
                lock (_fileLock)
                {
                    File.WriteAllBytes(targetPath, fileBytes);
                }
                count++;
            }
        }

        string remVer = remoteMan.ContainsKey("version") ? Convert.ToString(remoteMan["version"]) : "";
        SendJson(stream, 200, js.Serialize(new Dictionary<string, object>
        {
            { "updated", true },
            { "filesUpdated", count },
            { "newVersion", remVer },
            { "newChapters", newChapters }
        }));
    }

    private void HandleInstallZip(NetworkStream stream, string bodyText)
    {
        var js = new JavaScriptSerializer();
        js.MaxJsonLength = 32 * 1024 * 1024;
        var oldMan = ReadJsonFile(Path.Combine(_rootDir, "manifest.json"));
        var req = js.Deserialize<Dictionary<string, object>>(bodyText);
        string b64 = req != null && req.ContainsKey("base64Zip") ? Convert.ToString(req["base64Zip"]) : "";
        if (string.IsNullOrEmpty(b64))
        {
            SendJson(stream, 400, "{\"error\":\"Пустой ZIP файл\"}");
            return;
        }
        int comma = b64.IndexOf(',');
        if (comma >= 0) b64 = b64.Substring(comma + 1);

        byte[] zipBytes = Convert.FromBase64String(b64);
        int count = ExtractZipBytesSafe(zipBytes);
        var newMan = ReadJsonFile(Path.Combine(_rootDir, "manifest.json"));
        var newChapters = FindNewChapters(oldMan, newMan);
        string newVer = newMan.ContainsKey("version") ? Convert.ToString(newMan["version"]) : "";

        SendJson(stream, 200, js.Serialize(new Dictionary<string, object>
        {
            { "updated", true },
            { "filesUpdated", count },
            { "newVersion", newVer },
            { "newChapters", newChapters }
        }));
    }

    private void SendJson(NetworkStream stream, int code, string json)
    {
        byte[] bytes = Encoding.UTF8.GetBytes(json);
        SendResponse(stream, code, code >= 400 ? "Error" : "OK", "application/json; charset=utf-8", bytes);
    }

    private void SendResponse(NetworkStream stream, int code, string reason, string contentType, byte[] body)
    {
        var sb = new StringBuilder();
        sb.AppendFormat("HTTP/1.1 {0} {1}\r\n", code, reason);
        sb.AppendFormat("Content-Type: {0}\r\n", contentType);
        sb.AppendFormat("Content-Length: {0}\r\n", body.Length);
        sb.Append("Access-Control-Allow-Origin: *\r\n");
        sb.Append("Access-Control-Allow-Headers: Content-Type, Authorization, x-api-key\r\n");
        sb.Append("Access-Control-Allow-Methods: GET, POST, OPTIONS\r\n");
        sb.Append("Cache-Control: no-store\r\n");
        sb.Append("Connection: close\r\n\r\n");

        byte[] headerBytes = Encoding.ASCII.GetBytes(sb.ToString());
        stream.Write(headerBytes, 0, headerBytes.Length);
        if (body.Length > 0) stream.Write(body, 0, body.Length);
        stream.Flush();
    }
}
'@

Add-Type -TypeDefinition $CSharpSource -ReferencedAssemblies @("System.Web.Extensions", "System.IO.Compression", "System.IO.Compression.FileSystem")

$StateFile = Join-Path $DataDir "user-state.json"
$Server = New-Object ArasakaHttpServer($RootDir, $StateFile, $Port)

Write-Host "==========================================================" -ForegroundColor DarkRed
Write-Host "  JOPSIS НЕМЕЦКИЙ // LOCAL SERVER ACTIVE" -ForegroundColor Yellow
Write-Host "  Endpoint : http://127.0.0.1:$Port/" -ForegroundColor White
Write-Host "  Data Dir : $DataDir" -ForegroundColor Gray
Write-Host "  Close this window to stop the local server." -ForegroundColor DarkGray
Write-Host "==========================================================" -ForegroundColor DarkRed

try {
    $Server.Run()
}
finally {
    $Server.Stop()
}
