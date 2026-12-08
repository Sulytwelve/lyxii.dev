---
docId: "NOTE-001"
title: "Reproducible Local LLM Inference with llama.cpp & ROCm on Arch Linux"
summary: "Notes on controlling variables in local quantized inference: KV cache sizing, low-temperature runs and lightweight benchmarking."
date: "2026-12-06"
category: "Local LLM"
tags: ["Local LLM", "ROCm", "llama.cpp", "Arch Linux"]
readTime: "4 min"
---

Running local language models on Arch Linux with ROCm can be approached like an embedded systems pipeline: fix the variables, measure the memory footprint and reduce background noise.

## 1. Build Flags & Reproducibility

When compiling `llama.cpp` against ROCm, explicitly select an appropriate GPU target (`AMDGPU_TARGETS`). For coding and structured extraction tasks, try a low sampling temperature, fix the random seed, and size context windows to the actual working set rather than blindly allocating 32K KV caches. A low temperature and fixed seed do not guarantee bit-for-bit reproducibility across hardware, versions and parallel configurations.

```bash
llama-server \
  -m ~/models/qwen2.5-coder-7b-q4_k_m.gguf \
  --ctx-size 8192 \
  --temp 0.15 \
  --seed 42 \
  --port 1234 \
  --flash-attn
```

## 2. Keeping Latency Predictable

- **Quantization:** Q4_K_M and Q5_K_M are formats worth testing; results depend on the model, hardware and task.
- **Compositor isolation:** Under Wayland, reserve memory headroom for the desktop compositor to help keep inference spikes from interfering with rendering.
- **API parity:** A local OpenAI-compatible endpoint lets CLI tools, editor helpers and experimental prototypes share one inference service.

