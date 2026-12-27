---
title: "Agent Harnesses and a Multi-Model Coding Workflow"
date: 2026-12-27
description: "Pragmatic notes on separating agent runtime from harness, orchestrating multiple coding agents from one workspace, and closing the loop with tests."
tags: ["agent-harness", "ai-engineering", "workflow"]
ShowToc: true
---

Most of my work over the past year has involved both building AI Agent systems (platform backends, streaming protocols, web workbenches) and relying heavily on coding agents to ship real repositories. Working on both sides makes one thing clear quickly: model capability matters, but reliability in day-to-day engineering is mostly determined by the harness around the model.

## Runtime vs. Harness

It helps to separate two layers that are often blurred together:

- **Agent Runtime** is the execution engine. It turns tool calls into actions and manages the loop: tool invocation, MCP clients, external API calls, lifecycle management, state transitions, permission boundaries, cancellation, timeouts, and error recovery.
- **Agent Harness** wraps the runtime with everything that shapes and checks behavior on a real task: prompts and instructions, context management, tool contracts, state ownership boundaries, and verification infrastructure (unit tests, contract checks, end-to-end runs).

When a workflow fails in production, the root cause is frequently in the harness rather than raw model intelligence — an ambiguous specification, missing state boundaries, stale context, or a feedback loop that does not verify what the agent changed.

## State Boundaries Matter More Than Clever Prompts

Building streaming UIs and browser-hosted workbenches reinforces the same design discipline:

- **Keep execution state separate from UI rendering state.** When integrating streaming protocols like AG-UI, treating the protocol strictly as an event channel — rather than letting the agent mutate DOM or own presentation logic — keeps both sides testable. The frontend consumes structured events and lets its own state layer and UI framework handle rendering.
- **Refuse to create a second source of truth.** In workbench systems (like authoring tasks for a host platform), it is tempting to simulate execution state locally for convenience. Doing so creates drift that tests struggle to contain. Keeping authoring drafts clearly separated from the host's authoritative task record avoids an entire class of synchronization bugs.
- **Validate at boundaries before handoff.** Whether validating a data-source connection proposal before provisioning or using structured error codes instead of string matching in client diagnostics, narrow contracts fail cleanly and give the agent something concrete to react to.

## Working Across Multiple Coding Agents

In my own daily development, I do not treat one model or one coding CLI as the only tool. I run multiple frontier agents — **Codex**, **Claude Code**, and **Antigravity (Gemini)** — orchestrated from a single workspace, alongside Grok for occasional research and quick cross-checks.

A few practical habits make a multi-model workflow hold together without turning into chaos:

1. **Keep the repository and plain text as the shared memory.** Specifications, architectural constraints, and task checklists live in files inside the repo (or clean git commits), not locked inside one chat window's history. Any agent entering a task reads the same ground truth.
2. **Use git worktrees and clean diffs for isolation.** When running tasks in parallel or asking a second model to review a patch, isolating workspaces prevents colliding edits and makes review objective: the reviewer inspects an actual diff and test output, not another agent's self-reported summary.
3. **Stay skeptical of role-play multi-agent architectures.** Splitting a single linear task across several "persona" agents adds communication loss and context-synchronization overhead. In practice, a single capable agent with clear context and tight verification loops often outperforms elaborate agent org charts. Parallelism earns its keep when work genuinely decomposes into independent slices or requires isolated context and permissions.

## Verification Is the Load-Bearing Loop

As coding models improve, the bottleneck shifts away from writing code line by line toward defining what "done" means and checking it reliably. The three-step loop that holds up best in real projects is simple:

1. **Clear input specification and acceptance criteria**: define scope, invariants, and what must *not* change before editing.
2. **Automated execution and verification**: let the agent run unit tests, contract/parity checks, build steps, and end-to-end checks (such as CDP or headless browser verification for UI work) directly against real outputs.
3. **Regression and repair**: feed concrete failures — stack traces, diff mismatches, broken links, layout screenshots — straight back into the loop until checks pass cleanly.

This is also why agent test infrastructure is worth investing in early. A fast, deterministic test suite turns an agent from a text generator that sounds plausible into an engineering tool whose work can actually be audited and merged.
