---
title: "About"
description: "Background, technical focus, open-source contributions, and AI coding workflow of Mengran Hua (花梦燃 / Neuclic)."
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

**Mengran Hua (花梦燃)** · Handle: **Neuclic** · **Software Engineer**

- **Open to**: Vancouver, Toronto, London (no work visa required), the US (TN visa), and Shenzhen, Beijing, Hangzhou.
- **Languages**: English and Chinese (working languages).
- **GitHub**: [github.com/Neuclic](https://github.com/Neuclic)
- **Notes**: [neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)

## Education

- **South China University of Technology (华南理工大学)** — B.S. in Computer Science, 2022–2026.

## What I Work On

- **AI Coding & Agent Systems**: Building reliable software around language models — execution loops, session lifecycle, permission limits, and clean recovery when tool calls or network requests fail.
- **Tool Integration & Streaming UIs**: Connecting models to external tools and APIs while keeping backend execution events separate from frontend rendering state so both sides remain easy to maintain and test.
- **Browser & Desktop Workspaces**: Designing web-based and local developer workspaces with clear state ownership, isolated working directories, and upfront input validation.
- **Practical Engineering Workflows**: Using multiple coding models in day-to-day development and relying on automated tests, reproducible builds, and browser checks to verify results.

## Open Source

- **[Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)** — Collaborator (write access), **17 merged PRs** (`#1645`, `#1641`, `#1640`, `#1639`, `#1638`, `#1635`, `#1631`–`#1625`, `#1320`, `#1319`, `#1299`, `#1298`). Work covers Claude Code session monitoring and automatic account switching, cross-platform desktop and VM stability fixes, and proxy configuration and diagnostics. See the [Open Source page](/open-source/) or the [technical writeup](/writing/claude-cage-contributions/).

## AI Workflow & Usage

I use coding agents every day as regular engineering tools, combining multiple models in one workspace and checking changes through automated tests and clean builds.

### Active Subscriptions

- **Codex 20x** (OpenAI)
- **Claude** (subscription)
- **Gemini** (two subscription accounts, used via Antigravity)
- **Grok Ultra**

### Measured Token Usage

{{< tokscale >}}

This interactive chart combines token usage from my Mac Magpie historical snapshots, my Windows workstation, and my Linux workspace for May 6 – Dec 27, 2026: **129.3B tokens** in total (3.87B uncached), including cache reads, over 199 active days across 11 clients and 79 models. Cache reads dominate because multi-turn agent loops repeatedly reuse the same repository and conversation prefix. Hover any day to see its tokens, uncached share, estimated API cost, and top models.

## Contact

The best way to reach me or browse my public work is through GitHub: [github.com/Neuclic](https://github.com/Neuclic).
