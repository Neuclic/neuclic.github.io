---
title: "项目"
description: "主要工程实践：AI Agent 平台建设、Web 宿主工作台架构、企业内部 Agent 工具与个人知识库。"
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

以下是我参与建设或维护的代表性系统与工程项目，均在公开架构层面介绍。

## 企业级 AI Agent 平台

*AI Agent 平台研发工程师 · 2026.06 – 至今*

参与企业级 AI Agent 平台的后端服务、协议集成、研发工作流与发版交付：

- **平台建设与交付**：搭建整套软件部署流水线，负责会话与模型接入、工程师工作台与 Workflow 以及平台后台与数据维护；跟进问题排查、修复与发版同步直至交付。
- **Generic Agent 框架与协议优化**：基于现有 Generic Agent 框架持续迭代，定位并处理开发和运行中的多类协议与流式兼容问题。
- **AG-UI 流式协议接入**：基于现有 AG-UI SDK 完成 AG-UI 流式事件协议搭建与接入，覆盖原生 Responses、协议转换、前端状态层与前端流式交互；清晰区分 Agent 执行状态与前端 UI 渲染状态，由前端消费 AG-UI 事件并交由状态层与 UI 框架渲染。
- **项目管理与多源抽象**：项目管理工具以项目跟踪系统的字段为模型设计，并规划多源抽象以支持多套跟踪系统平级接入。

**主要技术栈**：Go、Docker、DeepSeek、AG-UI、MCP、模型网关（New API）。

---

## 企业级数智员工编排工作台

*早期建设核心贡献者 · 2026.07 – 2026.08*

运行在浏览器 Web 宿主内的工作台，用于将业务目标、数据、知识与组织规则编制并发布为「数智员工」。

早期建设期间，我的主要贡献集中在工程底座、宿主集成边界、任务真值对齐与连接校验：

- **底座与宿主桥骨架**：搭建 monorepo 项目脚手架、CDP（Chrome DevTools Protocol）测试底座、设计系统原语与初始宿主桥骨架（类型定义、mock adapter 与事件缓冲）。
- **Web 宿主收敛与 CSP 适配**：将产品入口收敛为 Web 形态，把宿主集成迁移至通用宿主 capabilities 与 iframe `MessageChannel`，并抽取 master shell 以适配宿主内容安全策略（CSP）。
- **任务真值边界与工作空间隔离**：将任务发布对齐宿主权威任务模型，避免工作台在本地演变为第二套任务真值源，同时通过契约与 parity 测试加固工作空间隔离。
- **数据源连接校验与编制能力**：要求数据源连接提案必须通过校验后再交接（移除外部 Python 校验器依赖并保留 OpenAPI 服务 base path），补齐上下文式任务书编写、资源矩阵写入工具以及元数据关系报告与语义模型修订能力。

**主要技术栈**：TypeScript、Fastify、iframe `MessageChannel`、CDP。

---

## 企业内部 Agent 工具

*Agent 开发实习生 · 2026.03 – 2026.06*

面向大型企业落地的早期内部 Agent 应用：

- **HR 假条审批 Agent**：面向约 8 万人规模的组织部署，将审批周期从数小时缩短至分钟级。
- **产品与标准情报 Agent**：实现每天自动抓取 20 个源站并追踪更新，将人工维护时间减少约 90%。

**主要技术栈**：LangChain、RAG、工具调用（Tool Calling）、私有化模型部署。

---

## Personal LLM Wiki

**个人项目** · *在线地址：[neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)*

发布在 GitHub Pages 上的 LLM 维护个人知识库，作为长期技术笔记与阅读资料沉淀，直接链接于本站顶部导航栏的「笔记」。
