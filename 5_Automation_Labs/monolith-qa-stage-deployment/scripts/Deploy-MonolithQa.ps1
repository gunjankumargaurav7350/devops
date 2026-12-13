param(
  [string]$ArtifactTag = "1.4.2-c0ffee1.412",
  [string]$TargetHost = "vm-monolith-qa-01.internal",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$spec = node "$PSScriptRoot/deploy-qa-monolith.js" $ArtifactTag $TargetHost
$mode = if ($DryRun) { "DryRun" } else { "Execute" }
Write-Output "QA Stage Deployment Spec [$mode]:"
Write-Output $spec
