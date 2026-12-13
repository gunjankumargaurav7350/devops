param(
  [string]$JunitPath = "$PSScriptRoot/../tests/sample-junit.xml",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$res = node "$PSScriptRoot/run-functional-suite.js" $JunitPath
if ($LASTEXITCODE -ne 0) {
  Write-Error "Functional test gate failed: $res"
  exit 1
}
$mode = if ($DryRun) { "DryRun" } else { "Enforce" }
Write-Output "Functional Test Gate Passed [$mode]: $res"
