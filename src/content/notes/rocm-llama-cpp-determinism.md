---
docId: "NOTE-001"
title: "Local AI experiments on a Radeon 780M"
summary: "Trying the HIP and Vulkan backends in llama.cpp on Windows, hitting a memory allocation failure, and experimenting with OCR training."
date: "2026-12-06"
category: "Local AI"
tags: ["ROCm", "llama.cpp", "Local AI"]
readTime: "2 min"
updated: "2026-12-09"
---

My Windows machine has 32 GB of RAM and a Radeon 780M. I've tried Qwen models in the 7B and 9B range, Gemma 4 E2B and E4B, and gpt-oss-20b. I ran them to see how they felt; none became part of my daily workflow.

I tried both the HIP and Vulkan backends in `llama.cpp`, including one comparison with the same Qwen3-0.6B model. The speeds differed, but one interactive run isn't enough to say which backend is faster. The build and DLL details are in my [ROCm build notes for Windows](https://www.sulyhub.cn/note/20260620180112) (in Chinese).

A larger model taught me something more concrete. ROCm detected the GPU, but the run failed while allocating a compute buffer for the inference context. Detecting the device, reading the model file, and creating the context are three separate checks. Next time I'd hold the model and input fixed, then record prompt processing, generation speed, and memory separately.

I also tried training a text recognition model with ROCm. The results weren't good, and I didn't turn it into a model or benchmark report for release. This note is a record of what I tried and where I got stuck.
