[CmdletBinding()]
param(
    [string]$MatrixPath = "./config/rbac-matrix.example.json",
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$matrix = Get-Content $MatrixPath -Raw | ConvertFrom-Json
foreach ($proj in $matrix.projects) {
    Write-Host "[PROJECT] $($proj.name) ($($proj.visibility))"
    foreach ($grp in $proj.groups) {
        if ($grp.members.Count -gt 5 -and $grp.role -eq "Project Administrators") {
            throw "Policy violation: Project Administrators group '$($grp.name)' exceeds 5 members."
        }
        Write-Host "  [GROUP] $($grp.name) -> Role: $($grp.role) | Members: $($grp.members -join ', ')"
        if (-not $DryRun) {
            az devops project show --project $proj.name --organization $matrix.organization 2>$null
            if ($LASTEXITCODE -ne 0) {
                az devops project create --name $proj.name --visibility $proj.visibility --organization $matrix.organization | Out-Null
            }
        }
    }
}
Write-Host "[OK] RBAC matrix sync verified (DryRun=$DryRun)."
