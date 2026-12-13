param([switch]$DryRun)
$ErrorActionPreference = "Stop"
$res = node "$PSScriptRoot/check-prod-cab-gate.js"
if ($LASTEXITCODE -ne 0) { exit 1 }
$mode = if ($DryRun) { "DryRun" } else { "Enforce" }
Write-Output "Production CAB gate authorized [$mode]"
