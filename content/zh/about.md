---
title: "关于"
description: "花梦燃（Mengran Hua / Neuclic）的个人履历、工程经历、开源记录与 AI 原生工作流用量。"
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

**花梦燃（Mengran Hua）** · 网名：**Neuclic** · **AI Agent / Agent Harness 工程师**

- **意向工作地**：深圳、北京、杭州、加拿大、英国。
- **工作身份与语言**：加拿大永久居民（Canadian Permanent Resident），具备英文工作能力。
- **GitHub**：[github.com/Neuclic](https://github.com/Neuclic)
- **知识笔记**：[neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)

## 教育背景

- **华南理工大学（South China University of Technology）** — 计算机科学，本科，2022 – 2026。

## 工作经历

### 深圳夸夸菁领科技有限公司

**AI Agent 平台研发工程师** · *全职正式员工 · 2026.06 – 至今*

- **研发大师（DinTal）AI Agent 平台**：搭建软件部署流水线，负责会话与模型接入、工程师工作台与 Workflow、以 Jira 字段为模型的项目管理工具（规划 Teambition、Redmine 与 Jira 平级接入）以及平台后台与数据维护。在现有 Generic Agent 框架上排查与优化协议问题；基于现有 AG-UI SDK 完成 AG-UI 流式协议接入（原生 Responses、协议转换、前端状态层与流式交互）；直接参与外部客户 **韶音**（Shokz）的问题跟进、修复与发版同步。
- **FDE 工作台**（*2026.07.09 – 2026.08.14 早期建设，本人署名提交 502 次*）：参与运行在 DinTalClaw Web 宿主内的数智员工设计工作台早期开发。搭建项目脚手架、CDP 测试底座、设计系统原语与宿主桥骨架；将宿主集成迁移至通用宿主 capabilities 与 iframe `MessageChannel`，并抽取适配宿主 CSP 的 master shell；将任务发布对齐宿主 `OrgTask` 真值模型并加固工作空间隔离；要求数据源连接提案经校验后再交接；补齐任务书编写、资源矩阵工具及元数据语义修订能力。

### 立讯精密

**Agent 开发实习生** · *2026.03 – 2026.06*

面向制造业工厂搭建早期内部 Agent 工具，技术栈涵盖 LangChain、RAG、工具调用与私有化模型部署：

- **HR 假条审批 Agent**：面向约 8 万人规模企业落地，将审批周期从数小时缩短至分钟级。
- **产品与标准情报 Agent**：实现每天抓取 20 个源站的自动化追踪，将人工维护时间减少约 90%。

## 开源贡献

- **[Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)** — Collaborator（write 权限），累计 **17 个已合并 PR**（`#1645`、`#1641`、`#1640`、`#1639`、`#1638`、`#1635`、`#1631`–`#1625`、`#1320`、`#1319`、`#1299`、`#1298`），涵盖 Claude Code 会话监控与自动账号交接、跨平台桥接与稳定性修复以及代理网络配置与诊断。详情见 [开源页面](/zh/open-source/) 与 [贡献复盘文章](/zh/writing/claude-cage-contributions/)。

## AI 原生工作流与用量

高强度、成体系地使用前沿编程智能体是我的日常工程方式；对于 Agent Harness 工程师而言，真实的一线使用经验本身就是履历的一部分。我在同一工作流中组合调度多个编程模型，并通过自动化测试、契约检查与可复现构建完成闭环验证。

### 在用订阅

- **Codex 20x**（OpenAI）
- **Claude**（订阅账号）
- **Gemini**（两个订阅账号，主要经由 Antigravity 使用）
- **Grok Ultra**

### 实测本地 Token 用量

{{< usage-chart >}}

在多轮工具调用的编程智能体循环中，由于代码库上下文与对话前缀会被反复命中缓存，缓存读取（49.3B）在总 Token 中占比最高。将缓存读取、非缓存输入（1.63B）、输出（172M，含约 68M 推理 Token）与缓存写入（89M）并列展示，有助于客观理解真实工作量而不误导口径。

## 联系方式

了解公开工程记录或取得联系，请访问 GitHub：[github.com/Neuclic](https://github.com/Neuclic)。
