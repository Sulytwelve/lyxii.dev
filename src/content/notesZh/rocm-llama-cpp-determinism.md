---
docId: "NOTE-001"
title: "在 Arch Linux 中使用 llama.cpp 与 ROCm 进行可重复的本地推理"
summary: "记录如何控制量化模型的运行变量：KV 缓存、低温度参数与轻量基准测试。"
date: "2026-12-06"
category: "本地大模型"
tags: ["本地大模型", "ROCm", "llama.cpp", "Arch Linux"]
readTime: "4 分钟"
---

在 Arch Linux 上使用 ROCm 运行本地语言模型时，可以像对待嵌入式系统流水线一样控制变量：保持配置一致、测量内存占用，并尽量减少后台干扰。

## 1. 编译配置与可重复性

使用 ROCm 编译 `llama.cpp` 时，可以显式指定适用的 GPU 目标（`AMDGPU_TARGETS`）。对于代码生成或结构化抽取，可以尝试较低的采样温度，固定随机种子，并根据实际工作集设置上下文长度，而不是盲目分配 32K KV 缓存。低温度与固定种子并不能保证跨硬件、版本和并行配置时完全一致。

```bash
llama-server \
  -m ~/models/qwen2.5-coder-7b-q4_k_m.gguf \
  --ctx-size 8192 \
  --temp 0.15 \
  --seed 42 \
  --port 1234 \
  --flash-attn
```

## 2. 保持延迟稳定

- **量化：** `Q4_K_M` 和 `Q5_K_M` 是值得测试的量化格式，具体效果取决于模型、硬件及任务。
- **桌面资源隔离：** 运行 Wayland 桌面时，为桌面合成器预留显存空间，避免瞬时推理负载影响窗口渲染。
- **API 接口：** 利用本地兼容 OpenAI API 的接口，为 CLI、编辑器和实验原型提供统一的推理服务。

