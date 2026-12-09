---
docId: "NOTE-006"
title: "Why the LogPipe tutorial has its own site"
summary: "LogWeave is my graduation project, LogPipe is its backend engine, and the tutorial is the part you can build along with."
date: "2026-12-09"
category: "Logging"
tags: ["Rust", "LogPipe", "Tutorials"]
readTime: "2 min"
---

When I code, I usually have a browser and an editor open anyway. The [LogPipe tutorial](https://logpipe-tutorial.lyxii.space/) works as a reference pane in the browser. I can keep using my terminal and editor normally and jump back to the exact step when I get stuck.

LogWeave (织志) is my graduation project for collecting and analyzing logs from multiple nodes. LogPipe is the name of its backend engine. The public tutorial starts with an empty directory and builds a runnable Rust logging backend chapter by chapter. Readers don't have to read the full graduation project first, and the verification steps give them output to compare with their own.

One question I care about is what the server promises when it replies “received.” That belongs in the protocol documentation, and tests can enforce the important behavior. A reader can get the example running first and come back to why those conditions matter.
