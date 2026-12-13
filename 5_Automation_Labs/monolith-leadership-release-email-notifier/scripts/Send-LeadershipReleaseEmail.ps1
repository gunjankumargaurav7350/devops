param(
  [string]$ReleaseJsonPath = "$PSScriptRoot/../tests/sample-release.json",
  [switch]$DryRun
)
$ErrorActionPreference = "Stop"
$html = (node "$PSScriptRoot/build-leadership-report.js" $ReleaseJsonPath) -join [Environment]::NewLine
$mode = if ($DryRun) { "DryRun - SMTP suppressed" } else { "Send" }
Write-Output ("Executive Email Rendered (" + $html.Length + " chars) [$mode]")
