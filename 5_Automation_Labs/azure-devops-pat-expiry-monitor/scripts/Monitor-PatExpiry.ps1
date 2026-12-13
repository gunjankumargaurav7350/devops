[CmdletBinding()]
param(
    [string]$SamplePath = "./tests/sample-pats.json",
    [int]$WarnDays = 14,
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$res = node "$PSScriptRoot/check-pat-expiry.js" "$SamplePath" "2026-12-05T09:00:00Z" | ConvertFrom-Json
$res | Format-Table -AutoSize
$atRisk = @($res | Where-Object { $_.state -ne "VALID" -or $_.overScoped })
Write-Host "[INFO] Flagged $($atRisk.Count) PAT(s) requiring rotation or scope tightening (DryRun=$DryRun)."
