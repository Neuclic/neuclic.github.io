---
title: "项目"
description: "主要技术方向、Lee-xeo/Claude-Cage 开源贡献与个人知识库工具。"
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

这里汇总我长期关注的技术方向，以及公开参与或维护的项目。

## 技术方向

我的日常工程实践主要围绕「如何让 AI 编程与 Agent 工具在实际软件开发中稳定可用」展开：

- **可靠的 Agent 系统**：围绕语言模型设计可预期的执行循环、会话生命周期管理、权限边界与清晰的错误恢复逻辑。
- **模型与工具连接及流式界面**：打通模型与外部 API、本地工具的调用链路，通过结构化事件把后端执行过程流式同步给前端界面，避免执行逻辑与界面状态混杂。
- **浏览器与桌面端工作空间**：构建网页端与本地桌面开发环境，做好工作区隔离、单一状态来源管理以及配置与连接的前置校验。
- **自动化测试与工程工作流**：在多模型辅助编程流程中结合快速单元测试、可复现构建与浏览器自动化检查，让每次改动都能得到实际验证。

---

## Lee-xeo/Claude-Cage

**开源项目 Collaborator（write 权限）** · *17 个已合并 PR* · [github.com/Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)

Claude-Cage 是一个跨平台桌面应用，在本地轻量 Debian 13 隔离虚拟机中运行官方 Claude Code 与 Claude Desktop，集成代理网络路由、环境隔离检查、多账号管理与 MCP 插件支持，覆盖 macOS、Windows 与 Linux。

我提交的改动主要集中在跨平台使用时的稳定性细节：

- **会话监控与自动切号**：修复执行 `/clear` 后会话监控停留在旧 ID 的问题，排除日志中请求快照对未完成工具判断的干扰，并保留终端原有的主题与色彩设置。
- **跨平台桌面端与虚拟机稳定性**：防止 Windows 端重载界面时 WebView2 异步回调引发崩溃，修复旧版 Windows 10 全屏终端滚轮失效，避免打开标签页短暂超时就误断外网，并在提前重试前确认虚拟机内存压力已恢复。
- **代理网络配置与故障诊断**：增加跨平台出口网卡手动绑定，支持导入 Clash WireGuard 节点与自动发现 macOS 代理配置，扩充引导阶段的数字 IP DoH 解析列表，并在日志脱敏时保留代理拨号错误码。

完整 PR 列表见 [开源页面 →](/zh/open-source/) · 详细问题复盘见 [参与开源项目 Claude-Cage →](/zh/writing/claude-cage-contributions/)

---

## Personal LLM Wiki

**个人项目** · *在线地址：[neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)*

发布在 GitHub Pages 上、借助大模型持续整理的个人静态知识库，用来记录日常阅读摘要、技术资料与工程笔记，也可通过顶部导航栏的「笔记」直接访问。
