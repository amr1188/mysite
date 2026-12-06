<#
.SYNOPSIS
  Builds a clean dist folder, then publishes it to the gh-pages branch.
.DESCRIPTION
  This is the deployment pipeline for this repository. It deliberately uses
  plain git plus PowerShell instead of GitHub Actions: the checks run locally,
  the artifact is assembled from an allow-list, and the push is a normal git
  push to a Pages branch. No build minutes, no workflow files, no secrets in
  a third-party runner.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1 -Message "Update work section"
#>
[CmdletBinding()]
param(
  [string]$Message = '',
  [string]$Remote = 'origin',
  [string]$Branch = 'gh-pages'
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

function Resolve-Git {
  $command = Get-Command git -ErrorAction SilentlyContinue
  if ($command) { return $command.Source }
  $candidates = @(
    (Join-Path $env:LOCALAPPDATA 'MinGit\cmd\git.exe'),
    (Join-Path $env:ProgramFiles 'Git\cmd\git.exe'),
    (Join-Path ${env:ProgramFiles(x86)} 'Git\cmd\git.exe')
  )
  foreach ($candidate in $candidates) {
    if ($candidate -and (Test-Path -LiteralPath $candidate)) { return $candidate }
  }
  throw 'git was not found. Install Git or add it to PATH.'
}

$git = Resolve-Git
Write-Host "Using $git" -ForegroundColor DarkGray

if ([string]::IsNullOrWhiteSpace($Message)) {
  $Message = 'Deploy ' + (Get-Date -Format 'yyyy-MM-dd HH:mm')
}

Write-Host 'Running checks before deploy...' -ForegroundColor Cyan
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'check.ps1') -Root $root
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Checks failed. Nothing was deployed.' -ForegroundColor Red
  exit 1
}

$dist = Join-Path $root 'dist'
if (Test-Path -LiteralPath $dist) {
  Remove-Item -LiteralPath $dist -Recurse -Force
}
New-Item -ItemType Directory -Path $dist | Out-Null

$files = @(
  'index.html', 'style.css', 'script.js', 'amr.jpeg', 'favicon.svg',
  '404.html', 'robots.txt', 'sitemap.xml'
)
foreach ($file in $files) {
  Copy-Item -LiteralPath (Join-Path $root $file) -Destination $dist
}

$commit = 'no-git'
try {
  $commit = (& $git rev-parse --short HEAD 2>$null)
  if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($commit)) { $commit = 'no-git' }
} catch {
  $commit = 'no-git'
}

$buildInfo = "Built: " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss zzz') + "`nCommit: " + $commit + "`nBranch: $Branch`n"
Set-Content -LiteralPath (Join-Path $dist 'build-info.txt') -Value $buildInfo -Encoding UTF8

$remoteUrl = 'https://github.com/amr1188/mysite.git'
try {
  $configured = (& $git remote get-url $Remote 2>$null)
  if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($configured)) {
    $remoteUrl = $configured.Trim()
  }
} catch {
  # Fall back to the known repository URL.
}

$head = (& $git rev-parse --verify HEAD 2>$null)
if ($LASTEXITCODE -ne 0) {
  Write-Host 'This repository has no commits yet. Commit main before deploying.' -ForegroundColor Red
  exit 1
}

$temp = Join-Path ([System.IO.Path]::GetTempPath()) ('amr-pages-' + [guid]::NewGuid().ToString('N'))
& $git worktree add --detach $temp HEAD
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Could not create a temporary git worktree.' -ForegroundColor Red
  exit 1
}

Push-Location $temp
try {
  & $git checkout -q -B $Branch
  & $git rm -rfq . 2>$null
  Copy-Item -Path (Join-Path $dist '*') -Destination $temp -Recurse -Force
  & $git add -A
  & $git -c user.name='Amr Abdullah' -c user.email='malnjar128@gmail.com' commit -q -m $Message
  Write-Host "Pushing $Branch to $remoteUrl ..." -ForegroundColor Cyan
  & $git push --force origin $Branch
  if ($LASTEXITCODE -ne 0) {
    throw 'git push failed. Check your GitHub credentials.'
  }
} finally {
  Pop-Location
  & $git worktree remove --force $temp 2>$null
  & $git branch -D $Branch 2>$null | Out-Null
}

Write-Host ''
Write-Host "Published to $Branch." -ForegroundColor Green
Write-Host 'First time only: GitHub > Settings > Pages > Deploy from a branch > gh-pages / (root).'
Write-Host 'Expected URL: https://amr1188.github.io/mysite/'
