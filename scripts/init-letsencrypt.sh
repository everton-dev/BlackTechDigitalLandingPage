#!/bin/sh
# =============================================================================
# One-time SSL bootstrap for the nginx + certbot stack.
#
# Problem it solves: the Nginx 443 server block references cert files that don't
# exist on a fresh server, so Nginx would crash-loop before Certbot can issue
# them. This script:
#   1. creates a temporary self-signed cert so Nginx can start,
#   2. starts Nginx,
#   3. deletes the dummy cert and requests the real one via the webroot,
#   4. reloads Nginx with the valid certificate.
#
# Run once on the VPS, from the repo root, after `.env` is populated:
#   sh scripts/init-letsencrypt.sh
# =============================================================================
set -eu

# Load DOMAIN / CERTBOT_EMAIL / CERTBOT_STAGING from .env
if [ -f .env ]; then
    # shellcheck disable=SC1091
    . ./.env
fi

: "${DOMAIN:?DOMAIN must be set in .env}"
: "${CERTBOT_EMAIL:?CERTBOT_EMAIL must be set in .env}"
STAGING="${CERTBOT_STAGING:-0}"

COMPOSE="docker compose -f docker-compose.yml -f docker-compose.prod.yml"
CERT_PATH="/etc/letsencrypt/live/${DOMAIN}"

echo "### [1/4] Creating a temporary self-signed certificate for ${DOMAIN} ..."
$COMPOSE run --rm --entrypoint "\
  sh -c 'mkdir -p ${CERT_PATH} && \
  openssl req -x509 -nodes -newkey rsa:2048 -days 1 \
    -keyout ${CERT_PATH}/privkey.pem \
    -out ${CERT_PATH}/fullchain.pem \
    -subj \"/CN=${DOMAIN}\"'" certbot

echo "### [2/4] Starting Nginx (and app services) with the dummy cert ..."
$COMPOSE up -d --no-deps nginx web api

echo "### [3/4] Deleting the dummy cert and requesting the real one ..."
$COMPOSE run --rm --entrypoint "\
  sh -c 'rm -rf ${CERT_PATH}'" certbot

STAGING_FLAG=""
if [ "$STAGING" != "0" ]; then
    echo "    (using Let's Encrypt STAGING environment)"
    STAGING_FLAG="--staging"
fi

$COMPOSE run --rm --entrypoint "\
  certbot certonly --webroot -w /var/www/certbot \
    ${STAGING_FLAG} \
    -d ${DOMAIN} -d www.${DOMAIN} \
    --email ${CERTBOT_EMAIL} \
    --rsa-key-size 2048 \
    --agree-tos \
    --non-interactive \
    --force-renewal" certbot

echo "### [4/4] Reloading Nginx with the issued certificate ..."
$COMPOSE exec nginx nginx -s reload

echo "### Done. https://${DOMAIN} should now serve a valid certificate."
