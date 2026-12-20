param([switch]$DryRun)
$ErrorActionPreference = "Stop"
& "$PSScriptRoot/../runbooks/Invoke-AIOpsRemediation.ps1" -Action VerifyAndBreakStaleLease -DryRun:$DryRun
Get-ChildItem "$PSScriptRoot/../postman/*.json", "$PSScriptRoot/../policies/*.json", "$PSScriptRoot/../logic_apps/*.json" | ForEach-Object {
  $null = Get-Content $_.FullName -Raw | ConvertFrom-Json
}
Write-Output "Validated runbooks, Postman collection, Azure Policies, and Logic App definitions."
