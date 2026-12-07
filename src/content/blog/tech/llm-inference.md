---
title: LLM 推理：prefill、decode 与 KV cache
description: 为什么第一个字出来得慢、后面的字一个个往外蹦？推理的两个阶段瓶颈完全不同，理解这一点，就理解了大部分推理优化。
date: 2026-12-07
tags: [LLM, 推理, KV cache, GPU]
lang: zh
topic: llm
format: note
---

## 两个阶段

| 阶段 | 做什么 | 瓶颈 |
|---|---|---|
| **Prefill** | 一次性处理整个输入 prompt，算出每个位置的 K、V | 计算密集（compute-bound） |
| **Decode** | 每次生成一个 token，再把它接到末尾继续生成 | 访存密集（memory-bound） |

Prefill 时成百上千个 token 可以并行算，GPU 的算力被充分利用。Decode 时每步只算一个新 token，却要把**全部模型权重**和之前的 KV 从显存读一遍，算力闲着，带宽成了瓶颈。

所以有两个延迟指标：

- **TTFT**（首 token 延迟）：主要由 prefill 决定，prompt 越长越慢；
- **TPOT**（每个输出 token 的时间）：主要由 decode 决定，受显存带宽限制。

## KV cache 是什么

注意力计算需要前面所有 token 的 Key 和 Value。如果每生成一个 token 都重算一遍，代价是平方级的。KV cache 把算过的 K、V 存在显存里，下一步直接用。

代价是显存：KV cache 的大小 ≈ 2 × 层数 × KV 头数 × 头维度 × 序列长度 × batch × 每个数的字节数。长上下文、大 batch 时，它常常比模型权重还大。很多优化都围绕它展开：

- **GQA / MQA**：多个查询头共享一组 K、V，cache 缩小数倍；
- **PagedAttention**（vLLM）：像操作系统分页一样管理 cache，减少碎片；
- **Prefix caching**：相同的系统提示只算一次、多次复用；
- **KV 量化**：用更少的位数存 K、V。

## 为什么 batch 这么重要

Decode 是访存密集的：读一遍权重，只服务一个请求太亏。把多个请求拼成一个 batch，读一次权重服务几十个请求，吞吐成倍上升，单个请求的延迟只略微增加。

**连续批处理**（continuous batching）更进一步：某个请求一结束，马上把新请求补进来，而不是等整批结束。

## 其他常见手段

- **量化**：权重从 16 位降到 8 位或 4 位，读得更少、放得更多；
- **投机解码**：小模型先猜几个 token，大模型一次验证，猜对就省下几步；
- **Prefill / decode 分离**：两个阶段瓶颈不同，放到不同的机器上各自优化。

## 一个练习

在同一台机器上，固定输出长度，改变 batch size 和 prompt 长度，记录吞吐、TTFT 和 TPOT。画出来就能直观看到：prompt 变长时 TTFT 怎么涨，batch 变大时吞吐和延迟怎么权衡。
