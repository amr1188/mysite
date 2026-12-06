<#
.SYNOPSIS
  Serves the site locally over HTTP on http://localhost:8080.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts\serve.ps1
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts\serve.ps1 -Port 3000 -Open
#>
[CmdletBinding()]
param(
  [int]$Port = 8080,
  [switch]$Open,
  [string]$Root = ''
)

if ([string]::IsNullOrWhiteSpace($Root)) {
  $scriptDir = $PSScriptRoot
  if ([string]::IsNullOrWhiteSpace($scriptDir)) {
    $scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
  }
  $Root = Split-Path -Parent $scriptDir
}

$ErrorActionPreference = 'Stop'
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")

try {
  $listener.Start()
} catch {
  Write-Host "Could not start on port $Port. Another process may be using it." -ForegroundColor Red
  exit 1
}

$url = "http://localhost:$Port/"
Write-Host "Serving $Root" -ForegroundColor Cyan
Write-Host "Local: $url" -ForegroundColor Green
Write-Host 'Press Ctrl+C to stop.'

if ($Open) { Start-Process $url }

$rootFull = [System.IO.Path]::GetFullPath($Root)

while ($listener.IsListening) {
  try {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $path = [System.Uri]::UnescapeDataString($request.Url.LocalPath)
    if ([string]::IsNullOrEmpty($path) -or $path -eq '/') { $path = '/index.html' }

    $relative = $path.TrimStart('/') -replace '/', '\'
    $file = [System.IO.Path]::GetFullPath((Join-Path $rootFull $relative))

    if ($file.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase) -and
        (Test-Path -LiteralPath $file -PathType Leaf)) {
      $extension = [System.IO.Path]::GetExtension($file).ToLowerInvariant()
      $mime = switch ($extension) {
        '.html'        { 'text/html; charset=utf-8' }
        '.css'         { 'text/css; charset=utf-8' }
        '.js'          { 'application/javascript; charset=utf-8' }
        '.json'        { 'application/json; charset=utf-8' }
        '.webmanifest' { 'application/manifest+json; charset=utf-8' }
        '.txt'         { 'text/plain; charset=utf-8' }
        '.xml'         { 'application/xml; charset=utf-8' }
        '.svg'         { 'image/svg+xml' }
        '.png'         { 'image/png' }
        '.jpg'         { 'image/jpeg' }
        '.jpeg'        { 'image/jpeg' }
        '.gif'         { 'image/gif' }
        '.ico'         { 'image/x-icon' }
        '.woff'        { 'font/woff' }
        '.woff2'       { 'font/woff2' }
        '.ttf'         { 'font/ttf' }
        default        { 'application/octet-stream' }
      }

      $bytes = [System.IO.File]::ReadAllBytes($file)
      $response.ContentType = $mime
      $response.ContentLength64 = $bytes.Length
      $response.Headers.Add('Cache-Control', 'no-cache')
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $response.StatusCode = 404
      $body = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
      $response.ContentType = 'text/plain; charset=utf-8'
      $response.OutputStream.Write($body, 0, $body.Length)
    }

    $response.OutputStream.Close()
  } catch {
    Write-Host "Request error: $($_.Exception.Message)" -ForegroundColor Yellow
  }
}
