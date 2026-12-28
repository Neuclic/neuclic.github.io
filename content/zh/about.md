---
title: "关于"
description: "花梦燃（Mengran Hua / Neuclic）的个人背景、技术方向、开源贡献与日常 AI 编程用量。"
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

**花梦燃（Mengran Hua）** · 网名：**Neuclic** · **软件工程师**

- **意向城市**：深圳、北京、杭州、加拿大、英国。
- **身份与语言**：加拿大永久居民（Canadian Permanent Resident），工作语言为中文与英文。
- **GitHub**：[github.com/Neuclic](https://github.com/Neuclic)
- **知识笔记**：[neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)

## 教育背景

- **华南理工大学（South China University of Technology）** — 计算机科学，本科，2022 – 2026。

## 关注方向

- **AI 编程与 Agent 系统**：围绕大语言模型构建稳定可用的软件系统，包括执行循环、会话管理、权限控制，以及工具调用或网络异常时的恢复处理。
- **工具连接与流式界面**：把模型与外部工具、API 连接起来，将后端执行事件与前端界面状态拆开处理，让界面交互顺畅且便于独立测试。
- **浏览器与桌面工作空间**：设计状态归属清晰、工作区隔离明确、输入提前校验的网页端与本地开发环境。
- **务实的工程工作流**：在日常开发中搭配使用多种编程模型，通过自动化测试、可复现构建和浏览器实际检查来确认改动质量。

## 开源贡献

- **[Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)** — Collaborator（write 权限），累计 **17 个已合并 PR**（`#1645`、`#1641`、`#1640`、`#1639`、`#1638`、`#1635`、`#1631`–`#1625`、`#1320`、`#1319`、`#1299`、`#1298`），涵盖 Claude Code 会话监控与自动切号、跨平台桌面端与虚拟机稳定性修复，以及代理网络配置与故障诊断。详情见 [开源页面](/zh/open-source/) 与 [复盘文章](/zh/writing/claude-cage-contributions/)。

## AI 工作流与用量

每天在开发中使用编程智能体已经是我的常规工作习惯。我会在同一工作区按任务搭配不同模型，并用自动化测试和构建检查来确认改动结果。

### 在用订阅

- **Codex 20x**（OpenAI）
- **Claude**（订阅账号）
- **Gemini**（两个订阅账号，主要经由 Antigravity 使用）
- **Grok Ultra**

### 实测本地 Token 用量

{{< tokscale >}}

上图是可交互的 Token 用量贡献图，汇总了我的 Mac Magpie 历史快照、Windows 工作站与 Linux 工作环境的用量，覆盖 2026 年 5 月 6 日至 12 月 27 日：合计 **1,292.8 亿 Token**（其中非缓存 38.7 亿，含缓存读取），共 199 个活跃日，涉及 11 个客户端与 79 个模型。多轮工具调用的编程智能体循环会反复复用代码库上下文与对话前缀，因此缓存读取占比最高。将鼠标悬停在任意一天，可查看当日 Token、非缓存部分、预估 API 费用与主要模型。

## 联系方式

了解公开工程记录或取得联系，请访问 GitHub：[github.com/Neuclic](https://github.com/Neuclic)。
