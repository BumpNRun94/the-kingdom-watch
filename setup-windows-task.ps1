# Creates a daily 6:00 AM local-time task for the current Windows user.
# The first run is the next morning after setup, so today's paper is not sent twice.
param([datetime]$StartAt = (Get-Date).Date.AddDays(1).AddHours(6))

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$PowerShell = Join-Path $env:SystemRoot "System32\WindowsPowerShell\v1.0\powershell.exe"
$Script = Join-Path $Root "send-daily.ps1"
$TaskName = "The Kingdom Watch"

$Action = New-ScheduledTaskAction -Execute $PowerShell -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$Script`"" -WorkingDirectory $Root
$Trigger = New-ScheduledTaskTrigger -Daily -At $StartAt
$Settings = New-ScheduledTaskSettingsSet `
    -StartWhenAvailable `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -MultipleInstances IgnoreNew
$Principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited

Register-ScheduledTask `
    -TaskName $TaskName `
    -Action $Action `
    -Trigger $Trigger `
    -Settings $Settings `
    -Principal $Principal `
    -Description "Sends The Kingdom Watch email at 6:00 AM Eastern." `
    -Force | Out-Null

Write-Host "Scheduled task '$TaskName' created. It runs daily at 6:00 AM local time, starting $($StartAt.ToString('yyyy-MM-dd'))."
Write-Host "The computer must be on and you must be signed in. If it is asleep at 6:00 AM, the task runs when it wakes."
