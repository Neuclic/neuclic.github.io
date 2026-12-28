---
title: "开源"
description: "开源工程贡献记录，聚焦 Lee-xeo/Claude-Cage 的 17 个已合并 PR。"
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

我目前最主要的开源贡献集中在 **[Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)**，担任项目 Collaborator（拥有 write 权限），累计合入 **17 个 PR**。更多公开仓库与动态可查看 GitHub 主页：[github.com/Neuclic](https://github.com/Neuclic)。

关于这些改动背后的问题原因与排查思路，可阅读文章：[参与开源项目 Claude-Cage：会话切号、桌面端稳定性与代理网络修复](/zh/writing/claude-cage-contributions/)。

## Lee-xeo/Claude-Cage

**身份**：Collaborator（write 权限） · **已合并 PR**：17 · **仓库地址**：[github.com/Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)

Claude-Cage 是一个跨平台桌面应用，在轻量级本地 Debian 13 隔离虚拟机中运行官方 Claude Code 与 Claude Desktop，内置代理网络管理、环境隔离检查、多账号切换以及 MCP 插件支持。

### 会话监控与自动切号

- [#1638](https://github.com/Lee-xeo/Claude-Cage/pull/1638) — 修复执行 `/clear` 后会话监控仍停留在旧 ID 的问题，每次检查时读取终端最新 `sharedID` 并沿用原有的切号设置。
- [#1635](https://github.com/Lee-xeo/Claude-Cage/pull/1635) — 切号前扫描未完成工具时忽略会话 `.jsonl` 中的 `api-request-blob` 请求快照，避免已结束的工具调用阻碍自动切号。
- [#1628](https://github.com/Lee-xeo/Claude-Cage/pull/1628) — 用户未单独配置主题时不覆盖 Claude Code 原有主题，并保持终端真彩色正常转发。

### 桌面客户端、安装器与虚拟机稳定性

- [#1645](https://github.com/Lee-xeo/Claude-Cage/pull/1645) — 打开浏览器标签页遇到短暂控制超时时不再立刻切断外网，改为按错误码而非界面提示文字判断。
- [#1641](https://github.com/Lee-xeo/Claude-Cage/pull/1641) — 浏览器检查失败时记录虚拟机内存、交换空间与 PSI 压力数据，确认最新采样中主机与虚拟机压力都已缓解后才提前重检。
- [#1631](https://github.com/Lee-xeo/Claude-Cage/pull/1631) — Windows 端重载界面时丢弃过期的 WebView2 消息回调，避免异步请求访问空 `CoreWebView2` 导致程序退出。
- [#1298](https://github.com/Lee-xeo/Claude-Cage/pull/1298) — 在 build 20348 之前的 Windows 10 上加载自带的 `conpty.dll` 与 `OpenConsole.exe`，修复全屏终端界面鼠标滚轮失灵问题。
- [#1627](https://github.com/Lee-xeo/Claude-Cage/pull/1627) — 修复 Windows 静默安装在注册步骤失败时仍提示安装成功的问题。
- [#1319](https://github.com/Lee-xeo/Claude-Cage/pull/1319) — 静默安装脚本启动后明确区分文件解包与旧版卸载阶段。
- [#1630](https://github.com/Lee-xeo/Claude-Cage/pull/1630) — 修复 Android 端选择图片与申请安装权限的请求码冲突。
- [#1626](https://github.com/Lee-xeo/Claude-Cage/pull/1626) — 清理云端身份时跳过未加载的 `cage-audio` 服务单元。
- [#1299](https://github.com/Lee-xeo/Claude-Cage/pull/1299) — 原有环境目录被删除后，仍允许重新选择新的文件夹。

### 代理网络配置与故障诊断

- [#1639](https://github.com/Lee-xeo/Claude-Cage/pull/1639) — 在 macOS、Windows 与 Linux 上支持手动指定出口网卡；所选网卡不可用时直接报错并保持断网拦截，不再悄悄切回其他网卡。
- [#1629](https://github.com/Lee-xeo/Claude-Cage/pull/1629) — 支持导入 Clash/Mihomo 的 WireGuard 节点，校验内联 32 字节 Base64 私钥，并仅对 WireGuard 保留 `udp: true`。
- [#1640](https://github.com/Lee-xeo/Claude-Cage/pull/1640) — 支持自动查找 macOS 代理配置路径，并将 VLESS/VMess 节点中的 `uid` 兼容识别为 `uuid`。
- [#1320](https://github.com/Lee-xeo/Claude-Cage/pull/1320) — 扩充主机侧解析代理节点域名时的默认数字 IP DoH 列表。
- [#1625](https://github.com/Lee-xeo/Claude-Cage/pull/1625) — 日志脱敏时保留文档规定的代理拨号错误码 `node.<stage>.<reason>`，避免被误替换成 `[host]`。
