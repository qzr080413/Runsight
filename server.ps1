param(
  [string]$Root = "",
  [string]$DataPath = "",
  [int]$Port = 0,
  [switch]$NoBrowser,
  [int]$IdleSeconds = 90
)

$ErrorActionPreference = "Stop"

if ([string]::IsNullOrWhiteSpace($Root)) {
  if ($PSScriptRoot) { $Root = $PSScriptRoot } else { $Root = Split-Path -Parent $MyInvocation.MyCommand.Definition }
}
$Root = [System.IO.Path]::GetFullPath($Root)
$WebRoot = [System.IO.Path]::Combine($Root, "web")

if ([string]::IsNullOrWhiteSpace($DataPath)) { $DataPath = [System.IO.Path]::Combine($Root, "data.json") }
$DataPath = [System.IO.Path]::GetFullPath($DataPath)
$DataDir = [System.IO.Path]::GetDirectoryName($DataPath)
if (-not [System.IO.Directory]::Exists($DataDir)) { [System.IO.Directory]::CreateDirectory($DataDir) | Out-Null }

$enc = New-Object System.Text.UTF8Encoding($false)

$Mime = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "text/javascript; charset=utf-8"
  ".mjs"  = "text/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".ico"  = "image/x-icon"
  ".txt"  = "text/plain; charset=utf-8"
}

$StatusText = @{
  200 = "OK"; 204 = "No Content"; 400 = "Bad Request"; 403 = "Forbidden"
  404 = "Not Found"; 405 = "Method Not Allowed"; 413 = "Payload Too Large"
  500 = "Internal Server Error"; 507 = "Insufficient Storage"
}

function Send-Response($stream, [int]$status, [string]$type, [byte[]]$body) {
  if ($null -eq $body) { $body = New-Object byte[] 0 }
  $text = $StatusText[$status]
  if (-not $text) { $text = "OK" }
  $head = "HTTP/1.1 $status $text`r`nContent-Type: $type`r`nContent-Length: $($body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
  $hb = $enc.GetBytes($head)
  $stream.Write($hb, 0, $hb.Length)
  if ($body.Length -gt 0) { $stream.Write($body, 0, $body.Length) }
  $stream.Flush()
}

function Send-Json($stream, [int]$status, [string]$json) {
  Send-Response $stream $status "application/json; charset=utf-8" ($enc.GetBytes($json))
}

function Read-Request($stream) {
  $buffer = New-Object byte[] 8192
  $ms = New-Object System.IO.MemoryStream
  $headerEnd = -1
  $contentLength = 0
  $arr = $null

  while ($true) {
    $read = $stream.Read($buffer, 0, $buffer.Length)
    if ($read -le 0) { break }
    $ms.Write($buffer, 0, $read)
    $arr = $ms.ToArray()

    if ($headerEnd -lt 0) {
      for ($i = 0; $i -le ($arr.Length - 4); $i++) {
        if ($arr[$i] -eq 13 -and $arr[$i+1] -eq 10 -and $arr[$i+2] -eq 13 -and $arr[$i+3] -eq 10) {
          $headerEnd = $i + 4
          break
        }
      }
      if ($headerEnd -ge 0) {
        $headText = $enc.GetString($arr, 0, $headerEnd)
        foreach ($line in ($headText -split "`r`n")) {
          if ($line -imatch "^Content-Length:\s*(\d+)") { $contentLength = [int]$Matches[1] }
        }
      }
    }

    if ($headerEnd -ge 0 -and ($arr.Length - $headerEnd) -ge $contentLength) { break }
    if ($ms.Length -gt 20971520) { break }
  }

  if ($null -eq $arr -or $headerEnd -lt 0) { return $null }

  $headText = $enc.GetString($arr, 0, $headerEnd)
  $lines = $headText -split "`r`n"
  $requestLine = $lines[0]
  $parts = $requestLine -split " "
  if ($parts.Length -lt 2) { return $null }

  $bodyBytes = New-Object byte[] $contentLength
  if ($contentLength -gt 0 -and ($arr.Length - $headerEnd) -ge $contentLength) {
    [Array]::Copy($arr, $headerEnd, $bodyBytes, 0, $contentLength)
  }

  return @{
    Method = $parts[0].ToUpper()
    Target = $parts[1]
    Body   = $bodyBytes
  }
}

