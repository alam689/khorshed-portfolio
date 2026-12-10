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
