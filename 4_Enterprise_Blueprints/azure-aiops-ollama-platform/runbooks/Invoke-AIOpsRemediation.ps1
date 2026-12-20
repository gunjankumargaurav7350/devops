[CmdletBinding(SupportsShouldProcess = $true)]
param(
  [ValidateSet("PruneBuildCaches", "VerifyAndBreakStaleLease", "SwitchSkuFallback", "CollectDiagnosticSnapshot")]
  [string]$Action = "CollectDiagnosticSnapshot",
  [string]$ResourceId = "rg-aiops-dev/vm-aiops-dev",
  [switch]$HumanApproved,
  [switch]$DryRun
)

$ErrorActionPreference = "Stop"

$highRiskActions = @("VerifyAndBreakStaleLease", "SwitchSkuFallback")
if (($highRiskActions -contains $Action) -and (-not $HumanApproved) -and (-not $DryRun)) {
  throw "Blocked execution of '$Action': Human approval flag (-HumanApproved) is mandatory."
}

$mode = if ($DryRun) { "DryRun" } else { "Execute" }
Write-Output ("[{0}] Action={1} | Resource={2} | HumanApproved={3}" -f $mode, $Action, $ResourceId, $HumanApproved.IsPresent)
