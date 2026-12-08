---
core: 理解从预训练到线上推理的完整系统链路，以及分布式工程能力如何迁移到 AI 基础设施。
coreEn: "Understand the whole system path from pre-training to online inference, and how distributed-systems skills carry over to AI infrastructure."
updated: 2025-11-16
lang: zh
---

## 技术链路

- **预训练**：tokenization、Transformer、next-token prediction、大规模数据与梯度优化。
- **后训练**：监督微调、偏好优化、强化学习等方法；训练目标与评估不能混为一谈。
- **推理**：prefill、decode、KV cache、batching、量化，关注吞吐、首 token 延迟、每 token 延迟和显存。
- **基础设施**：数据并行、张量并行、流水线并行；GPU 调度、高速互联、checkpoint、分布式存储与容错。

## 推荐学习顺序

先理解 Transformer 输入输出与推理过程，再理解 GPU 内存瓶颈和通信，再学习并行训练及存储。结合实际工作积累高性能 I/O、可靠性、资源调度和性能分析，而不是追逐所有模型新闻。

## 实践

在本地或公开环境比较不同 batch size 下的吞吐与延迟，记录瓶颈和测量方法。
