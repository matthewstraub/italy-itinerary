# Italy: Florence to Rome

Our 11-day Italy itinerary (October 2023) as a small static site: the day-by-day plan, an
interactive map, and links to each place's website, Apple Maps and Google Maps. Booking
codes, reservation names and times are left out.

**Live site:** <https://matthewstraub.github.io/italy-itinerary/>

## Editing

All the content lives in [`js/data.js`](js/data.js): days, places, notes and tips. Each
place needs `name`, `cat` (category), `town`, `lat` and `lng`; everything else is optional.
The comment at the top of the file lists every field.

## Previewing locally

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

Then open <http://localhost:8766>.

## Publishing

The site is served by GitHub Pages from the root of the `main` branch. Push to `main` and
Pages redeploys within a minute or two.

## Share card

`og-image.png`, the picture that shows up when the link is shared, is a 1200×630 screenshot of
[`tools/og-card.html`](tools/og-card.html). To change it, edit that file and re-render it from
the repo root with headless Chrome:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --no-first-run --user-data-dir="$(mktemp -d)" --window-size=1200,630 \
  --virtual-time-budget=8000 --screenshot="$PWD/og-image.png" "file://$PWD/tools/og-card.html"
```

Then open `og-image.png` and check it. The card loads Fraunces and Inter from Google Fonts, so
it needs a network connection; make sure it didn't fall back to another font and that
everything fits.

## Credits

- Map: [MapLibre GL JS](https://maplibre.org) with the free [OpenFreeMap](https://openfreemap.org) "Liberty" style (colours nudged toward Apple Maps in `js/app.js`), © [OpenMapTiles](https://www.openmaptiles.org/), data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Icons: [Lucide](https://lucide.dev) (ISC licence)
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter)
