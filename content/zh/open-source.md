---
title: "开源"
description: "开源工程贡献记录，重点围绕 Lee-xeo/Claude-Cage 的 17 个已合并 PR。"
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

我目前最主要的开源贡献集中在 **[Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)**，担任项目 Collaborator（拥有 write 权限），累计合入 **17 个 PR**。更多公开记录可查看 GitHub 主页：[github.com/Neuclic](https://github.com/Neuclic)。

关于这些改动背后的问题根因与工程取舍，可阅读专题文章：[参与开源项目 Claude-Cage：会话交接、跨平台桥接与代理网络诊断](/zh/writing/claude-cage-contributions/)。

## Lee-xeo/Claude-Cage

**身份**：Collaborator（write 权限） · **已合并 PR**：17 · **仓库地址**：[github.com/Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)

Claude-Cage 是一个跨平台桌面工作台，在轻量级本地 Debian 13 隔离环境中运行官方 Claude Code 与 Claude Desktop，集中提供代理网络管理、环境隔离检查、多账号调度以及 MCP 插件能力。

### 会话监控与自动账号交接

- [#1638](https://github.com/Lee-xeo/Claude-Cage/pull/1638) — 修复执行 `/clear` 后继续监控当前会话并自动交接的问题，改为动态读取终端最新 `sharedID` 并继承原有 `switch_policy`。
- [#1635](https://github.com/Lee-xeo/Claude-Cage/pull/1635) — 账号交接扫描未完成工具时忽略会话 `.jsonl` 中的 `api-request-blob` 请求快照，避免已结束的工具调用阻塞交接。
- [#1628](https://github.com/Lee-xeo/Claude-Cage/pull/1628) — 保留未设置的 Claude Code 主题配置，并沿用现有终端真彩色转发。

### 跨平台桥接、安装与客机稳定性

- [#1645](https://github.com/Lee-xeo/Claude-Cage/pull/1645) — 打开浏览器标签遇到短暂控制超时时不再立刻切断外网，改为依据结构化错误码而非中文文案判断。
- [#1641](https://github.com/Lee-xeo/Claude-Cage/pull/1641) — 浏览器检查失败时记录客机内存、交换空间与 PSI 压力，仅在新鲜采样确认主客机压力均缓解后提前重检。
- [#1631](https://github.com/Lee-xeo/Claude-Cage/pull/1631) — Windows 端重载界面时丢弃失效的 WebView2 桥回复，防止 `async void` 中的空引用异常导致主进程退出。
- [#1298](https://github.com/Lee-xeo/Claude-Cage/pull/1298) — 在 build 20348 之前的 Windows 10 上加载随包 `conpty.dll` 与 `OpenConsole.exe`，修复全屏 TUI 滚轮无法滚动问题。
- [#1627](https://github.com/Lee-xeo/Claude-Cage/pull/1627) — 修复 Windows 静默安装注册失败时仍错误报告成功的问题。
- [#1319](https://github.com/Lee-xeo/Claude-Cage/pull/1319) — 静默安装在脚本开始后明确区分解包与卸载阶段。
- [#1630](https://github.com/Lee-xeo/Claude-Cage/pull/1630) — 修复 Android 图片选择请求码与安装权限请求码冲突。
- [#1626](https://github.com/Lee-xeo/Claude-Cage/pull/1626) — 云端身份清理阶段忽略未加载的 `cage-audio` 单元。
- [#1299](https://github.com/Lee-xeo/Claude-Cage/pull/1299) — 删除环境目录后仍允许重新选择新文件夹。

### 代理网络配置与诊断

- [#1639](https://github.com/Lee-xeo/Claude-Cage/pull/1639) — 在 macOS、Windows 与 Linux 上统一支持手动指定出口网卡，所选网卡不可用时明确报错并保持拦截，不再静默改绑。
- [#1629](https://github.com/Lee-xeo/Claude-Cage/pull/1629) — 支持导入 Clash/Mihomo 的 WireGuard 节点，校验内联 32 字节标准 Base64 私钥并仅对 WireGuard 保留 `udp: true`。
- [#1640](https://github.com/Lee-xeo/Claude-Cage/pull/1640) — 支持发现 macOS 代理配置路径，并将 VLESS/VMess 配置中的 `uid` 兼容映射为 `uuid`。
- [#1320](https://github.com/Lee-xeo/Claude-Cage/pull/1320) — 扩充主机侧节点域名解析的默认数字 IP DoH 列表。
- [#1625](https://github.com/Lee-xeo/Claude-Cage/pull/1625) — 在日志脱敏器中保留文档约定的代理拨号失败诊断码 `node.<stage>.<reason>`，避免被误脱敏为 `[host]`。
