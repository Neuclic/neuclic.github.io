---
title: "Projects"
description: "Selected engineering systems: AI Agent platform work, web workbench architecture, internal manufacturing agents, and personal knowledge tooling."
ShowToc: true
ShowReadingTime: false
ShowPostNavLinks: false
---

Below is a summary of production systems and technical projects I have built or contributed to, described at a public architectural level.

## DinTal (研发大师) AI Agent Platform

**Shenzhen Kuakua Jingling Technology** · *AI Agent Platform Engineer · Jun 2026–present*

Full-time engineering across the DinTal AI Agent platform, spanning backend services, protocol integration, developer workflows, and customer releases:

- **Platform & Delivery**: Built the software deployment pipeline, worked on session and model integration, engineer workbench and workflows, and platform backend and data maintenance. Directly followed up issues, fixes, and release synchronization for external customer **Shokz (韶音)**.
- **Generic Agent & Protocol Reliability**: Worked on the existing Generic Agent framework to resolve protocol and streaming issues encountered during platform development.
- **AG-UI Streaming Protocol Integration**: Integrated the AG-UI streaming event protocol on top of the existing AG-UI SDK, covering native Responses, protocol conversion, the frontend state layer, and streaming UI interaction. Kept agent execution state distinct from frontend UI rendering state so the client consumes AG-UI events and delegates rendering cleanly to its state layer and UI framework.
- **Project-Management Tooling**: Modeled project-management workflows on Jira fields, with ongoing design toward a multi-source abstraction allowing Teambition and Redmine to connect as peers alongside Jira.

**Core stack**: Go, Docker, DeepSeek, AG-UI, MCP, model gateway (New API).

---

## FDE Workbench

**DinTalClaw Web Host** · *Early Build Contributor · Jul 9 – Aug 14, 2026 · 502 commits authored*

A browser-hosted workbench running inside the DinTalClaw Web host, used to design, assemble, and publish "digital employees" (数智员工) from a customer's business goals, data, knowledge, and organizational rules.

My contributions during the early build focused on the engineering foundation, host integration boundary, task source of truth, and connection validation:

- **Foundation & Host Bridge**: Set up the monorepo project scaffold, a Chrome DevTools Protocol (CDP) test base, design-system primitives, and the initial host bridge skeleton (types, mock adapter, and event buffering).
- **Web Host Convergence & CSP**: Scoped the product surface to Web, migrated host integration away from bespoke adapters toward generic host capabilities and iframe `MessageChannel`, and extracted a master shell to satisfy the host Content Security Policy (CSP).
- **Task Source of Truth & Isolation**: Aligned task publishing with the host's authoritative `OrgTask` model so the workbench remains an authoring surface rather than a second source of truth, and hardened workspace isolation with contract and parity tests.
- **Data-Source Handoff & Authoring**: Required data-source connection proposals to pass validation before handoff (removing an external Python validator dependency and preserving OpenAPI service base paths), and added contextual task-spec writing, resource-matrix tooling, and metadata relationship / semantic model revision flows.

**Core stack**: TypeScript, Fastify, iframe `MessageChannel`, CDP.

---

## Internal Manufacturing Agents (Luxshare)

**Luxshare (立讯精密)** · *Agent Development Intern · Mar–Jun 2026*

Early internal Agent tooling built for a large-scale manufacturing environment:

- **HR Leave-Approval Agent**: Deployed for an ~80,000-employee organization, reducing leave approval cycles from hours to minutes.
- **Product & Standards Intelligence Agent**: Automated daily crawling and monitoring across 20 source sites, reducing manual maintenance time by ~90%.

**Core stack**: LangChain, RAG, tool calling, private model deployment.

---

## Personal LLM Wiki

**Personal Project** · *Live at [neuclic.github.io/personal-llm-wiki](https://neuclic.github.io/personal-llm-wiki/)*

An LLM-maintained personal knowledge base published statically on GitHub Pages. It serves as my running notebook for technical references, architecture notes, and reading summaries linked from the **Notes** tab on this site.
