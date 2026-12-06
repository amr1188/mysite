<#
.SYNOPSIS
  Serves the built Vite app (dist/) over HTTP on http://localhost:8080.
.EXAMPLE
  npm run build
  powershell -ExecutionPolicy Bypass -File scripts\serve.ps1
#>
[CmdletBinding()]
param(
  [int]$Port = 8080,
  [switch]$Open,
  [string]$Root = ''
)

$ErrorActionPreference = 'Stop'

if ([string]::IsNullOrWhiteSpace($Root)) {
  $scriptDir = $PSScriptRoot
  if ([string]::IsNullOrWhiteSpace($scriptDir)) {
    $scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
  }
  $Root = Split-Path -Parent $scriptDir
}

$siteRoot = Join-Path $Root 'dist'
if (-not (Test-Path -LiteralPath (Join-Path $siteRoot 'index.html'))) {
  Write-Host 'dist/index.html was not found. Run "npm run build" first.' -ForegroundColor Red
  exit 1
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")

try {
  $listener.Start()
} catch {
  Write-Host "Could not start on port $Port. Another process may be using it." -ForegroundColor Red
  exit 1
}

$url = "http://localhost:$Port/"
Write-Host "Serving $siteRoot" -ForegroundColor Cyan
Write-Host "Local: $url" -ForegroundColor Green
Write-Host 'Press Ctrl+C to stop.'

if ($Open) { Start-Process $url }

$rootFull = [System.IO.Path]::GetFullPath($siteRoot)
$notFoundPage = Join-Path $rootFull '404.html'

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
        '.mjs'         { 'application/javascript; charset=utf-8' }
        '.json'        { 'application/json; charset=utf-8' }
        '.webmanifest' { 'application/manifest+json; charset=utf-8' }
        '.txt'         { 'text/plain; charset=utf-8' }
        '.xml'         { 'application/xml; charset=utf-8' }
        '.svg'         { 'image/svg+xml' }
        '.png'         { 'image/png' }
        '.jpg'         { 'image/jpeg' }
        '.jpeg'        { 'image/jpeg' }
        '.gif'         { 'image/gif' }
        '.webp'        { 'image/webp' }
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
      if (Test-Path -LiteralPath $notFoundPage) {
        $bytes = [System.IO.File]::ReadAllBytes($notFoundPage)
        $response.ContentType = 'text/html; charset=utf-8'
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $body = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $response.ContentType = 'text/plain; charset=utf-8'
        $response.OutputStream.Write($body, 0, $body.Length)
      }
    }

    $response.OutputStream.Close()
  } catch {
    Write-Host "Request error: $($_.Exception.Message)" -ForegroundColor Yellow
  }
}
