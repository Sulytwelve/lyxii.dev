---
docId: "NOTE-002"
title: "Architecture of lyxii.dev: Hardware Datasheet Meets Character Atelier"
summary: "Why this portal combines vintage Japanese electronics specification manuals with Lyxii's character palette on static Cloudflare Pages."
date: "2026-12-08"
category: "Design System"
tags: ["Design System", "Cloudflare Pages", "Lyxii"]
readTime: "3 min"
---

Many personal AI sites default to dark neon gradients and heavy 3D canvases. `lyxii.dev` takes a different route: calm drafting-paper surfaces, strict 1px borders, and a lightweight runtime.

## 1. Visual Anchors

The site's palette takes inspiration from **Lyxii**'s reference sheet and the **Butter Cat** (`favicon.svg`) pin:

- Pale pink and blush white for surfaces and highlights.
- Grey-purple for secondary callouts.
- Deep plum for high-contrast text, structure and controls.
- Butter gold for occasional status accents.

The character page separately displays samples taken from the updated reference sheet, preserving the iridescent appearance of the artwork.

## 2. Static-First on Cloudflare Pages

The site compiles to static HTML and CSS, with a small amount of vanilla JavaScript for the visitor's local clock, theme switch, character views, color copying and language preference.

English and Chinese pages are generated at build time. There is no client router, server-side rendering requirement or external font dependency.

