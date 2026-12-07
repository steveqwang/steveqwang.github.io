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

export const about = {
  label: T('About', '关于我'),
  heading: T('Hi, I’m Steve.', '你好，我是王宇。'),
  lede: T('I build AI agent systems by day, review the A-share market after the close, and travel whenever there’s a holiday.',
    '白天做 AI Agent 系统，收盘后写 A 股复盘，一有假期就出门。'),
  // Three sides of me, one per area of the site (colours from data/areas.ts).
  facets: [
    { area: 'tech', k: T('Engineering', '技术'), href: '/tech/',
      t: T('Agent platforms and the backends under them. About to join <strong>Microsoft</strong> M365 Storage Fabric, going from the agent layer down to storage.',
        'Agent 平台和它们底下的后端。即将加入<strong>微软</strong> M365 Storage Fabric，从 Agent 这一层往下走到存储。') },
    { area: 'invest', k: T('Investing', '投资'), href: '/invest/',
      t: T('Mostly A-shares, finding ideas through industry cycles. Core, tactical and watch positions are kept apart, and I write a review after every close.',
        '主要做 A 股，从产业周期里找机会。核心仓、战术仓、观察仓分开管，每天收盘后写复盘。') },
    { area: 'life', k: T('Life', '生活'), href: '/life/',
      t: T('Tokyo twice, Seoul, Istanbul, Cappadocia, five countries in Western Europe. Next: the UK, the US and Switzerland. Also: cooking and football.',
        '去过两次东京、首尔、伊斯坦布尔、卡帕多奇亚、西欧五国；下一站英国、美国、瑞士。平时下厨、踢球。') },
  ],
  facts: [
    { k: T('Based in', '坐标'), v: T('Beijing', '北京') },
    { k: T('Studied', '学校'), v: T('Carnegie Mellon, Ohio State', '卡内基梅隆、俄亥俄州立') },
    { k: T('Before', '之前'), v: T('Cobo, a startup I co-founded, Amazon', 'Cobo、联合创业、亚马逊') },
    { k: T('Notes live in', '笔记在'), v: T('a Notion space called “Compound”', 'Notion 里一个叫「复利」的空间') },
  ],
};

export type Job = { role: Bi; org: string; meta: Bi; summary?: Bi; bullets: Bi[]; tags: string[] };

