---
title: agentgate
description: 策略执行型 MCP 网关：把任意 OpenAPI 服务暴露成 Agent 工具，带角色权限、高风险调用人工审批、限流和审计日志。
descriptionEn: "A policy-enforcing MCP gateway: exposes any OpenAPI service as agent tools, with role-based access, human approval for risky calls, rate limits and an audit log."
date: 2026-12-07
tags: [Python, MCP, Agent 安全, OpenAPI]
link: https://github.com/steveqwang/agentgate
repo: https://github.com/steveqwang/agentgate
featured: true
topic: agents
lang: zh
---

## 要解决的问题

把 API 交给 Agent 很容易，**安全地**交出去才难：

- 客服 Agent 能查订单，但**不能退款**。
- 退款可以走，但必须**有人签字**，而且只放行被批准的那一笔。
- 上游 API 密钥**永远不进模型上下文**。
- 出问题时要能查到：谁调了什么、参数是什么、谁批准的。

agentgate 在 Agent 和 API 之间放一个关卡，上面这些都在这里统一执行。

## 怎么工作

一次工具调用依次经过：JSON Schema 参数校验 → 策略（RBAC + 风险等级）→ 限流 → 是否需要人工审批 → 注入凭证后请求上游。每次调用都写一行 JSONL 审计日志。

| 能力 | 做法 |
|---|---|
| OpenAPI → MCP | 每个 operation 变成一个工具，输入是展平、可校验的 JSON Schema，本地 `$ref` 包括递归引用都会展开 |
| RBAC | 角色由 `allow` / `deny` 通配符加 `max_risk` 上限组成，deny 优先、默认拒绝；没权限的工具**直接对该角色隐藏** |
| 风险等级 | 按 HTTP 方法推断 `read` / `write` / `destructive`，可用 `x-agentgate-risk` 逐个覆盖 |
| 人工审批 | 审批绑定**参数哈希**、一次性、会过期；拒绝是“粘性”的，Agent 无法反复申请绕过 |
| 凭证隔离 | 上游认证由网关从环境变量注入，`Authorization` 类头从工具 schema 中剔除 |
| 安全重试 | 429 / 5xx / 连接错误做抖动退避重试，但**只对幂等方法**，POST 永不重试 |

## 几个设计取舍

- **核心不依赖 MCP。** `Gateway` 是普通的 async 类，MCP 适配层大约 75 行。安全逻辑不靠传输层就能测；开发过程中 MCP Python SDK 2.x 改了 server API，核心一行没动。
- **对 Agent 来说审批是无状态的。** 不需要额外的“查审批”工具，被批准后原样重试同一个调用即可；绑定参数哈希保证了这样做是安全的。
- **用 SQLite 存审批。** 网关是 MCP stdio 子进程，审批人用的是另一个 CLI 进程，两边不用起额外服务就能共享状态。

55 个测试覆盖策略、审批、执行器、网关流水线、MCP 往返和 CLI，CI 跑 Python 3.11–3.13。
