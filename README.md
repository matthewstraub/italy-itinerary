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
python3 -m http.server 8765
```

Then open <http://localhost:8765>.

## Publishing

The site is served by GitHub Pages from the root of the `main` branch. Push to `main` and
Pages redeploys within a minute or two.

## A site like this for another trip

[`trip-site-instructions.md`](trip-site-instructions.md) is a brief for Claude: attach it to a
new chat along with a trip's itinerary to build the same kind of site for that trip, starting
from this repo's code.

## Credits

- Map: [MapLibre GL JS](https://maplibre.org) with the free [OpenFreeMap](https://openfreemap.org) "Liberty" style (colours nudged toward Apple Maps in `js/app.js`), © [OpenMapTiles](https://www.openmaptiles.org/), data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Icons: [Lucide](https://lucide.dev) (ISC licence)
- Fonts: [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter)
