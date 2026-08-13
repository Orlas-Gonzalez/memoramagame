#!/usr/bin/env bash
set -euo pipefail

APP_NAME="orlando-memorama"
APP_DIR="/var/www/orlando-gonzalez-dev"
REMOTE_REPO="/tmp/orlando-gonzalez-dev.git"
BUILD_DIR="/tmp/orlando-gonzalez-dev-build"
DOMAIN="orlando.gonzalez.dev"
BASE_PATH="/gjzc/"

mkdir -p "$APP_DIR"
mkdir -p "$BUILD_DIR"

if [ ! -d "$REMOTE_REPO" ]; then
  git init --bare "$REMOTE_REPO"
fi

cat > "$REMOTE_REPO/hooks/post-receive" <<EOF
#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/var/www/orlando-gonzalez-dev"
BUILD_DIR="/tmp/orlando-gonzalez-dev-build"
REPO_DIR="/tmp/orlando-gonzalez-dev.git"

while read oldrev newrev refname; do
  if [ "$refname" = "refs/heads/main" ] || [ "$refname" = "refs/heads/master" ]; then
    git --work-tree="$BUILD_DIR" --git-dir="$REPO_DIR" checkout -f "$newrev"
    rm -rf "$BUILD_DIR"
    mkdir -p "$BUILD_DIR"
    git --work-tree="$BUILD_DIR" --git-dir="$REPO_DIR" archive "$newrev" | tar -x -C "$BUILD_DIR"
    cd "$BUILD_DIR"
    export VITE_BASE_PATH="/gjzc/"
    npm install --include=dev
    npm run build
    rm -rf "$APP_DIR/*"
    cp -a "$BUILD_DIR/dist/." "$APP_DIR/"
    chown -R www-data:www-data "$APP_DIR"
  fi
done
EOF
chmod +x "$REMOTE_REPO/hooks/post-receive"

cat > /etc/nginx/sites-available/orlando-gonzalez-dev <<EOF
server {
    listen 80;
    server_name orlando.gonzalez.dev www.orlando.gonzalez.dev;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name orlando.gonzalez.dev www.orlando.gonzalez.dev;

    ssl_certificate /etc/letsencrypt/live/orlando.gonzalez.dev/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/orlando.gonzalez.dev/privkey.pem;

    root /var/www/orlando-gonzalez-dev;
    index index.html;

    location /gjzc/ {
        try_files $uri $uri/ /gjzc/index.html;
    }

    location / {
        return 301 https://$server_name/gjzc/;
    }
}
EOF

ln -sf /etc/nginx/sites-available/orlando-gonzalez-dev /etc/nginx/sites-enabled/orlando-gonzalez-dev
nginx -t
systemctl reload nginx

printf '\nDeploy script ready.\n'
printf 'Push to VPS with:\n'
printf 'git remote add vps ssh://root@YOUR_VPS_IP/var/www/orlando-gonzalez-dev.git\n'
printf 'git push vps main\n\n'
