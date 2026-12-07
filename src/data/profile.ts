// ─────────────────────────────────────────────────────────────
// Everything about you lives here: hero text, experience, skills,
// education, life, contact links. Edit this file to change the
// About / Home / Contact pages. Every bilingual string is T('English', '中文').
// ─────────────────────────────────────────────────────────────

export type Bi = { en: string; zh: string };
export const T = (en: string, zh: string): Bi => ({ en, zh });

export const site = {
  name: 'Yu (Steve) Wang',
  nameZh: '王宇',
  url: 'https://steveqwang.github.io',
  title: 'Yu (Steve) Wang — AI Agent & Platform Engineer',
  description:
    'Senior software engineer building AI agent systems and the backend platforms that make them reliable in production. Agent orchestration, MCP, tool calling, human-in-the-loop. Ex-Amazon, CMU ECE. Based in Beijing.',
  email: 'steveqwang@outlook.com',
  resume: '/Yu_Steve_Wang_Resume.pdf',
  footer: '© 2026 Yu (Steve) Wang · Beijing',
};

// Contact links. To add a platform, add one line here: it shows up on the
// Contact page and in the footer automatically.
export const links = [
  { id: 'email', label: 'Email', handle: 'steveqwang@outlook.com', href: 'mailto:steveqwang@outlook.com' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/yuwang-steve', href: 'https://www.linkedin.com/in/yuwang-steve/' },
  { id: 'github', label: 'GitHub', handle: 'steveqwang', href: 'https://github.com/steveqwang' },
];

export const hero = {
  // Replaced on 2026-12 (was: 'Open to AI Agent / Forward Deployed / AI Engineer roles' /
  // '正在寻找 AI Agent / Forward Deployed / AI 工程师 机会').
  eyebrow: T('Joining Microsoft · M365 Storage Fabric', '即将加入微软 · M365 Storage Fabric 团队'),
  tagline: T('AI agents & the platforms behind them.', 'AI Agent 与其背后的平台。'),
  lead: T(
    'Senior software engineer building AI agent systems — orchestration, MCP tool integration, tool calling, human-in-the-loop — and the reliable backend platforms they run on. Ex-Amazon · CMU ECE · Beijing.',
    '高级软件工程师，专注 AI Agent 系统（编排、MCP 工具集成、工具调用、人工审批）及其可靠的后端平台。前亚马逊 · CMU 电子与计算机工程硕士 · 北京。',
  ),
  emailCta: T('Email me', '发邮件'),
  resumeCta: T('Resume (PDF)', '简历 PDF'),
};

export const stats = [
  { n: '100K+', t: T('peak QPS services at Amazon', '亚马逊服务峰值 QPS') },
  { n: '−98%', t: T('external API calls after sync redesign', '同步重构后外部 API 调用') },
  { n: '7.5×', t: T('pipeline throughput after refactor', '数据管道吞吐提升') },
  { n: '5 mo', t: T('agent from design to company-wide rollout', 'Agent 从设计到全公司上线') },
];

export const about = {
  label: T('About', '关于我'),
  heading: T('I build AI agent systems and make them reliable in production.', '我构建 AI Agent 系统，并让它们在生产环境可靠运行。'),
  // These paragraphs may contain <strong> tags.
  paragraphs: [
    T('Hi, I’m Steve. I’m an optimistic, curious engineer who loves turning ambitious ideas into things people actually use. I learn fast, enjoy hard problems, and bring steady energy to the teams I work with. I’m always looking for the next thing to grow into.', '你好，我是 Steve。我是一个乐观、好奇的工程师，喜欢把有野心的想法变成真正有人用的产品。我学得快，享受解决难题，也总能给团队带来积极稳定的能量，一直在寻找下一个成长的方向。'),
    T('At <strong>Cobo</strong>, a digital asset custody company, I helped build an internal AI agent platform from the ground up and led an MCP-based tool-integration layer with centralized tool management and tiered, role-based access to business systems. I also owned a workforce-analytics agent end to end and built compliance backends from scratch.', '在数字资产托管公司 <strong>Cobo</strong>，我从零参与搭建内部 AI Agent 平台，主导基于 MCP 的工具集成层（集中工具管理、分级权限），端到端负责人效分析 Agent，并从零构建合规后端。'),
    T('Before that I co-founded a startup and shipped its social app full-stack, and worked as a backend engineer at <strong>Amazon</strong> on the Selling Partner API. I hold an M.S. in ECE from <strong>Carnegie Mellon</strong>, am fluent in English and Mandarin, and work well in async, documentation-driven teams.', '此前我联合创办创业公司并全栈交付社交应用，也曾在<strong>亚马逊</strong> Selling Partner API 担任后端工程师。<strong>卡内基梅隆大学</strong>电子与计算机工程硕士，中英文流利，擅长异步、文档驱动的协作。'),
  ],
};

export type Job = { role: Bi; org: string; meta: Bi; bullets: Bi[]; tags: string[] };

export const experience = {
  label: T('Experience', '工作经历'),
  heading: T('Where I’ve worked', '经历'),
  jobs: [
    // TODO(Steve): fill in your title, start date and a line or two once you join.
    { role: T('M365 Storage Fabric', 'M365 Storage Fabric 团队'), org: 'Microsoft', meta: T('Incoming', '即将加入'), bullets: [], tags: [] },
    { role: T('Senior Software Engineer, Enterprise Platforms & AI Infrastructure', '高级软件工程师 · 企业平台与 AI 基础设施'), org: 'Cobo', meta: T('Digital asset custody · Beijing · Dec 2024 – Sep 2026', '数字资产托管 · 北京 · 2024.12 – 2026.09'),
      bullets: [
        T('Helped build an internal AI agent platform from the ground up — personal AI assistants for business queries, task execution and workflow automation. Contributed to model integration and inference serving, agent orchestration, sub-agent scheduling and tool/function calling.', '从零参与搭建公司内部 AI Agent 平台，为员工提供业务查询、任务执行与流程自动化的个人 AI 助理；参与模型接入与推理服务、Agent 编排、子 Agent 调度与工具调用。'),
        T('Led development of an MCP-based tool-integration layer (FastMCP, OpenAPI import, custom tools) with centralized tool management and tiered, role-based authorization.', '主导基于 MCP 的工具集成层开发（FastMCP、OpenAPI 导入、自定义工具），实现集中化工具管理与分级权限控制。'),
        T('Built configurable agent workflows with prompt/context configuration, scheduled tasks and human-in-the-loop approvals; contributed to agent monitoring and evaluation.', '构建可配置的 Agent 工作流：提示词与上下文配置、定时任务、人工审批（human-in-the-loop），并参与 Agent 监控与评估。'),
        T('Owned an internal workforce-analytics agent end to end and rolled it out company-wide in five months; sync redesign cut external API calls by 98%.', '端到端负责内部人效分析 Agent，五个月内全公司上线；重构数据同步，外部 API 调用量降低 98%。'),
        T('Built compliance backends (KYC/KYT) from scratch across microservices, integrating multiple third-party vendor APIs; access-control and security hardening.', '从零构建 KYC/KYT 合规后端，横跨多个微服务并对接多家第三方供应商 API；负责权限控制与安全加固。'),
      ], tags: ['AI Agents', 'MCP', 'Python', 'Tool Calling', 'Backend'] },
    { role: T('Co-founder & Full-Stack Developer', '联合创始人 · 全栈开发'), org: 'SparkTech', meta: T('Startup · Beijing · Nov 2023 – Oct 2024', '创业公司 · 北京 · 2023.11 – 2024.10'),
      bullets: [
        T('Owned architecture, full-stack development and launch of a social app across iOS, Android and WeChat Mini Program.', '负责一款社交应用的架构、全栈开发与上线，覆盖 iOS、Android 与微信小程序。'),
        T('Backend with Spring Boot, Node.js and MySQL: REST APIs, data models, SQL tuning, Nginx load balancing.', '后端采用 Spring Boot、Node.js、MySQL：REST API、数据建模、SQL 优化、Nginx 负载均衡。'),
        T('Client features with Vue, Element UI and Android (Java); also worked across product, operations and fundraising.', '使用 Vue、Element UI、Android (Java) 开发客户端，并参与产品迭代、运营与融资。'),
      ], tags: ['Full-Stack', 'Spring Boot', 'Node.js', 'Vue', 'Android'] },
    { role: T('Software Development Engineer (Backend)', '软件开发工程师（后端）'), org: 'Amazon', meta: T('Selling Partner API · Beijing · Feb 2022 – Oct 2023', 'Selling Partner API · 北京 · 2022.02 – 2023.10'),
      bullets: [
        T('Contributed to the next-generation Orders API and independently designed order data models used by downstream services.', '参与新一代 Orders API 开发，独立设计下游服务使用的订单数据模型。'),
        T('Built low-latency APIs covering 200+ transaction metrics in a service peaking at 100K+ QPS, on Kubernetes and Docker.', '构建覆盖 200+ 交易指标的低延迟 API，服务峰值 10 万+ QPS，部署于 Kubernetes/Docker。'),
        T('Led a refactor of Java/Kafka/C++ data pipelines: ~90% lower end-to-end latency, 7.5x throughput.', '主导 Java/Kafka/C++ 数据管道重构：端到端延迟降低约 90%，吞吐提升 7.5 倍。'),
        T('Cut core API latency ~70% via SQL tuning and multithreading; batch precomputation cut server CPU ~55%.', '通过 SQL 调优与多线程将核心 API 延迟降低约 70%；批量预计算使服务器 CPU 降低约 55%。'),
      ], tags: ['Java', 'Distributed Systems', 'Kafka', 'Kubernetes'] },
    { role: T('SDE Intern (Backend)', '软件开发实习生（后端）'), org: 'Amazon (eero)', meta: T('San Francisco, CA · Apr – Sep 2021', '美国旧金山 · 2021.04 – 2021.09'),
      bullets: [T('Redesigned a device-status data model with cloud and mobile teams; built backend controls in Scala and Android controls in Kotlin.', '与云端和移动团队重新设计设备状态数据模型；用 Scala 开发后端控制、Kotlin 开发 Android 控件。')],
      tags: ['Scala', 'Kotlin', 'Pandas'] },
  ] as Job[],
};

export const work = {
  label: T('Selected work', '核心能力'),
  heading: T('What I bring', '我能带来什么'),
  items: [
    { icon: '◆', title: T('AI Agent Systems', 'AI Agent 系统'), body: T('Agent orchestration and sub-agent scheduling, tool/function calling, prompt & context configuration, human-in-the-loop approvals, monitoring and evaluation — taken from prototype to company-wide production use.', 'Agent 编排与子 Agent 调度、工具调用、提示词与上下文配置、人工审批、监控与评估——从原型到全公司生产使用。'), tags: ['Orchestration', 'HITL', 'Eval'] },
    { icon: '⬡', title: T('MCP Tool Integration', 'MCP 工具集成'), body: T('An MCP-based integration layer that lets agents use business systems safely: OpenAPI import, custom tools, centralized tool management and tiered, role-based access.', '基于 MCP 的集成层，让 Agent 安全调用业务系统：OpenAPI 导入、自定义工具、集中管理与分级权限。'), tags: ['MCP', 'FastMCP', 'RBAC'] },
    { icon: '▲', title: T('Platform & Distributed Backend', '平台与分布式后端'), body: T('High-traffic APIs (100K+ QPS peaks), Kafka data pipelines, compliance microservices and multi-vendor API integration, with a track record of large latency and throughput wins.', '高流量 API（峰值 10 万+ QPS）、Kafka 数据管道、合规微服务与多供应商 API 集成，多次显著降低延迟、提升吞吐。'), tags: ['Java', 'Python', 'Kafka'] },
    { icon: '●', title: T('Full-Stack Product Building', '全栈产品开发'), body: T('Shipped a cross-platform social app as co-founder — iOS, Android and WeChat Mini Program — from technology selection through launch.', '作为联合创始人交付跨平台社交应用（iOS、Android、微信小程序），从技术选型到上线。'), tags: ['Vue', 'Node.js', 'Mobile'] },
  ],
  note: T('Most of my recent work is on internal, proprietary systems, so it’s described here at a capability level. Happy to walk through architecture and trade-offs in conversation.', '近期工作多为公司内部系统，此处仅从能力层面描述，欢迎面谈时详细交流架构与取舍。'),
};

export const skills = {
  label: T('Skills', '技能'),
  heading: T('Toolbox', '技术栈'),
  groups: [
    { g: T('AI & Agents', 'AI 与 Agent'), s: ['AI Agents', 'Model Context Protocol (MCP)', 'LLM Tool / Function Calling', 'Agent Orchestration', 'Human-in-the-Loop', 'RAG', 'LangChain', 'Agent Evaluation', 'Claude Code'] },
    { g: T('Languages', '编程语言'), s: ['Python', 'Java', 'Go', 'C++', 'SQL', 'TypeScript / Node.js'] },
    { g: T('Backend & Infra', '后端与基础设施'), s: ['Microservices', 'REST / OpenAPI', 'Spring Boot', 'asyncio', 'Kafka', 'Kubernetes', 'Docker', 'Redis', 'Elasticsearch'] },
    { g: T('Data & Frontend', '数据与前端'), s: ['MySQL', 'PostgreSQL', 'Hive / Presto', 'Vue.js', 'Android'] },
  ],
};

export const education = {
  label: T('Education', '教育背景'),
  heading: T('Education', '教育'),
  schools: [
    { s: 'Carnegie Mellon University', d: T('M.S., Electrical and Computer Engineering', '电子与计算机工程 硕士'), y: '2020 – 2022', p: 'Pittsburgh, PA' },
    { s: 'The Ohio State University', d: T('B.S., Computer Science', '计算机科学 学士'), y: '2017 – 2020', p: 'Columbus, OH' },
  ],
  languages: T('Languages: English (full professional) · Mandarin (native)', '语言：英语（专业工作水平）· 中文（母语）'),
};

export const life = {
  label: T('Beyond work', '工作之外'),
  heading: T('Life outside the terminal', '代码之外的生活'),
  items: [
    { i: '✈️', t: T('Travel', '旅行'), b: T('Exploring new cities and cultures. It keeps me curious and open-minded.', '探索新的城市和文化，让我保持好奇、心态开放。') },
    { i: '🍳', t: T('Cooking', '下厨'), b: T('Making good food from scratch and sharing it with friends.', '从零做出一顿好吃的，和朋友一起分享。') },
    { i: '🚗', t: T('Driving', '开车'), b: T('Enjoying the open road and a good drive.', '享受在路上、自在驾驶的感觉。') },
    { i: '⚽', t: T('Football', '踢足球'), b: T('Playing soccer for teamwork, energy, and a bit of competition.', '踢球带来团队配合、活力，还有一点竞技的乐趣。') },
  ],
};

export const contact = {
  label: T('Contact', '联系我'),
  // Replaced on 2026-12 (was: 'Let’s talk about your agent roadmap.' / '聊聊你的 Agent 规划吧。').
  heading: T('Say hello.', '打个招呼吧。'),
};

// The old single page's section links, kept as the About page's in-page nav.
export const aboutNav = [
  { id: 'about', t: T('About', '关于') },
  { id: 'experience', t: T('Experience', '经历') },
  { id: 'work', t: T('Work', '能力') },
  { id: 'skills', t: T('Skills', '技能') },
  { id: 'education', t: T('Education', '教育') },
  { id: 'life', t: T('Life', '生活') },
];

export const personLd = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Yu (Steve) Wang', alternateName: '王宇',
  jobTitle: 'Senior Software Engineer, AI Agents & Platform', email: 'mailto:steveqwang@outlook.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Beijing', addressCountry: 'CN' },
  alumniOf: ['Carnegie Mellon University', 'The Ohio State University'],
  sameAs: ['https://www.linkedin.com/in/yuwang-steve/', 'https://github.com/steveqwang'], url: 'https://steveqwang.github.io/',
};

