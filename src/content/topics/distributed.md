---
core: 如何在多个独立节点可能发生延迟、故障和网络分区的情况下，提供正确、可用、可扩展的服务。
coreEn: "How to serve correctly, available and at scale when independent nodes can be slow, fail, or be cut off by network partitions."
updated: 2025-08-18
lang: zh
---

## 知识地图

- **一致性**：线性一致性、最终一致性、Quorum、Raft。W+R>N 只是读写集合相交条件，并不单独保证线性一致性。
- **数据**：复制、分片、热点、缓存、持久化与故障恢复。
- **流量**：负载均衡、限流、背压、排队、自动扩缩容。
- **可靠性**：超时、重试预算、指数退避与 jitter、熔断、幂等、故障隔离。
- **可观测性**：吞吐、错误率、P99/P999、饱和度、日志与 tracing。

## 实践路径

1. 从单服务限流器开始：token bucket、队列长度、租户隔离与内存回收。
2. 实现带超时、幂等和退避的服务调用，模拟节点故障和重试放大。
3. 设计 Teams 已读状态服务，明确读写规模、数据模型、一致性、热点与降级。

**验收**：能够解释架构为什么这样设计、最坏情况如何发生、用什么指标验证。
