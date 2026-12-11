# Magic Bliss landing page

Static one-page site. Everything that gets deployed is in `site/`.

- `site/index.html`: the page
- `site/assets/css/styles.css`: compiled Tailwind CSS (do not edit by hand; source is `src/input.css`)
- `site/assets/js/main.js`: WhatsApp links, menu filter, card counters, dish picker, order list
- `site/assets/img/`: optimized WebP images (320/480/640/800px) and thumbnails
- `site/assets/fonts/`: self-hosted Faustina and Instrument Sans (no Google Fonts request)
- `source-images/`: original sundae photos the WebP images were made from
- `brand/magic-bliss-logo.png`: full logo with transparent background

## Build

```
npm install      # once
npm run build    # compiles CSS, stamps cache-busting versions, writes sitemap.xml + robots.txt
```

## Deploy on Vercel

Import the GitHub repo in Vercel; `vercel.json` already sets everything
(build command `npm run build`, output folder `site`, long caching for `/assets`).

During each Vercel build, `build.sh` reads the site address Vercel provides
(`VERCEL_PROJECT_PRODUCTION_URL`) and uses it for `sitemap.xml`, `robots.txt`,
the canonical link and the social share image links. When a custom domain is added
in Vercel, the next deploy picks it up automatically. To force an address, set a
`SITE_URL` environment variable in Vercel (e.g. `https://magicbliss.pk`).

After the first deploy, submit `https://<your-address>/sitemap.xml` in Google Search Console.

## Editing

- WhatsApp number: `WHATSAPP_NUMBER` in `main.js`, plus the `wa.me/923215598879`
  and `tel:+923215598879` links in `index.html`.
- Prices: each dish's price is on its menu card, in its `data-price` option in the order form,
  and in its `data-value` name; change all three.
- Rebuild after editing: `npm run build`.

## Icons and sharing

Favicons: `site/favicon.ico`, `site/favicon-32.png`, `site/assets/img/apple-touch-icon.png`,
`icon-192.png` / `icon-512.png` (used by `site/site.webmanifest`).

Share image: `site/assets/img/og-image.jpg` (1200 × 630, designed in `preview/og-image-source.html`).
`preview/index.html` shows how the link looks on WhatsApp, Facebook and X.

Original Stitch export and source posters: `stitch_remix_of_magic_bliss_food_website/`.
