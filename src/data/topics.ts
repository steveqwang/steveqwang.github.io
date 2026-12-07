// The four technical topics. Posts point to one of these by `id`.
// `color` is the topic's colour everywhere on the site; `glyph` is its small drawing.
import { T } from './profile';

export const topics = [
  { id: 'llm', color: '#3d3bb8', glyph: 'tokens', name: T('LLMs', '大模型'),
    scope: T('How the models work: architectures, training, inference and evaluation.', '模型本身如何工作：架构、训练、推理与评估。') },
  { id: 'agents', color: '#8b1e3f', glyph: 'loop', name: T('Agent Systems', 'Agent 系统'),
    scope: T('Building on top of models: orchestration, MCP and tool calling, human review, and evaluating agents in production.', '在模型之上构建系统：编排、MCP 与工具调用、人工审批，以及生产环境中的 Agent 评估。') },
  { id: 'distributed', color: '#0e6b67', glyph: 'ring', name: T('Distributed Systems', '分布式系统'),
    scope: T('Storage, caching, consistency and high-traffic backends. Starting with Garnet.', '存储、缓存、一致性与高并发后端。从 Garnet 开始。') },
  { id: 'ai-eng', color: '#97500a', glyph: 'brackets', name: T('AI Engineering', 'AI 工程'),
    scope: T('How I build software with AI, and what it changes about the craft.', '我如何用 AI 做软件开发，以及它怎样改变这门手艺。') },
] as const;

export type TopicId = (typeof topics)[number]['id'];
