[CmdletBinding()]
param(
    [int]$WarnThresholdPct = 80,
    [int]$CritThresholdPct = 90,
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$drives = Get-PSDrive -PSProvider FileSystem | Where-Object { $_.Used -ne $null -and ($_.Used + $_.Free) -gt 0 }
$report = foreach ($d in $drives) {
    $total = $d.Used + $d.Free
    $usedPct = [math]::Round(($d.Used / $total) * 100, 1)
    $freeGb = [math]::Round($d.Free / 1GB, 2)
    $status = if ($usedPct -ge $CritThresholdPct) { "CRITICAL" } elseif ($usedPct -ge $WarnThresholdPct) { "WARNING" } else { "HEALTHY" }
    [PSCustomObject]@{
        Drive   = $d.Name
        UsedPct = $usedPct
        FreeGB  = $freeGb
        Status  = $status
    }
}

$report | Format-Table -AutoSize
if (-not $DryRun -and ($report | Where-Object { $_.Status -eq "CRITICAL" })) {
    Write-Warning "One or more agent disks exceeded $CritThresholdPct% utilization!"
    exit 2
}
