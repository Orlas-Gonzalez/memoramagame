#!/usr/bin/env bash
set -euo pipefail

DOMAINS="orlando.gonzalez.dev www.orlando.gonzalez.dev"
EMAIL="tu-email@dominio.com"
DATA_PATH="$(pwd)/certbot"

mkdir -p "$DATA_PATH/conf" "$DATA_PATH/www"

if [ ! -e "$DATA_PATH/conf/renewal/" ]; then
  docker compose run --rm --entrypoint="" certbot sh -c "
    certbot certonly --webroot -w /var/www/certbot \
      --email $EMAIL \
      -d $DOMAINS \
      --agree-tos \
      --no-eff-email \
      --rsa-key-size 4096 \
      --force-renewal"
fi
