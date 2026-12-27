<#
.SYNOPSIS
  Meridian — One-command Windows Setup & Installer Script
.DESCRIPTION
  Installs prerequisites (Node.js LTS, Pi coding agent CLI, Electron dependencies,
  meridian-handoff CLI, Desktop/Start Menu/Startup shortcuts) and launches Meridian
  into its First-Run Setup Wizard.
#>
$ErrorActionPreference = 'Stop'
$AppDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $AppDir

Write-Host "`n  === Meridian Installer ===" -ForegroundColor Cyan

# 1. Node.js LTS
$nodeExe = 'C:\Program Files\nodejs\node.exe'
if (-not (Test-Path $nodeExe)) {
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if ($cmd) { $nodeExe = $cmd.Source }
}
if (-not (Test-Path $nodeExe)) {
  Write-Host "[1/5] Installing Node.js LTS via winget..." -ForegroundColor Yellow
  winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
  $nodeExe = 'C:\Program Files\nodejs\node.exe'
} else {
  Write-Host "[1/5] Node.js found: $(& $nodeExe -v)" -ForegroundColor Green
}
$env:PATH = "C:\Program Files\nodejs;$env:APPDATA\npm;$env:PATH"

# 2. Pi coding agent CLI
$piPkg = "$env:APPDATA\npm\node_modules\@earendil-works\pi-coding-agent\dist\bundle\cli.js"
if (-not (Test-Path $piPkg)) {
  Write-Host "[2/5] Installing Pi coding agent (@earendil-works/pi-coding-agent)..." -ForegroundColor Yellow
  & 'C:\Program Files\nodejs\npm.cmd' install -g --ignore-scripts @earendil-works/pi-coding-agent
} else {
  Write-Host "[2/5] Pi coding agent already installed." -ForegroundColor Green
}

# 3. Electron desktop dependencies
if (-not (Test-Path (Join-Path $AppDir 'node_modules\electron\dist\electron.exe'))) {
  Write-Host "[3/5] Installing Electron desktop shell..." -ForegroundColor Yellow
  & 'C:\Program Files\nodejs\npm.cmd' install
  if (-not (Test-Path (Join-Path $AppDir 'node_modules\electron\dist\electron.exe'))) {
    & $nodeExe (Join-Path $AppDir 'node_modules\electron\install.js')
  }
} else {
  Write-Host "[3/5] Electron desktop shell ready." -ForegroundColor Green
}

# 4. Install meridian-handoff CLI shim on PATH
$npmBin = Join-Path $env:APPDATA 'npm'
New-Item -ItemType Directory -Force -Path $npmBin | Out-Null
$cliShim = Join-Path $npmBin 'meridian-handoff.cmd'
$cliJs = Join-Path $AppDir 'mcp\handoff-cli.mjs'
"@echo off`r`n`"$nodeExe`" `"$cliJs`" %*`r`n" | Set-Content -Path $cliShim -Encoding ASCII
Write-Host "[4/5] Installed meridian-handoff CLI to $cliShim" -ForegroundColor Green

# 5. Create Desktop, Start Menu, and Windows Login Startup shortcuts
$electronExe = Join-Path $AppDir 'node_modules\electron\dist\electron.exe'
$iconIco = Join-Path $AppDir 'desktop\icon.ico'
$ws = New-Object -ComObject WScript.Shell
$shortcuts = @(
  @{ Path = "$env:USERPROFILE\Desktop\Meridian.lnk"; Args = "`"$AppDir`""; Desc = 'Meridian — Local AI Studio & Bots' },
  @{ Path = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Meridian.lnk"; Args = "`"$AppDir`""; Desc = 'Meridian — Local AI Studio & Bots' },
  @{ Path = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\Meridian.lnk"; Args = "`"$AppDir`" --hidden"; Desc = 'Meridian (starts minimized to tray)' }
)
foreach ($s in $shortcuts) {
  $sc = $ws.CreateShortcut($s.Path)
  $sc.TargetPath = $electronExe
  $sc.Arguments = $s.Args
  $sc.WorkingDirectory = $AppDir
  $sc.IconLocation = "$iconIco,0"
  $sc.Description = $s.Desc
  $sc.Save()
}
Write-Host "[5/5] Created Desktop, Start Menu, and Login Startup shortcuts." -ForegroundColor Green

Write-Host "`nLaunching Meridian... (the Setup Wizard will guide you through CUDA llama.cpp & model selection if needed)" -ForegroundColor Cyan
Start-Process -FilePath $electronExe -ArgumentList "`"$AppDir`"" -WorkingDirectory $AppDir
