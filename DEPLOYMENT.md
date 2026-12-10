# Deployment Guide: Portfolio on Hostinger VPS (domain at Namecheap)

This guide deploys the React portfolio (a static site built with Vite) to a Hostinger VPS that **already hosts other applications**, using a domain registered at **Namecheap**.

- The VPS needs only **Nginx**. Node.js is not required on the server.
- Only **one new Nginx site** is added. Other sites, the default site and the firewall are not touched.
- Every deploy keeps the **last 5 versions**, so you can roll back with one command.

---

## Contents

1. [What goes where](#1-what-goes-where)
2. [Requirements](#2-requirements)
3. [Step 1: Point the Namecheap domain to the VPS](#3-step-1-point-the-namecheap-domain-to-the-vps)
4. [Step 2: Fill in the settings](#4-step-2-fill-in-the-settings)
5. [Step 3: First deploy](#5-step-3-first-deploy)
6. [Updating the site](#6-updating-the-site)
7. [Rolling back](#7-rolling-back)
8. [What ends up on the VPS](#8-what-ends-up-on-the-vps)
9. [Safety for the other apps on the VPS](#9-safety-for-the-other-apps-on-the-vps)
10. [Troubleshooting](#10-troubleshooting)
11. [Script: deploy.ps1 (local)](#11-script-deployps1-local)
12. [Script: server/setup-vps.sh (VPS)](#12-script-serversetup-vpssh-vps)

---

## 1. What goes where

| Location | File | Purpose |
|---|---|---|
| **Your PC** (project folder) | `deploy.ps1` | Builds the site, uploads it and switches the VPS to the new version |
| **Your PC** (project folder) | `server/setup-vps.sh` | One-time VPS setup. It stays on your PC; `deploy.ps1 -Setup` copies it to the VPS, runs it and deletes it afterwards |
| **VPS** | nothing to copy by hand | Everything is created by the scripts (see [section 8](#8-what-ends-up-on-the-vps)) |

Project layout:

```
Khorshed_info/
├── deploy.ps1            <- run this on your PC
├── server/
│   └── setup-vps.sh      <- uploaded and run on the VPS by "deploy.ps1 -Setup"
├── src/                  <- site source (content is in src/data.js)
├── public/               <- photo and CV
└── dist/                 <- build output (created by "npm run build")
```

---

## 2. Requirements

**On your PC (Windows):**
- Node.js and npm (already used to build the site)
- OpenSSH client (`ssh`, `scp`) and `tar`. Both come with Windows 10/11; check with `ssh -V` and `tar --version`
- SSH access to the VPS (password or SSH key)

**On the VPS (Hostinger):**
- Ubuntu (or Debian) with **Nginx** serving the existing sites on port 80/443
- An SSH user that is `root` or can use `sudo`

> If the other apps are served by **Apache, Caddy or a Docker proxy** (for example Traefik or Nginx Proxy Manager) instead of Nginx, the setup script detects it and stops without changing anything. In that case the site must be added to that web server instead.

---

## 3. Step 1: Point the Namecheap domain to the VPS

1. Find the VPS IP: **Hostinger hPanel → VPS → Overview**.
2. In Namecheap go to **Domain List → Manage → Advanced DNS**.
3. Add these records:

| Type | Host | Value | TTL |
|---|---|---|---|
| A Record | `@` | `<your VPS IP>` | Automatic |
| A Record | `www` | `<your VPS IP>` | Automatic |

4. **Delete** any existing *URL Redirect*, *CNAME* or parking records for `@` and `www`. They override the A records.
5. Check under **Nameservers** that the domain uses **Namecheap BasicDNS**. If it uses other nameservers, add the records there instead.

DNS changes usually take effect within 5–30 minutes, and occasionally up to a few hours. Check with:

```powershell
nslookup yourdomain.com
nslookup www.yourdomain.com
```

Both should return the VPS IP.

---

## 4. Step 2: Fill in the settings

Open `deploy.ps1` and edit the **SETTINGS** block:

```powershell
$Domain  = 'yourdomain.com'      # your Namecheap domain, without www
$VpsIp   = '0.0.0.0'             # Hostinger VPS IP
$SshUser = 'root'                # SSH user on the VPS
$Email   = 'you@example.com'     # for the free SSL certificate (Let's Encrypt)
$SshPort = 22
$KeepReleases = 5                # old versions kept on the server for rollback
```

If PowerShell refuses to run scripts, run this once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

---

## 5. Step 3: First deploy

In PowerShell, inside the project folder:

```powershell
.\deploy.ps1 -Setup
```

What it does:

1. Uploads `server/setup-vps.sh` to the VPS and runs it with `sudo` (you may be asked for your SSH and sudo passwords).
2. The setup script creates `/var/www/<domain>` and a new Nginx site, tests the config and reloads Nginx.
3. If the domain already points to the VPS, it requests a free **SSL certificate** and turns on the HTTP → HTTPS redirect.
4. Builds the site (`npm run build`), uploads it and makes it live.

Open `https://yourdomain.com` to check.

> **If DNS was not ready yet**, the script skips SSL and the site works over plain HTTP. Once `nslookup` shows the VPS IP, run `.\deploy.ps1 -Setup` again to add HTTPS. Running it again is safe.

---

## 6. Updating the site

After you change content (for example `src/data.js`, the photo or the CV in `public/`):

```powershell
.\deploy.ps1
```

The site switches to the new version in one step, so visitors never see a half-uploaded site. No Nginx reload is needed.

---

## 7. Rolling back

To go back to the previous version:

```powershell
.\deploy.ps1 -Rollback
```

Run it again to go back one more version (up to the number set in `$KeepReleases`). The next normal `.\deploy.ps1` makes the newest build live again.

---

## 8. What ends up on the VPS

```
/var/www/<domain>/
├── current -> releases/20261210-153000     (symlink to the live version)
└── releases/
    ├── initial/                            ("coming soon" page from setup)
    ├── 20261210-150000/
    └── 20261210-153000/                    (latest 5 kept)

/etc/nginx/sites-available/<domain>         (this site's Nginx config)
/etc/nginx/sites-enabled/<domain>           (link that enables it)
/var/log/nginx/<domain>.access.log
/var/log/nginx/<domain>.error.log
/etc/letsencrypt/live/<domain>/             (SSL certificate, renews automatically)
```

---

## 9. Safety for the other apps on the VPS

The setup script is written for a shared VPS:

| Safeguard | Effect |
|---|---|
| Adds only its own site file | Other Nginx sites, `default` and `nginx.conf` are not edited or removed |
| Domain conflict check | Stops if any enabled Nginx site already uses the domain |
| Port 80 check | Stops if port 80 belongs to something other than Nginx (Apache, Caddy, Docker) |
| `nginx -t` before reload | If the config fails the test, the new site is disabled again and Nginx keeps running unchanged |
| Firewall untouched | No `ufw` changes; ports 80/443 are assumed open already for the existing sites |
| SSL only for this domain | `certbot` is run only with this domain and `www` |
| Config written once | Running setup again does not overwrite the SSL settings certbot added |

---

## 10. Troubleshooting

| Problem | Fix |
|---|---|
| `Edit the SETTINGS block...` | Fill in `$Domain` and `$VpsIp` in `deploy.ps1` |
| `running scripts is disabled` | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| `Permission denied (publickey,password)` | Check `$SshUser`, the password or SSH key, and `$SshPort` (Hostinger uses 22 by default) |
| `Domain already configured in: ...` | Another Nginx site already uses this domain. Remove it from that site, or use a different domain |
| `Port 80 is used by a web server other than Nginx` | The VPS uses Apache, Caddy or Docker; the site has to be added there |
| `DNS ... does not point to ... skipping SSL` | Wait for Namecheap DNS, check with `nslookup`, then run `.\deploy.ps1 -Setup` again |
| `certbot failed` | Usually DNS or port 443 closed in the Hostinger firewall (hPanel → VPS → Firewall). Fix it and rerun `-Setup` |
| Old version still showing | Hard-refresh the browser (Ctrl+F5). `index.html` is sent with `no-cache`, so this is rare |
| `404` or the "coming soon" page | The first deploy didn't finish; run `.\deploy.ps1` again |

Useful commands on the VPS:

```bash
sudo nginx -t                                   # test the Nginx config
sudo tail -n 50 /var/log/nginx/<domain>.error.log
ls -l /var/www/<domain>/current                 # which version is live
sudo certbot certificates                       # SSL status and expiry
```

---

## 11. Script: `deploy.ps1` (local)

Save as `deploy.ps1` in the project root.

```powershell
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
```

---

## 12. Script: `server/setup-vps.sh` (VPS)

Save as `server/setup-vps.sh` in the project. Keep **LF** line endings (`deploy.ps1` also strips Windows line endings before running it, as a safeguard).

```bash
#!/usr/bin/env bash
# =============================================================================
#  One-time VPS setup for the portfolio (runs ON THE VPS, Ubuntu + Nginx).
#  Normally you don't run this by hand: `.\deploy.ps1 -Setup` uploads and runs it.
#
#  Safe for a VPS that already hosts other sites:
#    - adds ONE new Nginx site file; never edits or removes other sites
#    - does not touch the default site, the firewall or other apps
#    - aborts if the domain is already used by another Nginx site
#    - if the new config fails `nginx -t`, it is removed and Nginx is left as it was
#
#  Usage: sudo bash setup-vps.sh <domain> [deploy_user] [email_for_ssl]
#  Example: sudo bash setup-vps.sh khorshedalam.com root me@example.com
# =============================================================================
set -euo pipefail

DOMAIN="${1:?Usage: sudo bash setup-vps.sh <domain> [deploy_user] [email]}"
DEPLOY_USER="${2:-${SUDO_USER:-root}}"
EMAIL="${3:-}"

SITE_DIR="/var/www/${DOMAIN}"
CONF="/etc/nginx/sites-available/${DOMAIN}"
LINK="/etc/nginx/sites-enabled/${DOMAIN}"

say()  { printf '\n\033[1;33m==> %s\033[0m\n' "$*"; }
fail() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$*" >&2; exit 1; }

[[ $EUID -eq 0 ]] || fail "Run with sudo."
id "$DEPLOY_USER" >/dev/null 2>&1 || fail "User '$DEPLOY_USER' does not exist."

# --- 1. Nginx ---------------------------------------------------------------
if ! command -v nginx >/dev/null 2>&1; then
  say "Nginx not found, installing"
  apt-get update -y && apt-get install -y nginx
fi

# Another web server (Apache, Caddy, a Docker proxy...) on port 80 means this
# script's Nginx approach would not work. Stop instead of guessing.
if ss -ltnp '( sport = :80 )' | grep -q LISTEN && ! ss -ltnp '( sport = :80 )' | grep -q nginx; then
  ss -ltnp '( sport = :80 )'
  fail "Port 80 is used by a web server other than Nginx. Add the site to that server instead."
fi

# --- 2. Domain must not already belong to another site ------------------------
DOMAIN_RE="${DOMAIN//./\\.}"
CONFLICTS=$(grep -RlE "server_name[^;]*[[:space:]](www\.)?${DOMAIN_RE}([[:space:];]|$)" \
              /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null | grep -vx "$LINK" || true)
[[ -z "$CONFLICTS" ]] || fail "Domain already configured in: ${CONFLICTS}"

# --- 3. Site folders (releases/ + current symlink) ----------------------------
say "Creating ${SITE_DIR}"
mkdir -p "${SITE_DIR}/releases"
if [[ ! -e "${SITE_DIR}/current" ]]; then
  mkdir -p "${SITE_DIR}/releases/initial"
  echo '<!doctype html><title>Coming soon</title><p>Site is being deployed.</p>' \
    > "${SITE_DIR}/releases/initial/index.html"
  ln -sfn "${SITE_DIR}/releases/initial" "${SITE_DIR}/current"
fi
chown -R "${DEPLOY_USER}:${DEPLOY_USER}" "${SITE_DIR}"
chmod -R a+rX "${SITE_DIR}"

# --- 4. Nginx site (written once; reruns keep certbot's SSL edits) ------------
if [[ -f "$CONF" ]]; then
  say "Keeping existing ${CONF}"
else
  say "Writing ${CONF}"
  cat > "$CONF" <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    root ${SITE_DIR}/current;
    index index.html;

    access_log /var/log/nginx/${DOMAIN}.access.log;
    error_log  /var/log/nginx/${DOMAIN}.error.log;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Built JS/CSS have hashed names, so they can be cached for a year
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # index.html must never be cached, so new deploys show up immediately
    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    gzip on;
    gzip_types text/css application/javascript image/svg+xml;
}
EOF
fi

ln -sfn "$CONF" "$LINK"
if ! nginx -t; then
  rm -f "$LINK"
  fail "Nginx config test failed. The new site was disabled; other sites are untouched."
fi
systemctl reload nginx
say "Site enabled over HTTP"

# --- 5. HTTPS (only once DNS points here) --------------------------------------
SERVER_IP=$(curl -fs4 --max-time 5 https://api.ipify.org || hostname -I | awk '{print $1}')
resolve() { getent ahostsv4 "$1" | awk '{print $1; exit}'; }
DOMAINS=()
[[ "$(resolve "$DOMAIN")"     == "$SERVER_IP" ]] && DOMAINS+=(-d "$DOMAIN")
[[ "$(resolve "www.$DOMAIN")" == "$SERVER_IP" ]] && DOMAINS+=(-d "www.$DOMAIN")

if [[ -z "$EMAIL" ]]; then
  say "No email given, skipping SSL. Rerun with an email to enable HTTPS."
elif [[ ${#DOMAINS[@]} -eq 0 ]]; then
  say "DNS for ${DOMAIN} does not point to ${SERVER_IP} yet, skipping SSL. Rerun once DNS has updated."
else
  if ! command -v certbot >/dev/null 2>&1; then
    apt-get update -y && apt-get install -y certbot python3-certbot-nginx
  fi
  say "Requesting SSL certificate"
  certbot --nginx "${DOMAINS[@]}" --redirect --non-interactive --agree-tos -m "$EMAIL" \
    || say "certbot failed; the site still works over HTTP. Check the message above."
fi

say "Done. Files go to ${SITE_DIR}/current (owned by ${DEPLOY_USER})."
```
