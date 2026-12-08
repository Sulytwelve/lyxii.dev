---
docId: "NOTE-004"
title: "Krita Palette Calibration & Reference Sheet Workflow for Lyxii"
summary: "Managing consistent skin tones, pink hair and holographic fabric across Krita canvases and web exports."
date: "2026-11-19"
category: "Krita"
tags: ["Krita", "Lyxii", "Design System"]
readTime: "3 min"
---

When moving character artwork from **Krita** to static web pages, color drift usually happens at two boundaries: working color space mismatches and overly aggressive JPEG compression on soft pastel gradients.

## Export Checklist

- Paint master sheets in 8-bit or 16-bit sRGB (or convert cleanly from Display P3 before export) so pink remains consistent on both light and dark pages.
- Export illustrations and detail crops as WebP to reduce file size and preserve delicate hair linework. Compression ratios depend on each image and quality setting.
- Keep modular crops (front, side, back and close-up details) under `public/images/lyxii-v2/` so the character dossier can switch views.

