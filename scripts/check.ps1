<#
.SYNOPSIS
  Static checks for the portfolio site. Exits 1 when a blocking problem is found.
.DESCRIPTION
  Verifies required files, local references, anchors, duplicate ids, image alt
  text, CSS brace balance and the anti-slop rules this project committed to.
  Warnings do not block a push; failures do.
#>
[CmdletBinding()]
param(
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

$failures = New-Object 'System.Collections.Generic.List[string]'
$warnings = New-Object 'System.Collections.Generic.List[string]'

function Add-Failure([string]$message) { $failures.Add($message) }
function Add-Warning([string]$message) { $warnings.Add($message) }
function Read-Utf8([string]$path) {
  return [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
}

Write-Host "Checking static site in $Root" -ForegroundColor Cyan

$requiredFiles = @(
  'index.html', 'style.css', 'script.js', 'amr.jpeg', 'favicon.svg',
  '404.html', 'robots.txt', 'sitemap.xml'
)

foreach ($file in $requiredFiles) {
  if (-not (Test-Path -LiteralPath (Join-Path $Root $file))) {
    Add-Failure "Missing required file: $file"
  }
}

$indexPath = Join-Path $Root 'index.html'
if (Test-Path -LiteralPath $indexPath) {
  $html = Read-Utf8 $indexPath

  $idMatches = [regex]::Matches($html, '\bid\s*=\s*"([^"]+)"')
  $ids = @($idMatches | ForEach-Object { $_.Groups[1].Value })
  $duplicates = $ids | Group-Object | Where-Object { $_.Count -gt 1 }
  foreach ($duplicate in $duplicates) {
    Add-Failure "Duplicate id in index.html: $($duplicate.Name)"
  }

  $references = [regex]::Matches($html, '(?:href|src)\s*=\s*"([^"]+)"')
  foreach ($match in $references) {
    $reference = $match.Groups[1].Value
    if ($reference -match '^(https?:|mailto:|tel:|data:|javascript:|#)') { continue }
    $clean = ($reference -split '[?#]')[0]
    if ([string]::IsNullOrWhiteSpace($clean)) { continue }
    $localPath = Join-Path $Root $clean
    if (-not (Test-Path -LiteralPath $localPath)) {
      Add-Failure "Broken local reference in index.html: $reference"
    }
  }

  $anchorMatches = [regex]::Matches($html, 'href\s*=\s*"#([^"]+)"')
  foreach ($match in $anchorMatches) {
    $anchor = $match.Groups[1].Value
    if ($ids -notcontains $anchor) {
      Add-Failure "Anchor target not found: #$anchor"
    }
  }

  if ($html -match 'href\s*=\s*"#"\s') {
    Add-Warning 'Empty href="#" found in index.html'
  }

  $imageMatches = [regex]::Matches($html, '<img\b[^>]*>')
  foreach ($match in $imageMatches) {
    if ($match.Value -notmatch '\balt\s*=') {
      Add-Failure "Image without alt attribute: $($match.Value)"
    }
  }

  if ($html -notmatch '<html[^>]*\blang=') { Add-Failure 'html element is missing a lang attribute' }
  if ($html -notmatch 'name\s*=\s*"viewport"') { Add-Failure 'Missing viewport meta tag' }
  if ($html -notmatch 'name\s*=\s*"description"') { Add-Failure 'Missing meta description' }

  $externalRegexes = @(
    '<script\b[^>]*src\s*=\s*"(https?://[^"]+)"',
    '<img\b[^>]*src\s*=\s*"(https?://[^"]+)"',
    '<link\b[^>]*rel\s*=\s*"stylesheet"[^>]*href\s*=\s*"(https?://[^"]+)"'
  )
  foreach ($regex in $externalRegexes) {
    foreach ($match in [regex]::Matches($html, $regex)) {
      $url = $match.Groups[1].Value
      if ($url -notmatch '^https://(fonts\.googleapis\.com|fonts\.gstatic\.com)') {
        Add-Warning "External asset: $url"
      }
    }
  }

  foreach ($pattern in @('backdrop-filter', 'linear-gradient', 'radial-gradient')) {
    if ($html.IndexOf($pattern, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
      Add-Warning "Decorative pattern in index.html: $pattern"
    }
  }
}

$cssPath = Join-Path $Root 'style.css'
if (Test-Path -LiteralPath $cssPath) {
  $css = Read-Utf8 $cssPath
  $openBraces = ([regex]::Matches($css, '\{')).Count
  $closeBraces = ([regex]::Matches($css, '\}')).Count
  if ($openBraces -ne $closeBraces) {
    Add-Failure "Unbalanced braces in style.css ($openBraces open, $closeBraces close)"
  }
  foreach ($pattern in @('backdrop-filter', 'linear-gradient', 'radial-gradient')) {
    if ($css.IndexOf($pattern, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
      Add-Failure "Blocked decorative CSS pattern: $pattern"
    }
  }
}

$jsPath = Join-Path $Root 'script.js'
if (Test-Path -LiteralPath $jsPath) {
  $js = Read-Utf8 $jsPath
  if ($js.IndexOf('AOS.init', [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
    Add-Failure 'AOS dependency found in script.js'
  }
  $pairs = @(
    @('{', '}'),
    @('(', ')'),
    @('[', ']')
  )
  foreach ($pair in $pairs) {
    $open = ([regex]::Matches($js, [regex]::Escape($pair[0]))).Count
    $close = ([regex]::Matches($js, [regex]::Escape($pair[1]))).Count
    if ($open -ne $close) {
      Add-Warning "Possible unbalanced $($pair[0])$($pair[1]) in script.js ($open/$close)"
    }
  }
}

if ($warnings.Count -gt 0) {
  Write-Host ''
  Write-Host "Warnings ($($warnings.Count)):" -ForegroundColor Yellow
  foreach ($warning in $warnings) { Write-Host "  - $warning" -ForegroundColor Yellow }
}

if ($failures.Count -gt 0) {
  Write-Host ''
  Write-Host "Failures ($($failures.Count)):" -ForegroundColor Red
  foreach ($failure in $failures) { Write-Host "  - $failure" -ForegroundColor Red }
  exit 1
}

Write-Host ''
Write-Host 'All checks passed.' -ForegroundColor Green
exit 0