function Test-JsonText([string]$text) {
  if ([string]::IsNullOrWhiteSpace($text)) { return $false }
  try { $null = ConvertFrom-Json -InputObject $text -ErrorAction Stop; return $true } catch { return $false }
}

function Save-Data([string]$text, [string]$path) {
  $tmp = $path + ".tmp"
  $bak = $path + ".bak"
  [System.IO.File]::WriteAllText($tmp, $text, $enc)
  if ([System.IO.File]::Exists($path)) {
    [System.IO.File]::Copy($path, $bak, $true)
    [System.IO.File]::Delete($path)
  }
  [System.IO.File]::Move($tmp, $path)
}

function Handle-ApiState($stream, $req) {
  if ($req.Method -eq "GET") {
    if (-not [System.IO.File]::Exists($DataPath)) {
      Send-Json $stream 200 '{"exists":false}'
      return
    }
    $raw = [System.IO.File]::ReadAllText($DataPath, $enc)
    if (-not (Test-JsonText $raw)) {
      $stamp = (Get-Date).ToString("yyyyMMdd-HHmmss")
      $backup = $DataPath + ".broken." + $stamp + ".json"
      try { [System.IO.File]::Move($DataPath, $backup) } catch { }
      $payload = '{"exists":false,"corrupt":true,"backup":' + (ConvertTo-Json $backup -Compress) + '}'
      Send-Json $stream 200 $payload
      [Console]::Out.WriteLine("CORRUPT " + $backup)
      [Console]::Out.Flush()
      return
    }
    Send-Json $stream 200 ('{"exists":true,"data":' + $raw + '}')
    return
  }

  if ($req.Method -eq "POST") {
    if ($req.Body.Length -eq 0) { Send-Json $stream 400 '{"ok":false,"error":"empty body"}'; return }
    if ($req.Body.Length -gt 8388608) { Send-Json $stream 413 '{"ok":false,"error":"too large"}'; return }
    $text = $enc.GetString($req.Body)
    if (-not (Test-JsonText $text)) {
      Send-Json $stream 400 '{"ok":false,"error":"invalid json"}'
      return
    }
    try {
      Save-Data $text $DataPath
    } catch {
      Send-Json $stream 500 ('{"ok":false,"error":' + (ConvertTo-Json ([string]$_.Exception.Message) -Compress) + '}')
      return
    }
    Send-Json $stream 200 '{"ok":true}'
    return
  }

  Send-Json $stream 405 '{"ok":false,"error":"method not allowed"}'
}

