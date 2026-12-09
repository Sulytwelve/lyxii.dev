---
docId: "NOTE-005"
title: "Embedded C as a hobby: a non-blocking blink"
summary: "An LED was enough to experiment with a timebase and a state machine."
date: "2026-12-09"
category: "Embedded"
tags: ["Embedded", "C"]
readTime: "2 min"
---

Embedded systems are a hobby for me. I've used C for small microcontroller experiments, starting with things like blinking an LED and working with timers.

In one exercise, I replaced a busy wait with a millisecond counter. The interrupt advanced the clock, and the main loop read the time and returned if it wasn't time to toggle the LED. Even with just one LED, I could check separately whether the clock was ticking and whether the application logic had reached the state transition.

I've also designed and developed 1S–7S battery protection boards as professional hardware work. This note is about the experiments I've done for fun with embedded C.
