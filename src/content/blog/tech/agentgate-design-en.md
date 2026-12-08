---
title: "Before you hand an agent your API: design trade-offs in agentgate"
description: Giving an agent an API key is easy. The hard parts are over-privilege, human sign-off, leaked credentials, accountability and unsafe retries. Here is agentgate's pipeline order, approval model and threat model.
date: 2026-08-14
tags: [MCP, Agent security, agentgate]
lang: en
topic: agents
format: article
translation: tech/agentgate-design
---

*中文版：[把 API 交给 Agent 之前：agentgate 的设计取舍](/blog/tech/agentgate-design/)*

Agents become useful when they can act on real systems, and almost every real system already has an HTTP API. The easy integration is to give the agent an API key and one tool per endpoint. That fails in predictable ways:

1. **Over-privilege.** The agent can call every endpoint the key can, and the key is usually broad.
2. **No human in the loop.** Actions that move money or delete data run without anyone signing off.
3. **Credential exposure.** Keys end up in prompts, tool arguments or logs.
4. **No accountability.** Afterwards, nobody can say which agent did what, or who allowed it.
5. **Unsafe retries.** Generic HTTP retry logic will happily re-send a POST.

[agentgate](/projects/agentgate/) is a single choke point between the agent and the API that handles all five without changing the upstream API. These are the main trade-offs I made while building it.

## What it is not

- Not an API gateway for human traffic. Kong and Envoy already do that well.
- Not an agent framework. It is protocol-level infrastructure that any MCP client can use.
- Not a replacement for the upstream service's own authorization. It is defense in depth on the agent path.

## The pipeline order is deliberate

Every call goes through: look up the tool → policy → validate arguments → rate limit → approval → execute → audit.

| Step | Why it sits here |
| --- | --- |
| Policy before validation | A role that may not call a tool learns nothing about its schema from validation errors |
| Validation before rate limit | Malformed calls are the model's mistake, not real load, so they don't spend the role's budget |
| Rate limit before approval | A looping agent can't flood the human approval queue |
| Approval before execution | Obviously |
| Audit last | Exactly one record per call, whatever the outcome, including denials and unknown tools |

## Tool inputs are flat

Path, query and header parameters are top-level properties, and the JSON body goes under `body`. The alternative, `{"path": {...}, "query": {...}, "body": {...}}`, mirrors HTTP but asks the model to understand HTTP. Flat inputs are what a model expects from a function. A parameter that happens to be named `body` is rejected at load time instead of being silently shadowed.

## Denied tools are hidden

`list_tools` only returns tools the current role can call. Showing a tool and then refusing it wastes context and invites the model to work around the refusal. A role that can't issue refunds shouldn't know refunds exist.

Hiding isn't a security boundary on its own, though. A call to a hidden tool is still checked and refused.

## Risk tiers come from HTTP semantics, with an escape hatch

GET is read, DELETE is destructive, everything else is write. That is right most of the time and needs no configuration. Real APIs break the rule, for example `POST /search` or `POST /reports/export`, so `x-agentgate-risk` in the spec overrides it per operation.

Roles carry a `max_risk` ceiling, so a read-only role is one line of config instead of an allowlist that has to be kept in sync with the API.

## Approvals: stateless for the agent, bound to the arguments

Three options I considered:

| Option | Problem |
| --- | --- |
| Block the tool call until a human decides | MCP clients time out, and holding a request open for minutes is fragile. Kept as an option (`wait_seconds`) for short, interactive approvals |
| Return an approval id and add a `check_approval(id)` tool | The model has to learn a protocol, and it could check the approval for one call and then execute another |
| **Return an approval id; the agent retries the identical call** | Chosen. Nothing new for the model to learn: "ask a human, then call again" |

The safety comes from binding the approval to `sha256(tool, canonical-json(args))` and to the role:

- Approving "refund $20 on order 1001" does not approve $2,000, or order 1002.
- Approvals are **single-use**. The move from approved to consumed happens atomically inside a `BEGIN IMMEDIATE` transaction, so two concurrent retries can't both execute.
- Approvals **expire**, so stale ones don't linger.
- **Denials are sticky.** Until it expires, retrying a denied call returns the same denial instead of opening a new request. Otherwise an agent could keep asking until a tired human clicked approve.
- Repeated calls while a request is pending reuse it, so the queue doesn't fill with duplicates.

## Why SQLite for approvals

The gateway usually runs as an MCP stdio subprocess launched by the client, and the approver uses a CLI in another terminal. The two need shared, durable, concurrency-safe state. SQLite provides that with no operations work: each operation opens a short connection and an immediate transaction, which is plenty for human-speed approvals. A networked deployment could put Postgres behind the same `ApprovalStore` interface.

## Credentials never touch the model

The upstream secret is read from the environment at request time and attached by the executor **after** the tool arguments are applied, so arguments can't override it. Header parameters such as `Authorization`, `Cookie` and `X-Api-Key` are removed from tool schemas at load time, and `additionalProperties: false` stops the model from smuggling one in.

A missing credential fails closed with a clear error instead of sending an unauthenticated request.

## Retry only what is safe to repeat

GET, HEAD, OPTIONS, PUT and DELETE are retried on 429, 502–504 and connection errors, with exponential backoff and jitter. POST and PATCH are never retried: if `POST /refunds` times out, you don't know whether the refund happened. Supporting idempotency keys would make POST retries safe. That is future work.

## The core doesn't know about the transport

`Gateway.call(name, args) -> CallResult` contains no MCP types. That paid off during development: the MCP Python SDK moved to a new 2.x server API, and only the ~75-line adapter had to change. The same pipeline can also sit behind an HTTP transport or be embedded in an agent framework.

## Results are structured JSON, and policy outcomes are errors

Every result is JSON with an `outcome` field (`ok`, `denied`, `pending_approval` and so on), and anything other than `ok` is flagged `isError`. Models handle "this didn't happen, here's why and what to do next" much better than an empty success or an opaque exception. The `pending_approval` message tells the model exactly what to say to the human and what to do afterwards.

## Threat model

| Threat | Mitigation |
| --- | --- |
| Agent calls an endpoint outside its job | RBAC allow / deny, `max_risk`, hidden tools |
| Prompt-injected agent attempts a destructive call | Approval required; the approver sees the exact redacted arguments |
| Arguments swapped after approval | Approval bound to the argument hash |
| Approval replayed | Single-use, atomic consume |
| Agent badgers the approver | Sticky denials; the rate limit sits in front of the approval queue |
| Credentials leak through prompts or logs | Injected server-side, stripped from schemas, redacted in audit and previews |
| Runaway loop hammers the API | Token-bucket rate limits per (role, tool) |
| Retry causes a double execution | Non-idempotent methods are never retried |

Out of scope for v0.1: a compromised host running the gateway, malicious OpenAPI specs (only local `$ref`s are followed, as a first guard), and data leaking through responses. Response filtering is on the roadmap.

## What testing taught me

Unit tests cover spec parsing, policy, the token bucket and the approval state machine, with an injectable clock. Pipeline tests mock the upstream with `respx`, and protocol tests go through a real in-memory MCP client session.

Two bugs got past all of that and only showed up in a manual end-to-end run, with the gateway launched as a real stdio subprocess and approvals made from the CLI in a separate process:

- **MCP clients strip the server's environment.** Credentials have to go in the client config's `env` block, or the gateway fails closed, as designed.
- **The CLI rejected `--config` after the subcommand.**

Running the real process topology end to end is still worth it.
