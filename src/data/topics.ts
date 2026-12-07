// The five technical directions. Posts and projects point to one of these by `id`.
// `color` is the direction's colour everywhere on the site; `glyph` is its small drawing.
//
// `nodes` is the direction's knowledge map, shown on /tech/ under 知识体系.
// Each node is one subject, at one of three levels (1 = foundations, 2 = core,
// 3 = advanced). A node with `post: 'tech/<file-name>'` lights up and links to that
// post once the post exists; `href` links elsewhere (a project, a demo). A node
// with neither is shown as planned. To add a note: write the post, then put its id
// in the node's `post`.
import { T, type Bi } from './profile';

export type Node = { t: Bi; d: Bi; level: 1 | 2 | 3; post?: string; href?: string };

export const topics = [
  {
    id: 'agents', color: '#8b1e3f', glyph: 'loop', name: T('AI Systems', 'AI 系统'),
    scope: T('Systems built on top of models: retrieval, knowledge bases, agents, tools, memory and evaluation.', '在模型之上搭系统：检索、知识库、Agent、工具、记忆与评测。'),
    nodes: [
      { level: 1, t: T('Embeddings and vector search', '向量与向量检索'), d: T('What an embedding captures, ANN indexes, recall vs speed.', 'Embedding 表达了什么，ANN 索引，召回与速度的权衡。') },
      { level: 1, t: T('Chunking and indexing documents', '文档切分与入库'), d: T('Chunk size, overlap, structure-aware splitting, metadata.', '块大小、重叠、按结构切分、元数据。') },
      { level: 2, t: T('The RAG pipeline end to end', 'RAG 全链路'), d: T('Ingest, retrieve, rerank, assemble, generate, cite, evaluate.', '入库、召回、重排、组装、生成、引用、评测。'), post: 'tech/rag-pipeline' },
      { level: 2, t: T('Hybrid search and reranking', '混合检索与重排'), d: T('BM25 plus vectors, fusion, cross-encoder rerankers.', 'BM25 + 向量、结果融合、交叉编码重排。') },
      { level: 2, t: T('The agent loop and its harness', 'Agent 执行循环与 Harness'), d: T('Model, context, tools, loop, feedback; what the harness owns.', '模型、上下文、工具、循环、反馈；Harness 负责什么。'), post: 'tech/agent-loop-harness' },
      { level: 2, t: T('MCP and tool calling', 'MCP 与工具调用'), d: T('Tool schemas, permissions, approvals, safe retries.', '工具描述、权限、审批、安全重试。'), post: 'tech/agentgate-design' },
      { level: 3, t: T('Memory and context engineering', '记忆与上下文工程'), d: T('What to keep, compress or fetch on demand across turns.', '跨轮次该保留、压缩、按需取回什么。') },
      { level: 3, t: T('Evaluating RAG and agents', 'RAG 与 Agent 评测'), d: T('Retrieval metrics, task success, cost, regression sets.', '检索指标、任务完成率、成本、回归集。') },
      { level: 3, t: T('Knowledge bases in production', '知识库上线'), d: T('Freshness, permissions, deletion, multi-tenant indexes.', '更新时效、权限、删除、多租户索引。') },
      { level: 1, t: T('Structured output and function calling', '结构化输出与函数调用'), d: T('JSON schemas, validation, recovering from bad output.', 'JSON Schema、校验、坏输出的恢复。') },
      { level: 1, t: T('Prompt and context basics', '提示词与上下文基础'), d: T('System prompts, few-shot, long context limits.', '系统提示、少样本、长上下文的边界。') },
      { level: 2, t: T('Query rewriting and multi-hop retrieval', '查询改写与多跳检索'), d: T('HyDE, decomposition, retrieving in rounds.', 'HyDE、问题拆解、多轮检索。') },
      { level: 2, t: T('Graph RAG and structured knowledge', 'Graph RAG 与结构化知识'), d: T('When entities and relations beat chunks.', '什么时候实体关系比文本块更好用。') },
      { level: 2, t: T('Workflows vs agents', 'Workflow 与 Agent 的取舍'), d: T('Fixed steps when you can, autonomy when you must.', '能固定步骤就固定，必须自主时才放权。') },
      { level: 3, t: T('Multi-agent orchestration', '多 Agent 编排'), d: T('Planner/worker, hand-offs, shared state, failure modes.', '规划者与执行者、交接、共享状态、失败模式。') },
      { level: 3, t: T('Guardrails and prompt injection', '护栏与提示词注入'), d: T('Untrusted input, tool permissions, output filtering.', '不可信输入、工具权限、输出过滤。') },
      { level: 3, t: T('Computer use and browser agents', 'Computer Use 与浏览器 Agent'), d: T('Acting through screens; reliability and safety.', '通过屏幕操作；可靠性与安全。') },
      { level: 3, t: T('Cost and latency of AI systems', 'AI 系统的成本与延迟'), d: T('Caching, routing, batching, small models first.', '缓存、路由、批处理、小模型优先。') },
    ] as Node[],
  },
  {
    id: 'llm', color: '#3d3bb8', glyph: 'tokens', name: T('LLMs', 'LLM'),
    scope: T('How the models work: from pretraining to serving, and the hardware underneath.', '模型本身如何工作：从预训练到线上推理，以及底下的硬件。'),
    nodes: [
      { level: 1, t: T('Tokens and the Transformer', 'Token 与 Transformer'), d: T('Tokenization, attention, what a forward pass computes.', '分词、注意力、一次前向计算在算什么。') },
      { level: 1, t: T('What pretraining does', '预训练在做什么'), d: T('Next-token prediction, data, scaling, what the loss buys.', 'Next-token 预测、数据、规模，loss 换来了什么。'), post: 'tech/llm-pretraining' },
      { level: 2, t: T('Post-training: SFT, preferences, RL', '后训练：SFT、偏好优化与 RL'), d: T('Turning a base model into an assistant.', '把基座模型变成助手。') },
      { level: 2, t: T('Inference: prefill, decode, KV cache', '推理：prefill、decode 与 KV cache'), d: T('Why the first token is slow and the rest are memory-bound.', '为什么首 token 慢、后续 token 受显存带宽限制。'), post: 'tech/llm-inference' },
      { level: 2, t: T('GPUs, memory and bandwidth', 'GPU、显存与带宽'), d: T('FLOPs vs bytes, HBM, why batch size matters.', '算力与访存、HBM、为什么 batch 很关键。') },
      { level: 3, t: T('Quantization', '量化'), d: T('INT8/INT4, weight vs activation, accuracy trade-offs.', 'INT8/INT4、权重与激活、精度代价。') },
      { level: 3, t: T('Parallel training: DP, TP, PP', '并行训练：数据、张量、流水线'), d: T('How a model too big for one GPU is trained.', '单卡放不下的模型怎么训。') },
      { level: 3, t: T('Interconnect, checkpoints and storage', '互联、Checkpoint 与存储'), d: T('NVLink, InfiniBand, failure recovery at cluster scale.', 'NVLink、InfiniBand、集群级故障恢复。') },
      { level: 1, t: T('Sampling: temperature, top-p, logits', '采样：温度、top-p 与 logits'), d: T('How the next token is actually chosen.', '下一个 token 到底怎么选出来。') },
      { level: 1, t: T('Scaling laws', 'Scaling Law'), d: T('Compute, data and parameters; what grows with what.', '算力、数据、参数，谁跟着谁涨。') },
      { level: 2, t: T('Training data pipelines', '训练数据管线'), d: T('Crawl, dedup, filter, mix; data quality as a lever.', '抓取、去重、过滤、配比；数据质量是杠杆。') },
      { level: 2, t: T('Attention variants: MQA, GQA, long context', '注意力变体：MQA、GQA 与长上下文'), d: T('Smaller KV caches, RoPE scaling, sparse attention.', '更小的 KV cache、RoPE 扩展、稀疏注意力。') },
      { level: 2, t: T('Serving engines: vLLM, continuous batching', '推理引擎：vLLM 与连续批处理'), d: T('PagedAttention, schedulers, throughput vs latency.', 'PagedAttention、调度器、吞吐与延迟。') },
      { level: 2, t: T('Mixture of Experts', '混合专家（MoE）'), d: T('Sparse activation, routing, expert parallelism.', '稀疏激活、路由、专家并行。') },
      { level: 3, t: T('Speculative decoding', '投机解码'), d: T('A small model drafts, the big one verifies.', '小模型起草，大模型验证。') },
      { level: 3, t: T('Reasoning models and test-time compute', '推理模型与测试时计算'), d: T('Thinking longer instead of being bigger.', '想得更久，而不是变得更大。') },
      { level: 3, t: T('Evaluating LLMs', '大模型评测'), d: T('Benchmarks, contamination, human and model judges.', '基准、数据污染、人工与模型裁判。') },
      { level: 3, t: T('GPU cluster scheduling', 'GPU 集群调度'), d: T('Gang scheduling, utilization, fault tolerance.', '成组调度、利用率、容错。') },
    ] as Node[],
  },
  {
    id: 'distributed', color: '#0e6b67', glyph: 'ring', name: T('Distributed Systems', '分布式'),
    scope: T('Storage, caching, replication and consistency. Starting with Garnet.', '存储、缓存、复制与一致性。从 Garnet 开始。'),
    nodes: [
      { level: 1, t: T('Failure, time and partitions', '故障、时钟与网络分区'), d: T('What can go wrong between two machines.', '两台机器之间会出什么错。') },
      { level: 1, t: T('Storage engines: LSM tree vs B+ tree', '存储引擎：LSM 树与 B+ 树'), d: T('Write path, read path, amplification.', '写路径、读路径、放大问题。'), post: 'tech/lsm-vs-btree' },
      { level: 2, t: T('Replication and consensus: Raft', '复制与共识：Raft'), d: T('Leader election, log replication, commit rules.', '选主、日志复制、提交规则。'), post: 'tech/raft' },
      { level: 2, t: T('Consistency models', '一致性模型'), d: T('Linearizable, sequential, causal, eventual.', '线性一致、顺序一致、因果一致、最终一致。') },
      { level: 2, t: T('Sharding and rebalancing', '分片与再平衡'), d: T('Hash vs range, hot keys, moving data online.', '哈希与范围分片、热点、在线迁移。') },
      { level: 2, t: T('Garnet learning roadmap', 'Garnet 学习路线'), d: T('An interactive map of the storage engine and cluster.', '存储引擎与集群的交互式路线图。'), href: '/projects/garnet-roadmap/' },
      { level: 3, t: T('Crash recovery: WAL and checkpoints', '崩溃恢复：WAL 与 Checkpoint'), d: T('Getting back to a correct state after a crash.', '崩溃后如何回到正确状态。') },
      { level: 3, t: T('Distributed caching', '分布式缓存'), d: T('Eviction, consistency with the database, stampedes.', '淘汰、与数据库的一致性、缓存击穿。') },
      { level: 1, t: T('CAP and PACELC, read carefully', '认真读 CAP 与 PACELC'), d: T('What the theorems do and don’t say.', '定理说了什么、没说什么。') },
      { level: 1, t: T('Logical clocks', '逻辑时钟'), d: T('Lamport clocks, vector clocks, hybrid clocks.', 'Lamport 时钟、向量时钟、混合时钟。') },
      { level: 2, t: T('Leases and leader election', '租约与选主'), d: T('Fencing tokens and the danger of paused processes.', 'Fencing token 与进程暂停的风险。') },
      { level: 2, t: T('Quorums and leaderless replication', 'Quorum 与无主复制'), d: T('Dynamo-style reads and writes, read repair.', 'Dynamo 式读写、读修复。') },
      { level: 2, t: T('Consistent hashing', '一致性哈希'), d: T('Virtual nodes, minimal movement on resize.', '虚拟节点、扩缩容时最少迁移。') },
      { level: 2, t: T('Distributed transactions', '分布式事务'), d: T('2PC, sagas, and avoiding them when you can.', '两阶段提交、Saga，以及尽量别用。') },
      { level: 3, t: T('Paxos, compared with Raft', 'Paxos 与 Raft 对照'), d: T('Same problem, different decomposition.', '同一个问题，不同的拆法。') },
      { level: 3, t: T('Gossip and failure detection', 'Gossip 与故障检测'), d: T('SWIM, phi accrual, membership.', 'SWIM、phi accrual、成员管理。') },
      { level: 3, t: T('Tail latency', '尾延迟'), d: T('Why p99 grows with fan-out; hedged requests.', '为什么扇出越大 p99 越差；对冲请求。') },
      { level: 3, t: T('Testing distributed systems', '分布式系统测试'), d: T('Jepsen, fault injection, deterministic simulation.', 'Jepsen、故障注入、确定性模拟。') },
    ] as Node[],
  },
  {
    id: 'classic', color: '#5b6472', glyph: 'stack', name: T('Foundations', '传统技术'),
    scope: T('The backend fundamentals everything else stands on: networks, databases, OS, services.', '一切的地基：网络、数据库、操作系统、服务架构。'),
    nodes: [
      { level: 1, t: T('TCP and HTTP: one request’s journey', 'TCP 与 HTTP：一次请求的旅程'), d: T('DNS, handshakes, TLS, keep-alive, HTTP/2 and /3.', 'DNS、握手、TLS、长连接、HTTP/2 与 /3。'), post: 'tech/request-journey' },
      { level: 1, t: T('Processes, threads and I/O', '进程、线程与 I/O'), d: T('Blocking vs non-blocking, epoll, event loops.', '阻塞与非阻塞、epoll、事件循环。') },
      { level: 2, t: T('Database indexes and transactions', '数据库索引与事务'), d: T('B+ tree indexes, isolation levels, MVCC.', 'B+ 树索引、隔离级别、MVCC。'), post: 'tech/db-index-transactions' },
      { level: 2, t: T('Concurrency and locks', '并发与锁'), d: T('Races, mutexes, lock-free basics, deadlocks.', '竞态、互斥锁、无锁基础、死锁。') },
      { level: 2, t: T('API design and idempotency', 'API 设计与幂等'), d: T('Retries, idempotency keys, pagination, versioning.', '重试、幂等键、分页、版本。') },
      { level: 3, t: T('Message queues', '消息队列'), d: T('Delivery guarantees, ordering, back-pressure.', '投递语义、顺序、背压。') },
      { level: 3, t: T('Observability', '可观测性'), d: T('Logs, metrics, traces, and what to alert on.', '日志、指标、链路追踪，以及该告警什么。') },
      { level: 1, t: T('Data structures that show up in systems', '系统里常见的数据结构'), d: T('Hash maps, skip lists, heaps, tries, bloom filters.', '哈希表、跳表、堆、前缀树、布隆过滤器。') },
      { level: 1, t: T('Memory: stack, heap, garbage collection', '内存：栈、堆与垃圾回收'), d: T('Allocation, GC pauses, memory leaks in managed languages.', '分配、GC 停顿、托管语言里的内存泄漏。') },
      { level: 1, t: T('Linux for backend engineers', '后端工程师的 Linux'), d: T('Files, sockets, signals, the tools to look inside.', '文件、套接字、信号，以及排查工具。') },
      { level: 2, t: T('Redis in practice', 'Redis 实战'), d: T('Data types, persistence, eviction, common patterns.', '数据类型、持久化、淘汰、常用模式。') },
      { level: 2, t: T('Caching patterns', '缓存模式'), d: T('Cache-aside, write-through, invalidation, stampedes.', '旁路缓存、写穿、失效、击穿。') },
      { level: 2, t: T('Microservices and their costs', '微服务及其代价'), d: T('Boundaries, network calls, data ownership.', '边界、网络调用、数据归属。') },
      { level: 2, t: T('Rate limiting and back-pressure', '限流与背压'), d: T('Token bucket, sliding window, shedding load.', '令牌桶、滑动窗口、降级卸载。') },
      { level: 3, t: T('Containers and Kubernetes', '容器与 Kubernetes'), d: T('Namespaces, cgroups, scheduling, rollouts.', 'Namespace、cgroup、调度、发布。') },
      { level: 3, t: T('Performance profiling', '性能剖析'), d: T('Flame graphs, CPU vs I/O bound, benchmarks that lie.', '火焰图、CPU 与 I/O 瓶颈、会骗人的基准。') },
      { level: 3, t: T('Security basics: auth, secrets, OWASP', '安全基础：认证、密钥与 OWASP'), d: T('OAuth, JWT pitfalls, secret handling, top risks.', 'OAuth、JWT 的坑、密钥管理、常见风险。') },
      { level: 3, t: T('System design interviews, the useful parts', '系统设计：真正有用的部分'), d: T('Estimation, bottlenecks, trade-offs said out loud.', '估算、瓶颈、把取舍讲清楚。') },
    ] as Node[],
  },
  {
    id: 'ai-eng', color: '#97500a', glyph: 'brackets', name: T('AI Development', 'AI 开发'),
    scope: T('Building software with AI: the stack, the workflow and the habits that make it reliable.', '用 AI 做软件开发：技术栈、工作流，以及让它可靠的习惯。'),
    nodes: [
      { level: 1, t: T('My AI coding stack', '我的 AI 开发技术栈'), d: T('Which tool for which job, and why.', '什么活用什么工具，为什么。') },
      { level: 1, t: T('Reading unfamiliar code with AI', '用 AI 读陌生代码'), d: T('One question at a time, verified against the source.', '一次一个问题，回到源码核对。'), href: '/topics/ai-eng/' },
      { level: 2, t: T('Plan, build, verify: a workflow', '计划 → 实现 → 验证'), d: T('Keeping an AI change small, checked and reversible.', '让 AI 的改动小、可验证、可回滚。'), post: 'tech/ai-coding-workflow' },
      { level: 2, t: T('Context files and memory', '上下文文件与记忆'), d: T('CLAUDE.md, project rules, what to write down.', 'CLAUDE.md、项目规则、该写下来什么。'), post: 'tech/context-files' },
      { level: 2, t: T('Tests as the feedback loop', '用测试做反馈闭环'), d: T('Why an agent without a check is just guessing.', '没有校验的 Agent 只是在猜。') },
      { level: 3, t: T('Prompting techniques that hold up', '经得住的提示词技巧'), d: T('Examples, constraints, asking for a plan first.', '给例子、给约束、先要计划。') },
      { level: 3, t: T('Cost, speed and model choice', '成本、速度与模型选择'), d: T('When a smaller model is the better tool.', '什么时候小模型反而更合适。') },
      { level: 1, t: T('Choosing tasks to hand to AI', '什么活适合交给 AI'), d: T('Clear goal, cheap check, low blast radius.', '目标清楚、验证便宜、影响面小。') },
      { level: 1, t: T('Git habits for AI changes', 'AI 改代码时的 Git 习惯'), d: T('Small commits, branches, diff review.', '小提交、分支、看 diff。') },
      { level: 2, t: T('Debugging with AI', '用 AI 调试'), d: T('Reproduce first, hypotheses, evidence before fixes.', '先复现，再假设，有证据再修。') },
      { level: 2, t: T('Refactoring large codebases with agents', '用 Agent 重构大代码库'), d: T('Mechanical steps, checkpoints, keeping tests green.', '机械化步骤、检查点、保持测试通过。') },
      { level: 2, t: T('Skills, hooks and custom commands', 'Skill、Hook 与自定义命令'), d: T('Packaging repeatable work for the agent.', '把重复的活打包给 Agent。') },
      { level: 2, t: T('Building with the Claude API', '用 Claude API 做应用'), d: T('Tool use, streaming, prompt caching, batching.', '工具调用、流式输出、提示缓存、批处理。') },
      { level: 3, t: T('Parallel agents and worktrees', '并行 Agent 与 worktree'), d: T('Splitting work so agents don’t collide.', '拆分任务，让 Agent 互不踩脚。') },
      { level: 3, t: T('Reviewing AI-written code', '审查 AI 写的代码'), d: T('What AI gets wrong most often, and how to spot it.', 'AI 最常错在哪，怎么看出来。') },
      { level: 3, t: T('Security when agents run commands', 'Agent 执行命令时的安全'), d: T('Permissions, sandboxes, secrets, untrusted content.', '权限、沙箱、密钥、不可信内容。') },
    ] as Node[],
  },
] as const;

export type TopicId = (typeof topics)[number]['id'];
export const topicIds = topics.map((t) => t.id) as [TopicId, ...TopicId[]];
export const levelName = {
  1: T('Foundations', '基础'),
  2: T('Core', '核心'),
  3: T('Advanced', '进阶'),
} as const;
