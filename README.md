# Odisha, district by district

A guide to all 30 districts of Odisha: the places worth visiting, their history, and when to go. The home page has a map of the districts, coloured by the state's three revenue divisions (Northern, Central and Southern). Every district has its own page.

## Run it

```bash
npm install
npm run dev
```

## Write a district

1. Copy `src/content/districts/_template.md` to a file named after the district, for example `puri.md`.
2. Fill in the intro, the best time to go, how to get there, the places and the history.
3. The district page shows it straight away, with its contents list and Quick answers built from it.

The district names, headquarters and divisions live in `src/data/districts.ts`.

## On phones and offline

The guide can be installed on a phone like an app (Add to Home Screen). The first visit saves every page, so the whole guide works without a connection. The service worker is in `src/pages/sw.js.ts`.

## Search engines and AI assistants

- Every page has its own title, description, canonical link and share image.
- District pages describe themselves as tourist destinations with coordinates and a list of attractions, using schema.org data.
- Each page ends with Quick answers, short questions with direct answers, also published as FAQ data.
- `/sitemap.xml`, `/robots.txt` and `/llms.txt` (a plain text summary for AI tools) are generated at build time.
- The site address is set in `astro.config.mjs`.

## The map

The map is drawn from district boundaries in `data/odisha-districts.geojson`. After changing that file, run `npm run map` to rebuild `src/data/map.json`.

Boundaries come from [geoBoundaries](https://www.geoboundaries.org/), based on the Local Government Directory (2021), under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/).
