<#
.SYNOPSIS
  Static checks for the React/Vite portfolio. Exits 1 on blocking problems.
.DESCRIPTION
  Verifies the Vite/React file set, local imports, image alt text, translation
  structure, CSS brace balance and the anti-slop rules this project committed
  to. Warnings do not block a push; failures do. The production build itself is
  run by scripts/deploy.ps1 and must also pass before publishing.
#>
[CmdletBinding()]
param(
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

$failures = New-Object 'System.Collections.Generic.List[string]'
$warnings = New-Object 'System.Collections.Generic.List[string]'

function Add-Failure([string]$message) { $failures.Add($message) }
function Add-Warning([string]$message) { $warnings.Add($message) }
function Read-Utf8([string]$path) {
  return [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
}

Write-Host "Checking React site in $Root" -ForegroundColor Cyan

$requiredFiles = @(
  'package.json', 'package-lock.json', 'vite.config.js', 'index.html',
  'src\main.jsx', 'src\App.jsx', 'src\i18n.js', 'src\context\AppContext.jsx',
  'src\data\site.js', 'src\styles\redesign.css',
  'src\components\Scene3D.jsx', 'src\components\SectionRail.jsx',
  'src\components\SectionHeader.jsx', 'src\components\SocialLinks.jsx',
  'public\amr.jpeg', 'public\favicon.svg', 'public\404.html',
  'public\robots.txt', 'public\sitemap.xml',
  'scripts\serve.ps1', 'scripts\deploy.ps1'
)

foreach ($file in $requiredFiles) {
  if (-not (Test-Path -LiteralPath (Join-Path $Root $file))) {
    Add-Failure "Missing required file: $file"
  }
}

$packagePath = Join-Path $Root 'package.json'
if (Test-Path -LiteralPath $packagePath) {
  $package = Read-Utf8 $packagePath
  if ($package -notmatch '"build"\s*:\s*"vite build"') {
    Add-Failure 'package.json is missing the Vite build script'
  }
  if ($package -notmatch '"dev"\s*:\s*"vite"') {
    Add-Warning 'package.json is missing the Vite dev script'
  }
}

$indexPath = Join-Path $Root 'index.html'
if (Test-Path -LiteralPath $indexPath) {
  $html = Read-Utf8 $indexPath
  if ($html -notmatch 'id="root"') { Add-Failure 'index.html is missing the React root element' }
  if ($html -notmatch '/src/main\.jsx') { Add-Failure 'index.html is missing the main.jsx entry script' }
  if ($html -notmatch '<html[^>]*\blang=') { Add-Failure 'html element is missing a lang attribute' }
  if ($html -notmatch 'name="viewport"') { Add-Failure 'Missing viewport meta tag' }
  if ($html -notmatch 'name="description"') { Add-Failure 'Missing meta description' }

  $localRefs = @(
    @{ Pattern = 'href="\./([^"]+)"'; Label = 'favicon' },
    @{ Pattern = 'href="\./(amr\.jpeg)"'; Label = 'portrait' }
  )
  foreach ($ref in $localRefs) {
    foreach ($match in [regex]::Matches($html, $ref.Pattern)) {
      $candidate = Join-Path (Join-Path $Root 'public') $match.Groups[1].Value
      if (-not (Test-Path -LiteralPath $candidate)) {
        Add-Failure "index.html points to a missing public asset: $($match.Groups[1].Value)"
      }
    }
  }

  foreach ($regex in @(
    '<script\b[^>]*src\s*=\s*"(https?://[^"]+)"',
    '<img\b[^>]*src\s*=\s*"(https?://[^"]+)"',
    '<link\b[^>]*rel\s*=\s*"stylesheet"[^>]*href\s*=\s*"(https?://[^"]+)"'
  )) {
    foreach ($match in [regex]::Matches($html, $regex)) {
      $url = $match.Groups[1].Value
      if ($url -notmatch '^https://(fonts\.googleapis\.com|fonts\.gstatic\.com)') {
        Add-Warning "External asset: $url"
      }
    }
  }
}

# Local import resolution across the React source.
$sourceFiles = @()
$srcDir = Join-Path $Root 'src'
if (Test-Path -LiteralPath $srcDir) {
  $sourceFiles = Get-ChildItem -Path $srcDir -Recurse -File | Where-Object { $_.Extension -in '.jsx', '.js' }
}

$importRegex = [regex]@'
(?:from\s+|import\s+)['"](\.[^'"]+)['"]
'@

foreach ($file in $sourceFiles) {
  $content = Read-Utf8 $file.FullName

  foreach ($match in $importRegex.Matches($content)) {
    $relative = $match.Groups[1].Value
    $baseDir = Split-Path -Parent $file.FullName
    $target = [System.IO.Path]::GetFullPath((Join-Path $baseDir $relative))
    $candidates = @(
      $target,
      "$target.js",
      "$target.jsx",
      "$target.css",
      "$target.json",
      (Join-Path $target 'index.js'),
      (Join-Path $target 'index.jsx')
    )
    $exists = $false
    foreach ($candidate in $candidates) {
      if (Test-Path -LiteralPath $candidate) { $exists = $true; break }
    }
    if (-not $exists) {
      Add-Failure "Broken import in $($file.Name): $relative"
    }
  }

  $imageMatches = [regex]::Matches($content, '<img\b[\s\S]*?>')
  foreach ($match in $imageMatches) {
    if ($match.Value -notmatch '\balt\s*=') {
      Add-Failure "Image without alt attribute in $($file.Name)"
    }
  }

  if ($content.IndexOf('AOS.init', [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
    Add-Failure "AOS dependency found in $($file.Name)"
  }
}

# Translation structure.
$i18nPath = Join-Path $Root 'src\i18n.js'
if (Test-Path -LiteralPath $i18nPath) {
  $i18n = Read-Utf8 $i18nPath
  foreach ($key in @('ar:', 'en:', 'hero:', 'about:', 'skills:', 'timeline:', 'services:', 'projects:', 'contact:')) {
    if ($i18n -notmatch [regex]::Escape($key)) {
      Add-Failure "src/i18n.js is missing the $key block"
    }
  }
}

# CSS checks.
foreach ($cssRelative in @('src\styles\redesign.css')) {
  $cssPath = Join-Path $Root $cssRelative
  if (-not (Test-Path -LiteralPath $cssPath)) { continue }

  $css = Read-Utf8 $cssPath
  $cssName = Split-Path -Leaf $cssPath
  $openBraces = ([regex]::Matches($css, '\{')).Count
  $closeBraces = ([regex]::Matches($css, '\}')).Count
  if ($openBraces -ne $closeBraces) {
    Add-Failure "Unbalanced braces in $cssName ($openBraces open, $closeBraces close)"
  }
  foreach ($pattern in @('backdrop-filter', 'linear-gradient', 'radial-gradient')) {
    if ($css.IndexOf($pattern, [System.StringComparison]::OrdinalIgnoreCase) -ge 0) {
      Add-Failure "Blocked decorative CSS pattern in ${cssName}: $pattern"
    }
  }
}

# Old static entry points should not return.
foreach ($legacy in @('style.css', 'script.js', '404.html', 'amr.jpeg', 'favicon.svg', 'robots.txt', 'sitemap.xml')) {
  if (Test-Path -LiteralPath (Join-Path $Root $legacy)) {
    Add-Warning "Legacy root file still present: $legacy"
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