function Handle-Static($stream, $path) {
  $rel = $path
  if ($rel.StartsWith("/")) { $rel = $rel.Substring(1) }
  if ([string]::IsNullOrWhiteSpace($rel)) { $rel = "index.html" }
  $rel = $rel -replace "\?.*$", ""

  if ($rel.Contains("..")) { Send-Json $stream 404 '{"ok":false,"error":"not found"}'; return }
  if ($rel.Contains(":") -or $rel.StartsWith("/") -or $rel.StartsWith("\")) {
    Send-Json $stream 404 '{"ok":false,"error":"not found"}'
    return
  }

  $full = [System.IO.Path]::Combine($WebRoot, $rel.Replace("/", [System.IO.Path]::DirectorySeparatorChar))
  $full = [System.IO.Path]::GetFullPath($full)
  if (-not $full.StartsWith($WebRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
    Send-Json $stream 404 '{"ok":false,"error":"not found"}'
    return
  }
  if (-not [System.IO.File]::Exists($full)) {
    Send-Json $stream 404 '{"ok":false,"error":"not found"}'
    return
  }

  $ext = [System.IO.Path]::GetExtension($full).ToLower()
  $type = $Mime[$ext]
  if (-not $type) { $type = "application/octet-stream" }
  $bytes = [System.IO.File]::ReadAllBytes($full)
  Send-Response $stream 200 $type $bytes
}

function Find-Edge() {
  $candidates = @(
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
  )
  foreach ($c in $candidates) { if ([System.IO.File]::Exists($c)) { return $c } }
  return $null
}

# ---------- lock: reuse a running instance ----------
$lockFile = [System.IO.Path]::Combine($Root, ".running")

if (-not $NoBrowser -and [System.IO.File]::Exists($lockFile)) {
  $oldPort = 0
  try { $oldPort = [int]([System.IO.File]::ReadAllText($lockFile).Trim()) } catch { $oldPort = 0 }
  if ($oldPort -gt 0) {
    try {
      $resp = Invoke-WebRequest -Uri ("http://127.0.0.1:" + $oldPort + "/api/ping") -UseBasicParsing -TimeoutSec 2
      if ($resp.StatusCode -eq 200) {
        $edge = Find-Edge
        if ($edge) {
          Start-Process -FilePath $edge -ArgumentList ("--app=http://127.0.0.1:" + $oldPort + "/", "--user-data-dir=" + ([System.IO.Path]::Combine($Root, ".browser-profile")), "--window-size=1280,880") | Out-Null
          exit 0
        }
      }
    } catch { }
  }
}

# ---------- bind ----------
$listener = $null
$startPort = 18730
if ($Port -gt 0) { $startPort = $Port }
for ($p = $startPort; $p -lt ($startPort + 60); $p++) {
  try {
    $l = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $p)
    $l.Start()
    $listener = $l
    $Port = $p
    break
  } catch { }
}
if ($null -eq $listener) { [Console]::Error.WriteLine("no free port"); exit 1 }

[System.IO.File]::WriteAllText($lockFile, [string]$Port, $enc)
[Console]::Out.WriteLine("READY " + $Port)
[Console]::Out.Flush()

$url = "http://127.0.0.1:" + $Port + "/"
$edgeProc = $null
if (-not $NoBrowser) {
  $edge = Find-Edge
  if ($edge) {
    $edgeArgs = @("--app=" + $url, "--user-data-dir=" + ([System.IO.Path]::Combine($Root, ".browser-profile")), "--window-size=1280,880", "--no-first-run")
    $edgeProc = Start-Process -FilePath $edge -ArgumentList $edgeArgs -PassThru
  } else {
    Start-Process $url
  }
}

# ---------- serve ----------
$last = Get-Date
$everServed = $false

while ($true) {
  $idle = ((Get-Date) - $last).TotalSeconds
  if ($idle -gt $IdleSeconds) { break }
  if ($null -ne $edgeProc -and $edgeProc.HasExited -and $everServed -and $idle -gt 15) { break }

  if (-not $listener.Pending()) { Start-Sleep -Milliseconds 40; continue }

  $client = $listener.AcceptTcpClient()
  $last = Get-Date
  $everServed = $true

  try {
    $stream = $client.GetStream()
    $stream.ReadTimeout = 5000
    $req = Read-Request $stream
    if ($null -ne $req) {
      $path = $req.Target
      if ($path.StartsWith("/api/state")) { Handle-ApiState $stream $req }
      elseif ($path.StartsWith("/api/ping")) { Send-Json $stream 200 '{"ok":true}' }
      elseif ($path.StartsWith("/api/info")) {
        $exists = [System.IO.File]::Exists($DataPath)
        $payload = '{"ok":true,"dataPath":' + (ConvertTo-Json $DataPath -Compress) + ',"exists":' + $(if ($exists) { "true" } else { "false" }) + ',"port":' + $Port + '}'
        Send-Json $stream 200 $payload
      }
      else { Handle-Static $stream $path }
    }
  } catch { }
  finally {
    try { $client.Close() } catch { }
  }
}

try { $listener.Stop() } catch { }
try { if ([System.IO.File]::Exists($lockFile)) { [System.IO.File]::Delete($lockFile) } } catch { }
try { if ([System.IO.File]::Exists($DataPath + ".tmp")) { [System.IO.File]::Delete($DataPath + ".tmp") } } catch { }