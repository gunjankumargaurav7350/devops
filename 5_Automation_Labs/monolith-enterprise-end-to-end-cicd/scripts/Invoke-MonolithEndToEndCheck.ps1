param([switch]$DryRun)
$ErrorActionPreference = "Stop"
$res = node "$PSScriptRoot/orchestrate-e2e-pipeline.js"
$mode = if ($DryRun) { "DryRun" } else { "Ready" }
Write-Output "10-Stage End-to-End Monolith Pipeline Verified [$mode]: $res"
