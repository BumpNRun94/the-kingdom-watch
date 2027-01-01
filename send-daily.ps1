$ErrorActionPreference = "Stop"

# Sends The Kingdom Watch using the Gmail app password stored in .env.
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

$envFile = Join-Path $Root ".env"
if (-not (Test-Path $envFile)) {
    throw "Missing .env file. Copy .env.example to .env and add your Gmail app password."
}

Get-Content -Path $envFile | ForEach-Object {
    $line = $_.Trim()
    if (-not $line -or $line.StartsWith("#")) { return }
    $index = $line.IndexOf("=")
    if ($index -lt 1) { return }
    $name = $line.Substring(0, $index).Trim()
    $value = $line.Substring($index + 1).Trim().Trim('"').Trim("'")
    [Environment]::SetEnvironmentVariable($name, $value, "Process")
}

$logDir = Join-Path $Root ".state"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$logFile = Join-Path $logDir "last-run.log"

$stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss zzz"
Add-Content -Path $logFile -Value "`n[$stamp] Starting The Kingdom Watch"

# Let the Node program report its own error text instead of PowerShell
# stopping on redirected stderr.
$ErrorActionPreference = "Continue"
$output = & "C:\Program Files\nodejs\node.exe" (Join-Path $Root "paper.mjs") --send 2>&1
$code = $LASTEXITCODE
$ErrorActionPreference = "Stop"
$output | ForEach-Object { Add-Content -Path $logFile -Value ([string]$_) }
Add-Content -Path $logFile -Value "[$stamp] Exit code: $code"
exit $code
