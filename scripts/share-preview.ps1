# Shares a production build of the site through a Cloudflare quick tunnel, so
# people can look at it before the real domain exists. The PC must stay on.
#
#   .\scripts\share-preview.ps1              build, then share
#   .\scripts\share-preview.ps1 -SkipBuild   share the last build as-is
#
# The public URL (https://<random>.trycloudflare.com) is printed below and
# changes every time this script starts. Ctrl+C stops everything.
#
# Forms answer with their error state on purpose: production refuses to run
# without real SMTP, and a preview must not tell a visitor "thank you" while
# nothing is sent. SharePoint filing is off so strangers with the link cannot
# write rows into the client's lists.

param([switch]$SkipBuild, [int]$Port = 3100)

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
Set-Location $root

if (-not $SkipBuild) {
  pnpm build
  if ($LASTEXITCODE -ne 0) { throw "Build failed - not sharing a broken site." }
}

# Process env overrides apps/web/.env.local, which is set up for local dev.
$env:SHAREPOINT_MODE = "off"
$env:MAIL_TRANSPORT = "smtp"

# Node directly rather than `pnpm start`: pnpm is a script shim on Windows,
# which Start-Process cannot launch.
$web = Join-Path $root "apps\web"
$site = Start-Process -FilePath "node" `
  -ArgumentList "node_modules\next\dist\bin\next", "start", "-p", "$Port" `
  -WorkingDirectory $web -PassThru -NoNewWindow

try {
  Write-Host "`nStarting the tunnel - look for the https://....trycloudflare.com line.`n" -ForegroundColor Cyan
  cloudflared tunnel --url "http://localhost:$Port"
}
finally {
  # Stops the site together with the tunnel, including pnpm's child processes.
  taskkill /PID $site.Id /T /F | Out-Null
}
