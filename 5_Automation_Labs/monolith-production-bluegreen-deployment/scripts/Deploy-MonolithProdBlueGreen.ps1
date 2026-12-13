param(
  [string]$NewTag = "1.4.2-c0ffee1.412",
  [string]$RollbackTag = "1.4.1-99aa112.405",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$res = node "$PSScriptRoot/orchestrate-bluegreen-prod.js" $NewTag $RollbackTag
if ($LASTEXITCODE -ne 0) { exit 1 }
$mode = if ($DryRun) { "DryRun" } else { "Execute" }
Write-Output "Production Blue/Green Cutover Planned [$mode]"
