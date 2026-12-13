[CmdletBinding()]
param(
    [string]$SourceBranch = "feature/checkout",
    [string]$TargetBranch = "develop",
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Write-Host "[GITFLOW] Evaluating merge policy: $SourceBranch -> $TargetBranch"
$raw = node "$PSScriptRoot/validate-gitflow.js" $SourceBranch $TargetBranch
$code = $LASTEXITCODE
if ($code -ne 0) {
    Write-Error "Git Flow policy violation ($SourceBranch -> $TargetBranch)"
    exit $code
}
$result = $raw | ConvertFrom-Json
if ($DryRun) {
    Write-Host "[DRY-RUN] Merge allowed. Target route: $($result.route | ConvertTo-Json -Compress)"
} else {
    Write-Output $raw
}
