# Static assets (`public/`)

Everything here is copied verbatim to the site root at build time.

| File | Purpose |
|---|---|
| `favicon.svg` | Browser tab icon (neon diamond brand mark). Modern browsers use SVG favicons directly. |
| `manifest.webmanifest` | PWA/install metadata; referenced from `index.html`. |
| `robots.txt` | Crawler directives + sitemap pointer. |
| `sitemap.xml` | Localized URLs (`/pt` `/en` `/es`) with hreflang alternates. |
| `og-image.svg` | **Source** for the social share image. |
| `og-image.png` | **Required** raster used by `SeoService` (`og:image`). See below. |

## Generating `og-image.png` (required for social previews)

Social crawlers (Facebook, LinkedIn, WhatsApp, X) do **not** reliably render SVG
for `og:image` — they need a 1200×630 PNG/JPG. Rasterize the SVG once:

```bash
# Option 1: rsvg-convert (librsvg)
rsvg-convert -w 1200 -h 630 og-image.svg -o og-image.png

# Option 2: ImageMagick
magick -background none -density 144 og-image.svg -resize 1200x630 og-image.png

# Option 3: headless Chrome / any SVG→PNG online tool at 1200×630
```

Commit the resulting `og-image.png` here. Until it exists, link previews fall
back to no image (the tags are still emitted and valid).

## Optional: `favicon.ico`

Some legacy crawlers request `/favicon.ico` at the root. The SVG favicon covers
all modern browsers; add an `.ico` only if you need legacy coverage.
