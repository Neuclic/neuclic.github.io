---
title: "About"
description: "Background, experience, open-source record, and AI-native coding workflow of Mengran Hua (花梦燃 / Neuclic)."
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

**Mengran Hua (花梦燃)** · Handle: **Neuclic** · **AI Agent / Agent Harness Engineer**

- **Location & Availability**: Open to Shenzhen, Beijing, Hangzhou, Canada, or the UK.
- **Work Authorization**: Canadian Permanent Resident. English as a working language.
- **GitHub**: [github.com/Neuclic](https://github.com/Neuclic)
- **Notes**: [neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)

## Education

- **South China University of Technology (华南理工大学)** — B.S. in Computer Science, 2022–2026.

## Experience

### AI Agent Platform Engineer

*Full-time · Jun 2026–present*

- **Enterprise AI Agent Platform**: Built the software deployment pipeline and worked across session and model integration, engineer workbench and workflows, project-management tooling (planning multi-source integration with several issue trackers as peers), and platform backend and data maintenance. Worked on the existing Generic Agent framework and resolved protocol issues. Integrated the AG-UI streaming protocol on top of the existing AG-UI SDK (native Responses, protocol conversion, frontend state layer, and streaming UI). Followed up issues, fixes, and releases through to delivery.
- **Enterprise Agent Authoring Workbench** *(Jul–Aug 2026, early build)*: Contributed to the early build of a browser-hosted workbench for designing, assembling, and publishing digital employees (数智员工). Set up the project scaffold, a CDP test base, design-system primitives, and the host bridge skeleton; moved host integration to generic host capabilities and iframe `MessageChannel`; extracted a master shell for the host CSP; aligned task publishing with the host's authoritative task model so the workbench does not become a second source of truth and hardened workspace isolation; required data-source connection proposals to be validated before handoff; added task-spec writing, resource-matrix tools, and metadata semantic revisions.

### Agent Development Intern

*Mar–Jun 2026*

Built early internal Agent tools for a large enterprise using LangChain, RAG, tool calling, and private model deployment:

- **HR Leave-Approval Agent**: Built for an ~80,000-employee organization, reducing the approval cycle from hours to minutes.
- **Product & Standards Intelligence Agent**: Automated daily crawling of 20 source sites, reducing manual maintenance time by ~90%.

## Open Source

- **[Lee-xeo/Claude-Cage](https://github.com/Lee-xeo/Claude-Cage)** — Collaborator (write access), **17 merged PRs** (`#1645`, `#1641`, `#1640`, `#1639`, `#1638`, `#1635`, `#1631`–`#1625`, `#1320`, `#1319`, `#1299`, `#1298`). Work spans Claude Code session monitoring and automatic account handoff, cross-platform bridge and stability fixes, and proxy/network configuration and diagnostics. See the [Open Source page](/open-source/) or the [technical writeup](/writing/claude-cage-contributions/).

## AI-Native Workflow & Usage

Using coding agents heavily is part of how I engineer software — and for an Agent Harness engineer, hands-on usage is part of the resume. I work daily across multiple frontier coding agents orchestrated from one environment, verifying changes through automated tests, contract checks, and reproducible builds.

### Active Subscriptions

- **Codex 20x** (OpenAI)
- **Claude** (subscription)
- **Gemini** (two subscription accounts, used via Antigravity)
- **Grok Ultra**

### Measured Token Usage

![Token usage, May 6 – Dec 27, 2026: 62.34B tokens across my Mac and workstation, combined from tokscale exports and rendered with open-source tokscale](/token-usage.png)

This chart is the official 3D contribution graph from open-source tokscale, combining tokscale exports from my Mac and my Windows workstation for May 6 – Dec 27, 2026: **62.34B tokens** across the two machines (Mac 36.63B, workstation 25.72B), including cache reads, over 177 active days. Cache reads dominate because multi-turn agent loops repeatedly reuse the same repository and conversation prefix. Cloud-only sessions are excluded.


## Contact

The best way to reach me or review my public engineering work is through GitHub: [github.com/Neuclic](https://github.com/Neuclic).
