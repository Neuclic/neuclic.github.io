---
title: "Open Source"
description: "Open-source engineering contributions, centered on 17 merged PRs in Lee-xeo/Claude-Cage."
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

My primary open-source work is on **[Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)**, where I am a collaborator (write access) with **17 merged PRs**. You can also find my public repositories and activity at [github.com/Neuclic](https://github.com/Neuclic).

For more background on the bugs behind these changes, see [Contributing to Claude-Cage: Session Switching, Desktop Stability, and Proxy Fixes](/writing/claude-cage-contributions/).

## Lee-xeo/Claude-Cage

**Role**: Collaborator (write access) · **Merged PRs**: 17 · **Repository**: [github.com/Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)

Claude-Cage is a cross-platform desktop app that runs official Claude Code and Claude Desktop inside a lightweight local Debian 13 virtual machine, with built-in proxy routing, environment checks, multi-account management, and MCP plugin support.

### Session Monitoring & Automatic Account Switching

- [#1638](https://github.com/Lee-xeo/Claude-Cage/pull/1638) — Keep monitoring the active Claude Code session and switch accounts automatically after `/clear`, instead of polling the old session ID or losing the terminal's switch setting.
- [#1635](https://github.com/Lee-xeo/Claude-Cage/pull/1635) — Ignore `api-request-blob` request snapshots in `.jsonl` session logs when checking for unfinished tool calls so completed calls do not block account switching.
- [#1628](https://github.com/Lee-xeo/Claude-Cage/pull/1628) — Leave unset Claude Code theme preferences untouched and keep existing terminal truecolor forwarding.

### Desktop Shell, Installer & VM Stability

- [#1645](https://github.com/Lee-xeo/Claude-Cage/pull/1645) — Avoid cutting off external networking on brief browser-control timeouts while opening tabs, matching structured error codes instead of UI text.
- [#1641](https://github.com/Lee-xeo/Claude-Cage/pull/1641) — Record VM memory, swap, and PSI pressure when browser checks fail, and wait for a fresh sample showing pressure has cleared before retrying early.
- [#1631](https://github.com/Lee-xeo/Claude-Cage/pull/1631) — Drop outdated Windows WebView2 replies during UI reloads so pending async requests do not hit a null `CoreWebView2` and crash the app.
- [#1298](https://github.com/Lee-xeo/Claude-Cage/pull/1298) — Fix fullscreen TUI mouse wheel scrolling on older Windows 10 builds (pre-20348) by loading a bundled `conpty.dll` and `OpenConsole.exe`.
- [#1627](https://github.com/Lee-xeo/Claude-Cage/pull/1627) — Stop reporting success during Windows silent installs when registration fails.
- [#1319](https://github.com/Lee-xeo/Claude-Cage/pull/1319) — Separate unpack and uninstaller phases clearly once silent install scripts begin.
- [#1630](https://github.com/Lee-xeo/Claude-Cage/pull/1630) — Fix an Android request-code conflict between image selection and install-permission prompts.
- [#1626](https://github.com/Lee-xeo/Claude-Cage/pull/1626) — Skip unloaded `cage-audio` systemd units during cloud identity cleanup.
- [#1299](https://github.com/Lee-xeo/Claude-Cage/pull/1299) — Allow choosing a new environment folder after the previous folder has been deleted.

### Proxy Configuration & Network Diagnostics

- [#1639](https://github.com/Lee-xeo/Claude-Cage/pull/1639) — Add manual outbound network interface selection on macOS, Windows, and Linux, reporting an explicit error instead of falling back to another interface when unavailable.
- [#1629](https://github.com/Lee-xeo/Claude-Cage/pull/1629) — Support importing Clash/Mihomo WireGuard nodes with inline 32-byte Base64 private key validation and WireGuard-only `udp: true` support.
- [#1640](https://github.com/Lee-xeo/Claude-Cage/pull/1640) — Detect macOS proxy config paths and accept VLESS/VMess `uid` fields as `uuid`.
- [#1320](https://github.com/Lee-xeo/Claude-Cage/pull/1320) — Add more default numeric-IP DoH resolvers for host-side proxy hostname lookups.
- [#1625](https://github.com/Lee-xeo/Claude-Cage/pull/1625) — Keep documented proxy dial error codes (`node.<stage>.<reason>`) intact during log redaction instead of masking them as hostnames.
