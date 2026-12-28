---
title: "Projects"
description: "Technical focus areas, open-source engineering on Lee-xeo/Claude-Cage, and personal knowledge tooling."
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

An overview of the technical directions I focus on and the public projects I maintain or contribute to.

## Technical Focus

My day-to-day engineering work centers on making AI coding and agent tools dependable in real software workflows:

- **Reliable Agent Systems**: Designing predictable execution loops, session management, permission boundaries, and clear error handling around language models.
- **Connecting Models to Tools & UIs**: Wiring models to external APIs and local tools, and streaming structured backend events to web frontends without mixing execution logic into UI state.
- **Browser & Desktop Workspaces**: Building web-hosted and desktop developer environments with clean workspace isolation, single-source state management, and upfront config validation.
- **Automated Verification Workflows**: Pairing multi-model coding workflows with fast unit tests, reproducible builds, and automated browser checks so changes are verified before merge.

---

## Lee-xeo/Claude-Cage

**Open-Source Collaborator (write access)** · *17 merged PRs* · [github.com/Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)

Claude-Cage is a cross-platform desktop app that runs official Claude Code and Claude Desktop inside an isolated local Debian 13 virtual machine, bundling proxy routing, environment safety checks, multi-account management, and MCP plugin support across macOS, Windows, and Linux.

My contributions focus on keeping daily developer workflows stable across platforms:

- **Session Monitoring & Account Switching**: Keeping automatic account switching working after `/clear`, ignoring request-snapshot lines when checking for unfinished tool calls, and preserving terminal theme settings.
- **Cross-Platform Desktop & VM Stability**: Preventing Windows WebView2 reload crashes, fixing Windows 10 fullscreen terminal wheel scrolling, avoiding unnecessary network shutoffs on brief tab-open timeouts, and checking VM memory pressure before early retries.
- **Proxy Networking & Diagnostics**: Adding explicit outbound network interface selection, supporting Clash WireGuard node imports and macOS config discovery, expanding bootstrap DoH resolvers, and preserving dial error codes in redacted logs.

Full PR index: [Open Source →](/open-source/) · Technical notes: [Contributing to Claude-Cage →](/writing/claude-cage-contributions/)

---

## Personal LLM Wiki

**Personal Project** · *Live at [neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)*

A static personal knowledge base published on GitHub Pages and maintained with LLMs. I use it as a running notebook for technical references, architecture notes, and reading summaries, linked from the **Notes** tab in the navigation bar.
