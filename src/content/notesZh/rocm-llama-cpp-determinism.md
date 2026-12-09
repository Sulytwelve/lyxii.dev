---
docId: "NOTE-001"
title: "在 Radeon 780M 上折腾本地模型"
summary: "在 Windows 上试跑 llama.cpp 的 HIP 和 Vulkan 后端，踩过内存分配失败，也试过训练文字识别模型。"
date: "2026-12-06"
category: "本地 AI"
tags: ["ROCm", "llama.cpp", "本地 AI"]
readTime: "2 分钟"
updated: "2026-12-09"
---

我这台电脑有 32 GB 内存，用 Radeon 780M 在 Windows 上折腾过本地模型。试过 Qwen 系列的 7B、9B 级别模型，也试过 Gemma 4 的 E2B、E4B 和 gpt-oss-20b。它们都是拿来体验的，没有进我的日常工作流。

工具方面，我用 `llama.cpp` 跑过 HIP 和 Vulkan，也用同一个 Qwen3-0.6B 做过一次两边的试跑。输出速度有差别，不过一次交互测试还不能说明哪个后端更快。我还在梨记写过一份 [Windows 上用 ROCm 编译 llama.cpp 的记录](https://www.sulyhub.cn/note/20260620180112)，编译和 DLL 的细节在那里。

更大的模型给过我一个更直观的教训：一次试跑里，ROCm 认出了核显，但模型在初始化推理上下文时分配计算缓冲区失败。设备被识别、模型文件能读、上下文能建起来，是三个不同的检查点。下次做对比，我会先固定模型和输入，再分别记提示词处理、生成速度和内存，不拿一次成功或失败当结论。

我也用 ROCm 试过训练文字识别模型。结果不理想，没有整理成能发布的模型或性能报告。这一篇只是记录我试过什么、踩过什么坑。