export const experience = {
  label: T('Experience', '工作经历'),
  heading: T('Where I’ve worked', '经历'),
  jobs: [
    // TODO(Steve): add the start date once you join.
    { role: T('Senior Software Engineer, M365 Storage Fabric', '高级软件工程师 · M365 Storage Fabric'), org: 'Microsoft', meta: T('Beijing · Incoming', '北京 · 即将加入'), bullets: [], tags: [] },
    { role: T('Senior Software Engineer, Enterprise Platforms & AI Infrastructure', '高级软件工程师 · 企业平台与 AI 基础设施'), org: 'Cobo', meta: T('Digital asset custody · Beijing · Dec 2024 – Sep 2026', '数字资产托管 · 北京 · 2024.12 – 2026.09'),
      summary: T('Helped build the internal AI agent platform from scratch and led its MCP-based tool-integration layer.', '从零参与搭建公司内部 AI Agent 平台，主导基于 MCP 的工具集成层。'),
      bullets: [
        T('Helped build an internal AI agent platform from the ground up — personal AI assistants for business queries, task execution and workflow automation. Contributed to model integration and inference serving, agent orchestration, sub-agent scheduling and tool/function calling.', '从零参与搭建公司内部 AI Agent 平台，为员工提供业务查询、任务执行与流程自动化的个人 AI 助理；参与模型接入与推理服务、Agent 编排、子 Agent 调度与工具调用。'),
        T('Led development of an MCP-based tool-integration layer (FastMCP, OpenAPI import, custom tools) with centralized tool management and tiered, role-based authorization.', '主导基于 MCP 的工具集成层开发（FastMCP、OpenAPI 导入、自定义工具），实现集中化工具管理与分级权限控制。'),
        T('Built configurable agent workflows with prompt/context configuration, scheduled tasks and human-in-the-loop approvals; contributed to agent monitoring and evaluation.', '构建可配置的 Agent 工作流：提示词与上下文配置、定时任务、人工审批（human-in-the-loop），并参与 Agent 监控与评估。'),
        T('Owned an internal workforce-analytics agent end to end and rolled it out company-wide in five months; sync redesign cut external API calls by 98%.', '端到端负责内部人效分析 Agent，五个月内全公司上线；重构数据同步，外部 API 调用量降低 98%。'),
        T('Built compliance backends (KYC/KYT) from scratch across microservices, integrating multiple third-party vendor APIs; access-control and security hardening.', '从零构建 KYC/KYT 合规后端，横跨多个微服务并对接多家第三方供应商 API；负责权限控制与安全加固。'),
      ], tags: ['AI Agents', 'MCP', 'Python', 'Tool Calling', 'Backend'] },
    { role: T('Co-founder & Full-Stack Developer', '联合创始人 · 全栈开发'), org: 'SparkTech', meta: T('Startup · Beijing · Nov 2023 – Oct 2024', '创业公司 · 北京 · 2023.11 – 2024.10'),
      summary: T('Co-founded the company and built its social app across iOS, Android and WeChat Mini Program.', '联合创办，全栈交付一款覆盖 iOS、Android 和微信小程序的社交应用。'),
      bullets: [
        T('Owned architecture, full-stack development and launch of a social app across iOS, Android and WeChat Mini Program.', '负责一款社交应用的架构、全栈开发与上线，覆盖 iOS、Android 与微信小程序。'),
        T('Backend with Spring Boot, Node.js and MySQL: REST APIs, data models, SQL tuning, Nginx load balancing.', '后端采用 Spring Boot、Node.js、MySQL：REST API、数据建模、SQL 优化、Nginx 负载均衡。'),
        T('Client features with Vue, Element UI and Android (Java); also worked across product, operations and fundraising.', '使用 Vue、Element UI、Android (Java) 开发客户端，并参与产品迭代、运营与融资。'),
      ], tags: ['Full-Stack', 'Spring Boot', 'Node.js', 'Vue', 'Android'] },
    { role: T('Software Development Engineer (Backend)', '软件开发工程师（后端）'), org: 'Amazon', meta: T('Selling Partner API · Beijing · Feb 2022 – Oct 2023', 'Selling Partner API · 北京 · 2022.02 – 2023.10'),
      summary: T('Order APIs and data pipelines behind a service peaking at 100K+ QPS.', '峰值 10 万+ QPS 服务背后的订单 API 与数据管道。'),
      bullets: [
        T('Contributed to the next-generation Orders API and independently designed order data models used by downstream services.', '参与新一代 Orders API 开发，独立设计下游服务使用的订单数据模型。'),
        T('Built low-latency APIs covering 200+ transaction metrics in a service peaking at 100K+ QPS, on Kubernetes and Docker.', '构建覆盖 200+ 交易指标的低延迟 API，服务峰值 10 万+ QPS，部署于 Kubernetes/Docker。'),
        T('Led a refactor of Java/Kafka/C++ data pipelines: ~90% lower end-to-end latency, 7.5x throughput.', '主导 Java/Kafka/C++ 数据管道重构：端到端延迟降低约 90%，吞吐提升 7.5 倍。'),
        T('Cut core API latency ~70% via SQL tuning and multithreading; batch precomputation cut server CPU ~55%.', '通过 SQL 调优与多线程将核心 API 延迟降低约 70%；批量预计算使服务器 CPU 降低约 55%。'),
      ], tags: ['Java', 'Distributed Systems', 'Kafka', 'Kubernetes'] },
    { role: T('SDE Intern (Backend)', '软件开发实习生（后端）'), org: 'Amazon (eero)', meta: T('San Francisco, CA · Apr – Sep 2021', '美国旧金山 · 2021.04 – 2021.09'),
      summary: T('Device-status data model, Scala backend controls and Kotlin Android controls.', '设备状态数据模型，Scala 后端控制与 Kotlin Android 控件。'),
      bullets: [T('Redesigned a device-status data model with cloud and mobile teams; built backend controls in Scala and Android controls in Kotlin.', '与云端和移动团队重新设计设备状态数据模型；用 Scala 开发后端控制、Kotlin 开发 Android 控件。')],
      tags: ['Scala', 'Kotlin', 'Pandas'] },
  ] as Job[],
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
  heading: T('How I live and think', '工作之外，我在意什么'),
  // Each card may link to the part of the site where it lives.
  cards: [
    { k: 'compound', t: T('Compounding', '复利'), href: '/blog/essays/principles/',
      b: T('My notes live in one Notion workspace I call “Compounding”. One half, Outer, builds capital: work, side ventures, investing. The other half, Inner, builds me: principles, reading, tech, and life.',
           '我所有的笔记都放在一个叫「复利」的 Notion 空间里。一半叫 Outer，积累资本：工作、创业、投资；一半叫 Inner，积累自己：原则、阅读、技术和生活。') },
    { k: 'invest', t: T('Investing', '投资'), href: '/invest/',
      b: T('Mostly China A-shares, read through the industry cycle. I keep core, tactical and watch positions apart, and write a review after the market closes.',
           '主要做 A 股，从产业周期看机会。核心仓、战术仓、观察仓分开管理，收盘后写复盘。') },
    { k: 'read', t: T('Reading', '阅读'), href: '/life/#books',
      b: T('Howard Marks on cycles and risk, William O’Neil on discipline, Taleb and Naval on how to live with uncertainty.',
           '马克斯讲周期和风险，欧奈尔讲纪律，塔勒布和纳瓦尔讲怎么和不确定性相处。') },
    { k: 'travel', t: T('Travel', '旅行'), href: '/life/#travel',
      b: T('Tokyo twice, Seoul, Hong Kong and Macau, Istanbul and Cappadocia, and five countries of Western Europe in one trip. Next year: the UK, the US and Switzerland.',
           '去过两次东京，还有首尔、港澳、伊斯坦布尔和卡帕多奇亚，以及一趟连走五国的西欧。明年计划英国、美国和瑞士。') },
  ],
  // Smaller things, one line each.
  items: [
    { i: '🍳', t: T('Cooking', '下厨'), b: T('Making good food from scratch and sharing it with friends.', '从零做出一顿好吃的，和朋友一起分享。') },
    { i: '⚽', t: T('Football', '踢足球'), b: T('Teamwork, energy, and a bit of competition.', '团队配合、活力，还有一点竞技的乐趣。') },
    { i: '🚗', t: T('Driving', '开车'), b: T('Enjoying the open road.', '享受在路上的自在。') },
  ],
};

export const contact = {
  label: T('Contact', '联系我'),
  // Replaced on 2026-12 (was: 'Let’s talk about your agent roadmap.' / '聊聊你的 Agent 规划吧。').
  heading: T('Say hello.', '打个招呼吧。'),
};

export const personLd = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Yu (Steve) Wang', alternateName: '王宇',
  jobTitle: 'Senior Software Engineer', email: 'mailto:steveqwang@outlook.com',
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
    T('Working through my Garnet learning roadmap: storage engine first, then recovery and replication.', '按自己的 Garnet 学习路线推进：先存储引擎，再崩溃恢复和复制。'),
    T('Rebuilding this site as a place for long-term writing.', '把这个网站重建成长期写作的地方。'),
  ],
};
