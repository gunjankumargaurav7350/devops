param(
  [string]$SourceBranch = "feature/order-billing",
  [string]$TargetBranch = "develop",
  [string]$ReleaseTag = "v1.4.0",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$out = node "$PSScriptRoot/validate-branch-policy.js" $SourceBranch $TargetBranch $ReleaseTag
if ($LASTEXITCODE -ne 0) {
  Write-Error "Branch policy check failed: $out"
  exit 1
}
$mode = if ($DryRun) { "DryRun" } else { "Enforce" }
Write-Output "Branch policy passed ($mode): $SourceBranch -> $TargetBranch [$ReleaseTag]"
