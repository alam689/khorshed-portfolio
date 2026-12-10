<#
=============================================================================
 Deploy the portfolio to the Hostinger VPS (runs on YOUR PC, in this folder).

 First time (sets up Nginx + SSL for this site only, then deploys):
     .\deploy.ps1 -Setup
 Every update after that:
     .\deploy.ps1
 Undo the last deploy (switch back to the previous version):
     .\deploy.ps1 -Rollback

 Before the first run:
   1. Fill in the four settings below.
   2. Namecheap > Domain List > Manage > Advanced DNS, add:
        A Record   @     <VPS IP>
        A Record   www   <VPS IP>
      (remove any Namecheap "URL Redirect" / parking records for @ and www)
   3. If PowerShell blocks the script, run once:
        Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
=============================================================================
#>
param(
    [switch]$Setup,
    [switch]$Rollback
)

# ----------------------------- SETTINGS --------------------------------------
$Domain  = 'yourdomain.com'      # your Namecheap domain, without www
$VpsIp   = '0.0.0.0'             # Hostinger VPS IP (hPanel > VPS > Overview)
$SshUser = 'root'                # SSH user on the VPS
$Email   = 'you@example.com'     # for the free SSL certificate (Let's Encrypt)
$SshPort = 22
$KeepReleases = 5                # old versions kept on the server for rollback
# -----------------------------------------------------------------------------

$ErrorActionPreference = 'Stop'
$OutputEncoding = New-Object System.Text.UTF8Encoding $false   # no BOM when piping to ssh
Set-Location $PSScriptRoot

if ($Domain -eq 'yourdomain.com' -or $VpsIp -eq '0.0.0.0') {
    throw 'Edit the SETTINGS block at the top of deploy.ps1 first.'
}

$Target  = "$SshUser@$VpsIp"
$SiteDir = "/var/www/$Domain"

function Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Yellow }
function Check($what) { if ($LASTEXITCODE -ne 0) { throw "$what failed (exit code $LASTEXITCODE)." } }

# Runs a bash script on the VPS through stdin (avoids PowerShell quoting issues).
function Invoke-Remote([string]$script) {
    ($script -replace "`r", '') | ssh -p $SshPort $Target "sed -e '1s/^\xEF\xBB\xBF//' -e 's/\r`$//' | bash -s"
    Check 'Remote command'
}

# ----------------------------- ROLLBACK --------------------------------------
if ($Rollback) {
    Step 'Switching back to the previous release'
    Invoke-Remote @"
set -e
cd $SiteDir/releases
CUR=`$(basename `$(readlink -f $SiteDir/current))
PREV=`$(ls -1 | grep -vx initial | sort | awk -v c="`$CUR" '`$0 < c' | tail -n 1)
[ -n "`$PREV" ] || { echo 'No previous release to roll back to.'; exit 1; }
ln -sfn $SiteDir/releases/`$PREV $SiteDir/current
echo "Now serving `$PREV (was `$CUR)"
"@
    exit 0
}

# ----------------------------- FIRST-TIME SETUP ------------------------------
if ($Setup) {
    Step 'Uploading and running the VPS setup script (you may be asked for your sudo password)'
    scp -P $SshPort server/setup-vps.sh "${Target}:/tmp/setup-vps.sh"
    Check 'Upload of setup script'
    ssh -t -p $SshPort $Target "sed -i 's/\r`$//' /tmp/setup-vps.sh && sudo bash /tmp/setup-vps.sh $Domain $SshUser $Email; rm -f /tmp/setup-vps.sh"
    Check 'VPS setup'
}

# ----------------------------- BUILD -----------------------------------------
Step 'Building the site'
npm run build
Check 'npm run build'

$Release = Get-Date -Format 'yyyyMMdd-HHmmss'
$Archive = Join-Path $env:TEMP "portfolio-$Release.tgz"

Step 'Packing dist/'
tar -czf $Archive -C dist .
Check 'tar'

# ----------------------------- UPLOAD + SWITCH -------------------------------
try {
    Step "Uploading to $Target"
    scp -P $SshPort $Archive "${Target}:/tmp/portfolio-$Release.tgz"
    Check 'Upload'

    Step 'Activating the new release'
    Invoke-Remote @"
set -e
REL=$SiteDir/releases/$Release
mkdir -p `$REL
tar -xzf /tmp/portfolio-$Release.tgz -C `$REL
rm -f /tmp/portfolio-$Release.tgz
chmod -R a+rX `$REL
ln -sfn `$REL $SiteDir/current
cd $SiteDir/releases
ls -1 | grep -vx initial | sort -r | tail -n +$($KeepReleases + 1) | xargs -r rm -rf
echo "Live release: $Release"
"@
}
finally {
    Remove-Item $Archive -ErrorAction SilentlyContinue
}

Write-Host "`nDeployed: https://$Domain" -ForegroundColor Green
