[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidatePattern('^[a-z0-9-]{3,50}$')]
    [string]$RepoName,
    [string]$Owner = "gunjankumargaurav7350",
    [ValidateSet("private", "public")]
    [string]$Visibility = "private",
    [string]$CodeOwners = "@$Owner/platform-reviewers",
    [switch]$DryRun
)
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$plan = @{
    repo             = "$Owner/$RepoName"
    visibility       = $Visibility
    defaultBranch    = "main"
    branchProtection = @{ requiredApprovals = 2; dismissStaleReviews = $true; enforceAdmins = $true }
    seededFiles      = @(".gitignore", "CODEOWNERS ($CodeOwners)", "README.md", ".github/workflows/ci.yml")
}

if ($DryRun) {
    Write-Host "[DRY-RUN] Repo provisioning plan:"
    Write-Host ($plan | ConvertTo-Json -Depth 4)
    exit 0
}

$tok = $env:GITHUB_TOKEN
if (-not $tok) { throw "GITHUB_TOKEN environment variable is required for live provisioning." }
$hdr = @{ Authorization = "Bearer $tok"; Accept = "application/vnd.github+json"; "User-Agent" = "PowerShell" }
$body = @{ name = $RepoName; private = ($Visibility -eq "private"); auto_init = $true } | ConvertTo-Json
Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Headers $hdr -Method Post -Body $body -ContentType "application/json" | Out-Null
Write-Host "[OK] Created $Owner/$RepoName."
