# Magic Bliss landing page

Static site, ready to upload as-is: everything is in `site/`.

- `site/index.html`: the page
- `site/assets/css/styles.css`: compiled Tailwind CSS (do not edit by hand)
- `site/assets/js/main.js`: WhatsApp links, menu filter, sundae flavours, order builder
- `site/assets/img/`: food photos cropped from the posters, as WebP (480px and 800px)

## Editing

1. Edit `site/index.html` (or `src/input.css` for custom styles).
2. Rebuild the CSS: `npm install` (once), then `npm run build` (or `npm run dev` to watch).

WhatsApp number: `WHATSAPP_NUMBER` in `main.js`, plus the `wa.me/923215598879`
and `tel:+923215598879` links in `index.html`.

To change a price, update the card, the matching `<option data-price>` in the order form,
and the message text in `data-wa`.

Icons: `site/favicon.ico`, `site/favicon-32.png`, `site/assets/img/apple-touch-icon.png`,
`icon-192.png` / `icon-512.png` (used by `site/site.webmanifest`). Full logo: `brand/magic-bliss-logo.png`.

Social sharing: `site/assets/img/og-image.jpg` (1200 × 630, designed in `preview/og-image-source.html`).
`preview/index.html` shows how the link looks on WhatsApp, Facebook and X.
Before going live, change `og:image` and `twitter:image` in `site/index.html` to full URLs
(`https://your-domain/assets/img/og-image.jpg`) and add `<meta property="og:url" content="https://your-domain/">`.

Original Stitch export and source posters: `stitch_remix_of_magic_bliss_food_website/`.
