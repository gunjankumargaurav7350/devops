param(
  [string]$ReportPath = "$PSScriptRoot/../tests/sample-sast.json",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$res = node "$PSScriptRoot/evaluate-sast-gates.js" $ReportPath
if ($LASTEXITCODE -ne 0) {
  Write-Error "SAST gate failed: $res"
  exit 1
}
$mode = if ($DryRun) { "DryRun" } else { "Enforce" }
Write-Output "All SAST/SCA gates passed (SonarQube + Checkmarx + Black Duck) [$mode]"
