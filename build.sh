#!/usr/bin/env bash
# Builds CSS, then stamps a cache-busting version on the CSS/JS links in index.html
set -e
cd "$(dirname "$0")"
npx tailwindcss -c tailwind.config.js -i src/input.css -o site/assets/css/styles.css --minify
V=$(cat site/assets/css/styles.css site/assets/js/main.js | md5sum | cut -c1-8)
sed -i -E "s#(styles\.css|main\.js)(\?v=[a-z0-9]+)?\"#\1?v=$V\"#g" site/index.html
echo "built, version $V"
