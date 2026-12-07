---
core: Agent 是模型、上下文、工具、执行循环及反馈的组合；Harness 是让这套能力可靠运行的外部工程系统，而不是另一个模型。
coreEn: "An agent is a model plus context, tools, an execution loop and feedback. The harness is the engineering around it that makes it run reliably, not another model."
updated: 2026-11-28
lang: zh
---

## 概念地图

| 概念 | 解决的问题 |
| --- | --- |
| MCP | 工具、资源及提示的标准化连接 |
| Skill | 可复用的任务知识、操作流程与资源 |
| Workflow | 明确步骤、控制流、状态与重试 |
| Memory | 跨轮次或任务保留有价值的上下文 |
| Harness | 上下文装配、工具执行、权限、验证、预算和恢复 |
| Eval | 衡量任务完成率、正确性、成本与安全边界 |

## 实践

以 Notion Capture 为案例，拆分发现目录、提炼、定位、写入、读取验证。为重复写入、权限不足、过时目录和错误归属设计测试。工具实际执行成功才报告成功。
