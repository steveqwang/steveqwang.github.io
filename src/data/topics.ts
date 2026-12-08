// The five technical directions. Posts and projects point to one of these by `id`.
// `color` is the direction's colour everywhere on the site; `glyph` is its small drawing.
//
// `branches` is the direction's knowledge tree, shown on /tech/ under 知识体系:
// direction → branch → subject. A subject with `post: 'tech/<file-name>'` lights up
// and links to that post once the post exists; `href` links elsewhere (a project,
// a learning map). A subject with neither is shown as planned. To write one up:
// add the post, then put its id in that subject's `post`.
import { T, type Bi } from './profile';

export type Leaf = { t: Bi; d: Bi; post?: string; href?: string };
export type Branch = { t: Bi; leaves: Leaf[] };
const L = (en: string, zh: string, den: string, dzh: string, extra: { post?: string; href?: string } = {}): Leaf =>
  ({ t: T(en, zh), d: T(den, dzh), ...extra });
const B = (en: string, zh: string, leaves: Leaf[]): Branch => ({ t: T(en, zh), leaves });

export const topics = [
  {
    id: 'distributed', color: '#0e6b67', glyph: 'ring', name: T('Distributed Systems', '分布式'),
    scope: T('Storage, replication, partitioning and consistency. Starting with Garnet.', '存储、复制、分区与一致性。从 Garnet 开始。'),
    branches: [
      B('Foundations', '基础理论', [
        L('Failure models and partitions', '故障模型与网络分区', 'Crash, omission, Byzantine; what a partition really is.', '宕机、丢消息、拜占庭；网络分区到底是什么。'),
        L('Time and logical clocks', '时间与逻辑时钟', 'Clock skew, Lamport and vector clocks, hybrid clocks.', '时钟漂移、Lamport 与向量时钟、混合时钟。'),
        L('CAP and PACELC, read carefully', '认真读 CAP 与 PACELC', 'What the theorems do and don’t say.', '定理说了什么、没说什么。'),
        L('Consistency models', '一致性模型', 'Linearizable, sequential, causal, eventual.', '线性一致、顺序一致、因果一致、最终一致。'),
      ]),
      B('Replication and consensus', '复制与共识', [
        L('Leader, multi-leader, leaderless', '主从、多主与无主复制', 'Three ways to keep copies, and their conflicts.', '三种副本方式及其冲突。'),
        L('Quorums and read repair', 'Quorum 与读修复', 'Dynamo-style reads and writes.', 'Dynamo 式读写。'),
        L('Raft', 'Raft', 'Leader election, log replication, commit rules.', '选主、日志复制、提交规则。', { post: 'tech/raft' }),
        L('Paxos, compared with Raft', 'Paxos 与 Raft 对照', 'Same problem, different decomposition.', '同一个问题，不同的拆法。'),
        L('Leases and fencing', '租约与 Fencing', 'Why a paused leader is dangerous.', '为什么“暂停的 leader”很危险。'),
      ]),
      B('Partitioning', '分区与扩展', [
        L('Sharding: hash vs range', '分片：哈希与范围', 'Choosing a key, hot spots.', '选分片键、热点问题。'),
        L('Consistent hashing', '一致性哈希', 'Virtual nodes, minimal movement on resize.', '虚拟节点、扩缩容时最少迁移。'),
        L('Rebalancing online', '在线再平衡', 'Moving data without downtime.', '不停机迁移数据。'),
      ]),
      B('Storage engines', '存储引擎', [
        L('LSM tree vs B+ tree', 'LSM 树与 B+ 树', 'Write path, read path, amplification.', '写路径、读路径、放大问题。', { post: 'tech/lsm-vs-btree' }),
        L('WAL and crash recovery', 'WAL 与崩溃恢复', 'Getting back to a correct state after a crash.', '崩溃后如何回到正确状态。'),
        L('Checkpoints and snapshots', 'Checkpoint 与快照', 'Bounding recovery time and log size.', '控制恢复时间和日志长度。'),
      ]),
      B('Transactions', '分布式事务', [
        L('2PC and its failure modes', '两阶段提交及其问题', 'Blocking coordinators, in-doubt transactions.', '协调者阻塞、悬而未决的事务。'),
        L('Sagas and compensation', 'Saga 与补偿', 'Long workflows without global locks.', '没有全局锁的长流程。'),
        L('Distributed MVCC', '分布式 MVCC', 'Percolator, timestamps, snapshot isolation.', 'Percolator、时间戳、快照隔离。'),
      ]),
      B('Caching', '缓存系统', [
        L('Distributed caching', '分布式缓存', 'Eviction, consistency with the database, stampedes.', '淘汰、与数据库的一致性、缓存击穿。'),
        L('Garnet learning roadmap', 'Garnet 学习路线', 'An interactive map of the storage engine and cluster.', '存储引擎与集群的交互式路线图。', { href: '/projects/garnet-roadmap/' }),
      ]),
      B('Operating and testing', '运维与测试', [
        L('Gossip and failure detection', 'Gossip 与故障检测', 'SWIM, phi accrual, membership.', 'SWIM、phi accrual、成员管理。'),
        L('Tail latency', '尾延迟', 'Why p99 grows with fan-out; hedged requests.', '为什么扇出越大 p99 越差；对冲请求。'),
        L('Testing distributed systems', '分布式系统测试', 'Jepsen, fault injection, deterministic simulation.', 'Jepsen、故障注入、确定性模拟。'),
      ]),
    ] as Branch[],
  },
  {
    id: 'agents', color: '#8b1e3f', glyph: 'loop', name: T('Agents', 'Agent'),
    scope: T('Systems built on top of models: retrieval, tools, memory, orchestration, evaluation and safety.', '在模型之上搭系统：检索、工具、记忆、编排、评测与安全。'),
    branches: [
      B('Talking to models', '与模型交互', [
        L('Prompts and context basics', '提示词与上下文基础', 'System prompts, few-shot, long-context limits.', '系统提示、少样本、长上下文的边界。'),
        L('Structured output and function calling', '结构化输出与函数调用', 'JSON schemas, validation, recovering from bad output.', 'JSON Schema、校验、坏输出的恢复。'),
      ]),
      B('Retrieval (RAG)', '检索增强（RAG）', [
        L('The RAG pipeline end to end', 'RAG 全链路', 'Ingest, retrieve, rerank, assemble, generate, cite, evaluate.', '入库、召回、重排、组装、生成、引用、评测。', { post: 'tech/rag-pipeline' }),
        L('Embeddings and vector search', '向量与向量检索', 'What an embedding captures, ANN indexes.', 'Embedding 表达了什么、ANN 索引。'),
        L('Chunking and indexing', '文档切分与入库', 'Chunk size, overlap, structure-aware splitting.', '块大小、重叠、按结构切分。'),
        L('Hybrid search and reranking', '混合检索与重排', 'BM25 plus vectors, fusion, cross-encoders.', 'BM25 + 向量、结果融合、交叉编码重排。'),
        L('Query rewriting and multi-hop', '查询改写与多跳检索', 'HyDE, decomposition, retrieving in rounds.', 'HyDE、问题拆解、多轮检索。'),
        L('Graph RAG', 'Graph RAG 与结构化知识', 'When entities and relations beat chunks.', '什么时候实体关系比文本块更好用。'),
      ]),
      B('Tools and protocols', '工具与协议', [
        L('MCP and tool calling', 'MCP 与工具调用', 'Tool schemas, permissions, approvals, safe retries.', '工具描述、权限、审批、安全重试。', { post: 'tech/agentgate-design' }),
        L('Computer use and browser agents', 'Computer Use 与浏览器 Agent', 'Acting through screens; reliability and safety.', '通过屏幕操作；可靠性与安全。'),
      ]),
      B('Agent architecture', 'Agent 架构', [
        L('The agent loop and its harness', '执行循环与 Harness', 'Model, context, tools, loop, feedback.', '模型、上下文、工具、循环、反馈。', { post: 'tech/agent-loop-harness' }),
        L('Workflows vs agents', 'Workflow 与 Agent 的取舍', 'Fixed steps when you can, autonomy when you must.', '能固定步骤就固定，必须自主时才放权。'),
        L('Planning and reflection', '规划与反思', 'Plan-then-act, self-critique, when they help.', '先规划再执行、自我检查，什么时候有用。'),
        L('Multi-agent orchestration', '多 Agent 编排', 'Planner/worker, hand-offs, shared state.', '规划者与执行者、交接、共享状态。'),
      ]),
      B('Memory and context', '记忆与上下文工程', [
        L('Context engineering', '上下文工程', 'What goes into the window, in what order.', '窗口里放什么、按什么顺序。'),
        L('Long-term memory', '长期记忆', 'What to keep, compress or fetch across sessions.', '跨会话该保留、压缩、取回什么。'),
      ]),
      B('Evaluation', '评测', [
        L('Evaluating RAG', 'RAG 评测', 'Recall@k, faithfulness, citation accuracy.', 'Recall@k、忠实度、引用准确率。'),
        L('Evaluating agents', 'Agent 评测', 'Task success, cost, trajectories, regression sets.', '任务完成率、成本、轨迹、回归集。'),
      ]),
      B('Safety and production', '安全与上线', [
        L('Guardrails and prompt injection', '护栏与提示词注入', 'Untrusted input, tool permissions, output filtering.', '不可信输入、工具权限、输出过滤。'),
        L('Knowledge bases in production', '知识库上线', 'Freshness, permissions, deletion, multi-tenancy.', '更新时效、权限、删除、多租户。'),
        L('Cost and latency', '成本与延迟', 'Caching, routing, batching, small models first.', '缓存、路由、批处理、小模型优先。'),
      ]),
    ] as Branch[],
  },
  {
    id: 'llm', color: '#3d3bb8', glyph: 'tokens', name: T('LLMs', 'LLM'),
    scope: T('The models themselves: architecture, training, inference, and the hardware underneath.', '模型本身：结构、训练、推理，以及底下的硬件。'),
    branches: [
      B('Model architecture', '模型结构', [
        L('Tokens and the Transformer', 'Token 与 Transformer', 'Tokenization, attention, what a forward pass computes.', '分词、注意力、一次前向计算在算什么。'),
        L('Attention variants and long context', '注意力变体与长上下文', 'MQA, GQA, RoPE scaling, sparse attention.', 'MQA、GQA、RoPE 扩展、稀疏注意力。'),
        L('Mixture of Experts', '混合专家（MoE）', 'Sparse activation, routing, expert parallelism.', '稀疏激活、路由、专家并行。'),
        L('Sampling', '采样：温度、top-p 与 logits', 'How the next token is actually chosen.', '下一个 token 到底怎么选出来。'),
      ]),
      B('Training', '训练', [
        L('What pretraining does', '预训练在做什么', 'Next-token prediction, data, scale.', 'Next-token 预测、数据、规模。', { post: 'tech/llm-pretraining' }),
        L('Scaling laws', 'Scaling Law', 'Compute, data and parameters.', '算力、数据、参数，谁跟着谁涨。'),
        L('Training data pipelines', '训练数据管线', 'Crawl, dedup, filter, mix.', '抓取、去重、过滤、配比。'),
        L('Post-training: SFT, preferences, RL', '后训练：SFT、偏好优化与 RL', 'Turning a base model into an assistant.', '把基座模型变成助手。'),
        L('Reasoning models', '推理模型与测试时计算', 'Thinking longer instead of being bigger.', '想得更久，而不是变得更大。'),
      ]),
      B('Inference and serving', '推理与服务', [
        L('Prefill, decode and the KV cache', 'prefill、decode 与 KV cache', 'Why the first token is slow and the rest are memory-bound.', '为什么首 token 慢、后续 token 受带宽限制。', { post: 'tech/llm-inference' }),
        L('Serving engines and batching', '推理引擎与连续批处理', 'vLLM, PagedAttention, schedulers.', 'vLLM、PagedAttention、调度器。'),
        L('Quantization', '量化', 'INT8/INT4, weights vs activations.', 'INT8/INT4、权重与激活。'),
        L('Speculative decoding', '投机解码', 'A small model drafts, the big one verifies.', '小模型起草，大模型验证。'),
      ]),
      B('Hardware and infrastructure', '硬件与基础设施', [
        L('GPUs, memory and bandwidth', 'GPU、显存与带宽', 'FLOPs vs bytes, HBM, why batch size matters.', '算力与访存、HBM、为什么 batch 很关键。'),
        L('Parallel training: DP, TP, PP', '并行训练：数据、张量、流水线', 'Training a model too big for one GPU.', '单卡放不下的模型怎么训。'),
        L('Interconnect and storage', '互联、Checkpoint 与存储', 'NVLink, InfiniBand, recovery at cluster scale.', 'NVLink、InfiniBand、集群级故障恢复。'),
        L('GPU cluster scheduling', 'GPU 集群调度', 'Gang scheduling, utilization, fault tolerance.', '成组调度、利用率、容错。'),
      ]),
      B('Evaluation', '评测', [
        L('Evaluating LLMs', '大模型评测', 'Benchmarks, contamination, human and model judges.', '基准、数据污染、人工与模型裁判。'),
      ]),
    ] as Branch[],
  },
  {
    id: 'classic', color: '#5b6472', glyph: 'stack', name: T('Software Engineering', '传统开发'),
    scope: T('The backend fundamentals everything else stands on.', '一切的地基：计算机基础、网络、数据库、服务架构与工程实践。'),
    branches: [
      B('Computer fundamentals', '计算机基础', [
        L('Data structures in real systems', '系统里常见的数据结构', 'Hash maps, skip lists, heaps, tries, bloom filters.', '哈希表、跳表、堆、前缀树、布隆过滤器。'),
        L('Memory and garbage collection', '内存与垃圾回收', 'Stack, heap, GC pauses, leaks.', '栈、堆、GC 停顿、内存泄漏。'),
        L('Processes, threads and I/O', '进程、线程与 I/O', 'Blocking vs non-blocking, epoll, event loops.', '阻塞与非阻塞、epoll、事件循环。'),
        L('Concurrency and locks', '并发与锁', 'Races, mutexes, lock-free basics, deadlocks.', '竞态、互斥锁、无锁基础、死锁。'),
      ]),
      B('Networking', '网络', [
        L('TCP and HTTP: one request’s journey', '一次请求的旅程：TCP 与 HTTP', 'DNS, handshakes, TLS, HTTP/2 and /3.', 'DNS、握手、TLS、HTTP/2 与 /3。', { post: 'tech/request-journey' }),
        L('Load balancing and proxies', '负载均衡与反向代理', 'L4 vs L7, health checks, connection draining.', '四层与七层、健康检查、连接排空。'),
      ]),
      B('Data', '数据存储', [
        L('Database indexes and transactions', '数据库索引与事务', 'B+ tree indexes, isolation levels, MVCC.', 'B+ 树索引、隔离级别、MVCC。', { post: 'tech/db-index-transactions' }),
        L('Redis in practice', 'Redis 实战', 'Data types, persistence, eviction.', '数据类型、持久化、淘汰。'),
        L('Caching patterns', '缓存模式', 'Cache-aside, write-through, invalidation.', '旁路缓存、写穿、失效。'),
        L('Schema design and migrations', '表结构设计与迁移', 'Normalization, online schema changes.', '范式、在线改表。'),
      ]),
      B('Services', '服务架构', [
        L('API design and idempotency', 'API 设计与幂等', 'Retries, idempotency keys, pagination.', '重试、幂等键、分页。'),
        L('Microservices and their costs', '微服务及其代价', 'Boundaries, network calls, data ownership.', '边界、网络调用、数据归属。'),
        L('Message queues', '消息队列', 'Delivery guarantees, ordering, back-pressure.', '投递语义、顺序、背压。'),
        L('Rate limiting', '限流与降级', 'Token bucket, sliding window, load shedding.', '令牌桶、滑动窗口、降级卸载。'),
      ]),
      B('Engineering practice', '工程实践', [
        L('Linux for backend engineers', '后端工程师的 Linux', 'Files, sockets, signals, tools.', '文件、套接字、信号、排查工具。'),
        L('Containers and Kubernetes', '容器与 Kubernetes', 'Namespaces, cgroups, scheduling, rollouts.', 'Namespace、cgroup、调度、发布。'),
        L('Observability', '可观测性', 'Logs, metrics, traces, alerts.', '日志、指标、链路追踪、告警。'),
        L('Performance profiling', '性能剖析', 'Flame graphs, CPU vs I/O bound.', '火焰图、CPU 与 I/O 瓶颈。'),
        L('Security basics', '安全基础', 'Auth, secrets, OWASP top risks.', '认证、密钥、常见安全风险。'),
        L('System design, the useful parts', '系统设计：真正有用的部分', 'Estimation, bottlenecks, trade-offs.', '估算、瓶颈、把取舍讲清楚。'),
      ]),
    ] as Branch[],
  },
  {
    id: 'ai-eng', color: '#97500a', glyph: 'brackets', name: T('AI Development', 'AI 开发'),
    scope: T('Building software with AI: the stack, the workflow and the habits that make it reliable.', '用 AI 做软件开发：技术栈、工作流，以及让它可靠的习惯。'),
    branches: [
      B('Stack', '技术栈', [
        L('My AI coding stack', '我的 AI 开发技术栈', 'Which tool for which job, and why.', '什么活用什么工具，为什么。'),
        L('Building with the Claude API', '用 Claude API 做应用', 'Tool use, streaming, prompt caching.', '工具调用、流式输出、提示缓存。'),
        L('Skills, hooks and commands', 'Skill、Hook 与自定义命令', 'Packaging repeatable work for the agent.', '把重复的活打包给 Agent。'),
      ]),
      B('Workflow', '工作流', [
        L('Plan, build, verify', '计划 → 实现 → 验证', 'Keeping each change small, checked and reversible.', '让每次改动小、可验证、可回滚。', { post: 'tech/ai-coding-workflow' }),
        L('Choosing tasks to hand to AI', '什么活适合交给 AI', 'Clear goal, cheap check, low blast radius.', '目标清楚、验证便宜、影响面小。'),
        L('Git habits for AI changes', 'AI 改代码时的 Git 习惯', 'Small commits, branches, diff review.', '小提交、分支、看 diff。'),
        L('Parallel agents and worktrees', '并行 Agent 与 worktree', 'Splitting work so agents don’t collide.', '拆分任务，让 Agent 互不踩脚。'),
      ]),
      B('Context', '上下文', [
        L('Context files and memory', '上下文文件与记忆', 'CLAUDE.md, project rules, what to write down.', 'CLAUDE.md、项目规则、该写下来什么。', { post: 'tech/context-files' }),
        L('Prompting that holds up', '经得住的提示词技巧', 'Examples, constraints, asking for a plan first.', '给例子、给约束、先要计划。'),
      ]),
      B('Quality', '质量', [
        L('Tests as the feedback loop', '用测试做反馈闭环', 'Why an agent without a check is guessing.', '没有校验的 Agent 只是在猜。'),
        L('Reading unfamiliar code with AI', '用 AI 读陌生代码', 'One question at a time, checked against the source.', '一次一个问题，回到源码核对。', { href: '/topics/ai-eng/' }),
        L('Debugging with AI', '用 AI 调试', 'Reproduce first, evidence before fixes.', '先复现，有证据再修。'),
        L('Reviewing AI-written code', '审查 AI 写的代码', 'What AI gets wrong most often.', 'AI 最常错在哪。'),
        L('Large refactors with agents', '用 Agent 做大规模重构', 'Mechanical steps, checkpoints, green tests.', '机械化步骤、检查点、保持测试通过。'),
      ]),
      B('Cost and safety', '成本与安全', [
        L('Cost, speed and model choice', '成本、速度与模型选择', 'When a smaller model is the better tool.', '什么时候小模型反而更合适。'),
        L('Security when agents run commands', 'Agent 执行命令时的安全', 'Permissions, sandboxes, secrets.', '权限、沙箱、密钥。'),
      ]),
    ] as Branch[],
  },
] as const;

export type TopicId = (typeof topics)[number]['id'];
export const leafCount = (t: (typeof topics)[number]) => t.branches.reduce((s, b) => s + b.leaves.length, 0);
// Subjects written so far: the post exists, or the subject links somewhere (same rule as KnowledgeMap).
export const writtenCount = (t: (typeof topics)[number], postIds: Set<string>) =>
  t.branches.reduce((s, b) => s + b.leaves.filter((l: Leaf) => (l.post && postIds.has(l.post)) || l.href).length, 0);
