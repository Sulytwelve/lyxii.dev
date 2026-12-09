---
docId: "NOTE-002"
title: "A personal site laid out like a datasheet"
summary: "Numbered sections and fine rules for navigation, with Lyxii's pinks, plums, and Butter Cat accents for character."
date: "2026-12-08"
category: "Site design"
tags: ["Site design", "Astro", "Lyxii"]
readTime: "2 min"
updated: "2026-12-09"
---

I wanted the homepage to feel a little like an electronics datasheet. Numbers, thin rules, and compact headings make projects and notes easy to scan. The pinks, plums, and warm Butter Cat accent come from Lyxii's character design. The character page has room for the turnaround and close-ups, so the homepage doesn't have to carry them all.

Astro builds the pages as static HTML, with separate English and Chinese URLs and no client-side router. A small amount of vanilla JavaScript handles the theme, local time, character views, and palette copying. Spotify players load on demand. Cloudflare Pages hosts the site, and Pages Functions handle a few public endpoints, including Markdown negotiation.

The palette is a web reference. The iridescent trim comes through in the way color shifts across the artwork; a single swatch only shows the spot it was sampled from.
