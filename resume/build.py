import re,markdown
src=open('/workspace/linkedin/linkedin_profile.md').read()
exp=src.split('## 3. Experience')[1].split('## 4. Education')[0]
exp=src.split('## 3. Experience')[1].split('## 4. Education')[0].replace('Dahuo Technology','SparkTech')
exp=re.sub(r'\n\*Skills:.*\*\n','\n',exp).replace('Dec 2024 – Present','Dec 2024 – Sep 2026')
edu=src.split('## 4. Education')[1].split('---')[0].replace(' *(optional)*','')
md=f"""# Yu (Steve) Wang

**Senior Software Engineer · AI Agents & Platform Infrastructure**  
Beijing, China · steveqwang@outlook.com · linkedin.com/in/yuwang-steve · steveqwang.github.io

## Summary
Software engineer building AI agent systems (orchestration, MCP tool integration, tool/function calling, human-in-the-loop workflows) and the backend platforms they run on. Distributed-systems experience at Amazon (100K+ QPS). M.S. ECE, Carnegie Mellon. Fluent in English and Mandarin.

## Skills
**AI & Agents:** AI agents, MCP / FastMCP, LLM tool/function calling, agent orchestration & sub-agent scheduling, human-in-the-loop, RAG, LangChain, agent evaluation & monitoring, Claude Code  
**Languages & Backend:** Python (asyncio), Java, Go, C++, SQL, Node.js, Spring Boot, REST/OpenAPI, microservices  
**Infra & Data:** Kafka, Kubernetes, Docker, MySQL, PostgreSQL, Redis, Elasticsearch, Hive, Presto

## Experience
{exp}
## Education
{edu}
Languages: English (full professional), Mandarin (native)
"""
h=markdown.markdown(md)
open('resume/resume.html','w').write(f"""<html><head><meta charset=utf-8><style>@page{{size:A4;margin:13mm 15mm}}body{{font:9.8pt/1.4 Helvetica,Arial,sans-serif;color:#111}}h1{{font-size:21pt;margin:0}}h2{{font-size:10.5pt;text-transform:uppercase;letter-spacing:.08em;color:#4f46e5;border-bottom:1px solid #ddd;margin:11px 0 4px}}h3{{font-size:10.5pt;margin:8px 0 1px}}p{{margin:2px 0}}ul{{margin:3px 0;padding-left:16px}}li{{margin:1.5px 0}}</style></head><body>{h}</body></html>""")
