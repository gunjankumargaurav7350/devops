param(
  [string]$ArtifactTag = "1.4.2-c0ffee1.412",
  [string]$TargetHost = "vm-monolith-dev-01.internal",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$plan = node "$PSScriptRoot/deploy-dev-monolith.js" $ArtifactTag $TargetHost
$mode = if ($DryRun) { "DryRun" } else { "Execute" }
Write-Output "Dev Deployment Plan [$mode]:"
Write-Output $plan
