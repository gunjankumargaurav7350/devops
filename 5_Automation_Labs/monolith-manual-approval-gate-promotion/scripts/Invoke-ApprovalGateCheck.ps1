param(
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$res = node "$PSScriptRoot/verify-promotion-approval.js"
if ($LASTEXITCODE -ne 0) { exit 1 }
$mode = if ($DryRun) { "DryRun" } else { "Enforce" }
Write-Output "Controlled promotion gate verified [$mode]"
