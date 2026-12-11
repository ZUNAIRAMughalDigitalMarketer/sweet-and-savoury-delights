#!/usr/bin/env bash
# Builds the site into site/:
#  1. compiles Tailwind CSS
#  2. stamps a cache-busting version on the CSS/JS links in index.html
#  3. writes sitemap.xml and robots.txt, and turns the share-image links into full URLs.
#     The live address comes from SITE_URL if set, otherwise from Vercel's
#     VERCEL_PROJECT_PRODUCTION_URL (set automatically on every Vercel build),
#     so nothing needs changing when a custom domain is added later.
set -e
cd "$(dirname "$0")"

npx tailwindcss -c tailwind.config.js -i src/input.css -o site/assets/css/styles.css --minify
V=$(cat site/assets/css/styles.css site/assets/js/main.js | md5sum | cut -c1-8)
sed -i -E "s#(styles\.css|main\.js)(\?v=[a-z0-9]+)?\"#\1?v=$V\"#g" site/index.html

SITE_URL="${SITE_URL:-}"
if [ -z "$SITE_URL" ] && [ -n "${VERCEL_PROJECT_PRODUCTION_URL:-}" ]; then
  SITE_URL="https://$VERCEL_PROJECT_PRODUCTION_URL"
fi
SITE_URL="${SITE_URL%/}"

if [ -n "$SITE_URL" ]; then
  # social apps need full URLs for the share image
  sed -i -E "s#content=\"assets/img/#content=\"$SITE_URL/assets/img/#g; s#\"(image|logo)\": \"assets/img/#\"\1\": \"$SITE_URL/assets/img/#g" site/index.html
  if ! grep -q 'property="og:url"' site/index.html; then
    sed -i "s#  <meta property=\"og:site_name\" content=\"Magic Bliss\">#&\n  <meta property=\"og:url\" content=\"$SITE_URL/\">\n  <link rel=\"canonical\" href=\"$SITE_URL/\">#" site/index.html
  fi
  BASE="$SITE_URL"
else
  BASE="http://localhost:8080"   # local preview only; Vercel builds use the real address
fi

TODAY=$(date -u +%F)
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'
  echo '  <url>'
  echo "    <loc>$BASE/</loc>"
  echo "    <lastmod>$TODAY</lastmod>"
  echo '    <changefreq>monthly</changefreq>'
  echo '    <priority>1.0</priority>'
  for img in assets/img/og-image.jpg $(grep -oE 'assets/img/[a-z-]+-(800|680)\.webp' site/index.html | sort -u); do
    echo "    <image:image><image:loc>$BASE/$img</image:loc></image:image>"
  done
  echo '  </url>'
  echo '</urlset>'
} > site/sitemap.xml

printf 'User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n' "$BASE" > site/robots.txt

echo "built, version $V, sitemap for $BASE"
