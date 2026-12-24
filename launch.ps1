param(
    [int]$Port = 47200
)

$ErrorActionPreference = "SilentlyContinue"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppUrl = "http://127.0.0.1:$Port/"
$ProfileDir = Join-Path $RootDir ".edge-profile"

function Test-ServerAlive {
    try {
        $r = Invoke-WebRequest -UseBasicParsing -Uri "${AppUrl}api/health" -TimeoutSec 1
        return ($r.StatusCode -eq 200)
    } catch {
        return $false
    }
}

if (-not (Test-ServerAlive)) {
    $srvScript = Join-Path $RootDir "server.ps1"
    Start-Process powershell -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", $srvScript, "-Port", $Port -WindowStyle Hidden
    for ($i = 0; $i -lt 30; $i++) {
        if (Test-ServerAlive) { break }
        Start-Sleep -Milliseconds 250
    }
}

$EdgeCandidates = @(
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
    "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
)
$EdgeExe = $EdgeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $EdgeExe) {
    Start-Process $AppUrl
    exit 0
}

$args = @(
    "--user-data-dir=`"$ProfileDir`"",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-features=msEdgeStartupBoost",
    "--start-maximized",
    "--start-fullscreen",
    "--app=$AppUrl"
)

$beforeIds = @(Get-Process msedge -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Id)
Start-Process -FilePath $EdgeExe -ArgumentList $args -WindowStyle Maximized

Add-Type -AssemblyName System.Windows.Forms
Add-Type @"
using System;
using System.Runtime.InteropServices;
public struct RECT { public int Left; public int Top; public int Right; public int Bottom; }
public class WinApi {
    [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
    [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);
}
"@

$targetHwnd = [IntPtr]::Zero
for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Milliseconds 200
    $procs = Get-Process msedge -ErrorAction SilentlyContinue | Where-Object {
        $_.MainWindowHandle -ne 0 -and (
            $beforeIds -notcontains $_.Id -or
            $_.MainWindowTitle -like "*Jopsis*" -or
            $_.MainWindowTitle -like "*немецкий*"
        )
    }
    $found = $procs | Select-Object -First 1
    if ($found) {
        $targetHwnd = $found.MainWindowHandle
        break
    }
}

if ($targetHwnd -ne [IntPtr]::Zero) {
    $rect = New-Object RECT
    [WinApi]::GetWindowRect($targetHwnd, [ref]$rect) | Out-Null
    $screen = [System.Windows.Forms.Screen]::FromHandle($targetHwnd).Bounds
    $w = $rect.Right - $rect.Left
    $h = $rect.Bottom - $rect.Top

    if ($w -lt $screen.Width -or $h -lt $screen.Height) {
        [WinApi]::ShowWindow($targetHwnd, 3) | Out-Null
        [WinApi]::SetForegroundWindow($targetHwnd) | Out-Null
        Start-Sleep -Milliseconds 180
        [WinApi]::GetWindowRect($targetHwnd, [ref]$rect) | Out-Null
        $w = $rect.Right - $rect.Left
        $h = $rect.Bottom - $rect.Top
        if ($w -lt $screen.Width -or $h -lt $screen.Height) {
            [System.Windows.Forms.SendKeys]::SendWait("{F11}")
        }
    }
}
