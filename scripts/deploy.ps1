<#
.SYNOPSIS
  Builds the Vite app, then publishes dist/ to the gh-pages branch.
.DESCRIPTION
  The deployment pipeline for this repository, without GitHub Actions:
  static checks -> npm build -> clean git worktree on gh-pages -> force push.
  The GitHub Pages branch then serves the compiled React application.
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1 -Message "Update projects"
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

if ([string]::IsNullOrWhiteSpace($Message)) {
  $Message = 'Deploy ' + (Get-Date -Format 'yyyy-MM-dd HH:mm')
}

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

function Resolve-Npm {
  $command = Get-Command npm -ErrorAction SilentlyContinue
  if ($command) { return $command.Source }

  $portableRoot = Join-Path $env:LOCALAPPDATA 'nodejs-portable'
  if (Test-Path -LiteralPath $portableRoot) {
    $nodeDirs = Get-ChildItem -Path $portableRoot -Directory -Filter 'node-*' -ErrorAction SilentlyContinue |
      Sort-Object Name -Descending
    foreach ($nodeDir in $nodeDirs) {
      $candidate = Join-Path $nodeDir.FullName 'npm.cmd'
      if (Test-Path -LiteralPath $candidate) { return $candidate }
    }
  }

  foreach ($candidate in @(
    (Join-Path $env:ProgramFiles 'nodejs\npm.cmd'),
    (Join-Path ${env:ProgramFiles(x86)} 'nodejs\npm.cmd')
  )) {
    if ($candidate -and (Test-Path -LiteralPath $candidate)) { return $candidate }
  }

  throw 'npm was not found. Install Node.js or run npm install first.'
}

$git = Resolve-Git
$npm = Resolve-Npm
$npmDir = Split-Path -Parent $npm
$env:Path = "$npmDir;$env:Path"

Write-Host "Using $git" -ForegroundColor DarkGray
Write-Host "Using $npm" -ForegroundColor DarkGray

Write-Host 'Running static checks...' -ForegroundColor Cyan
& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'check.ps1') -Root $root
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Checks failed. Nothing was deployed.' -ForegroundColor Red
  exit 1
}

if (-not (Test-Path -LiteralPath (Join-Path $root 'node_modules'))) {
  Write-Host 'Installing dependencies with npm ci...' -ForegroundColor Cyan
  & $npm ci
  if ($LASTEXITCODE -ne 0) {
    Write-Host 'npm ci failed.' -ForegroundColor Red
    exit 1
  }
}

Write-Host 'Building with Vite...' -ForegroundColor Cyan
& $npm run build
if ($LASTEXITCODE -ne 0) {
  Write-Host 'The production build failed. Nothing was deployed.' -ForegroundColor Red
  exit 1
}

$dist = Join-Path $root 'dist'
if (-not (Test-Path -LiteralPath (Join-Path $dist 'index.html'))) {
  Write-Host 'dist/index.html was not produced by the build.' -ForegroundColor Red
  exit 1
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
Write-Host 'Live: https://amr1188.github.io/mysite/'
