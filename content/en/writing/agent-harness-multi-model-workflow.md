---
title: "Building Reliable Workflows Around Coding Agents"
date: 2026-12-27
description: "Practical notes on the tooling around coding models, using multiple agents in one workspace, and verifying changes with automated tests."
tags: ["ai-agents", "software-engineering", "workflow"]
ShowToc: true
---

Spending time both building AI agent tools and using coding agents every day on real repositories makes one lesson obvious quickly: raw model quality matters, but day-to-day reliability comes mostly from the engineering setup around the model.

## Execution Engine vs. Surrounding Setup

Two layers often get mixed together in discussions about AI agents, and separating them makes systems easier to reason about:

- **The execution loop (runtime)** runs the mechanics: sending messages, calling tools and MCP servers, talking to external APIs, enforcing permissions, and handling cancellations, timeouts, and retries.
- **The surrounding setup (often called the harness)** shapes how an agent actually tackles a task: clear instructions, relevant context, well-defined tool interfaces, clean state ownership, and automated tests that check whether a change really works.

When an agent produces bad results on a real codebase, the problem is usually in that second layer rather than raw model capability — vague requirements, outdated context, tangled state, or no automated check to catch mistakes.

## Simple State Boundaries Beat Clever Prompts

A few basic software design habits carry even more weight when an agent is in the loop:

- **Keep backend execution separate from UI state.** When streaming model output and tool events to a web interface, treat the stream as plain structured events rather than letting backend agent logic reach into frontend rendering. The UI reads events and updates its own state, keeping both sides easy to test independently.
- **Avoid duplicate sources of state.** In interactive workspaces, it is tempting to mirror or guess backend state locally for convenience. That almost always drifts out of sync over time. Keeping unsaved local drafts clearly separate from saved records prevents a whole category of subtle bugs.
- **Validate inputs early and return clear error codes.** Checking configuration inputs upfront and classifying failures with explicit error codes — rather than matching human-readable error strings — makes bugs much easier for both engineers and agents to diagnose.

## Using Multiple Coding Models in One Workspace

In daily development, I do not rely on a single model or one CLI for everything. From the same workspace, I regularly combine **Codex**, **Claude Code**, and **Antigravity (Gemini)** depending on the task, with Grok on the side for quick lookups and cross-checks.

Three simple habits keep a multi-model setup orderly instead of chaotic:

1. **Keep shared context in files inside the repository.** Goals, design notes, and task checklists belong in plain files or clean git commits, not buried in one chat session. Any tool picking up the next step reads the same facts.
2. **Isolate parallel work with git worktrees and review real diffs.** Separate working directories prevent conflicting edits when running tasks side by side. When asking another model to review a change, give it the actual `git diff` and test output rather than the first agent's summary of its own work.
3. **Skip elaborate role-playing agent chains when one focused agent will do.** Splitting a single step-by-step coding task across multiple "persona" agents usually loses context at every handoff. One capable model with clear scope and fast tests often works better. Save parallel agents for tasks that genuinely split into independent pieces or need separate permissions.

## Let Automated Tests Do the Verification

As coding models get better at writing code quickly, the real bottleneck becomes defining what "done" looks like and checking it automatically. The workflow that holds up best in practice has three straightforward steps:

1. **Define scope upfront**: write down what needs to change and what must stay untouched before editing files.
2. **Check real outputs automatically**: run unit tests, builds, linters, and browser checks directly against the modified project.
3. **Feed concrete failures straight back**: pass actual stack traces, failed diffs, broken links, or screenshots back into the task until every check passes.

Investing early in fast, predictable tests pays off quickly. Good automated checks turn a coding agent from a plausible-sounding text generator into a practical tool whose changes you can review and merge with confidence.