// ── Home page ──────────────────────────────────────────────
export const home = {
  intro: T(
    'I’m <b>Yu (Steve) Wang</b>, a software engineer working on AI agent systems and the backend platforms beneath them. This site is where I write down what I learn.',
    '我是<b>王宇（Steve）</b>，软件工程师，做 AI Agent 系统和支撑它们的后端平台。这里记录我学到的东西。',
  ),
  // "Who am I" rows under the intro sentence.
  facts: [
    { k: T('Joining', '即将加入'), v: ['Microsoft', 'M365 Storage Fabric'] },
    { k: T('Previously', '曾就职'), v: ['Cobo', 'SparkTech', 'Amazon'] },
    { k: T('Studied', '教育'), v: ['Carnegie Mellon', 'Ohio State'] },
  ],
};

// The /now block: what you're focused on at the moment. Update `updated` when you edit it.
export const now = {
  updated: '2026-12',
  label: T('Now', '近况'),
  updatedText: T('Updated December 2026', '更新于 2026 年 12 月'),
  items: [
    T('Joining Microsoft, on the M365 Storage Fabric team.', '即将加入微软 M365 Storage Fabric 团队。'),
    T('Building an interactive learning roadmap for Garnet.', '在做一个 Garnet 学习路线的交互页面。'),
    T('Rebuilding this site as a place for long-term writing.', '把这个网站重建成长期写作的地方。'),
  ],
};
