# ai-project-engine

[中文](README.md) | English

**An end-to-end engineering pipeline engine for AI coding agents** — packages the full "Requirement → Design → Code → Verify"
methodology into reusable, distributable assets that drive AI coding agents to deliver real projects.

**Website & docs**: <https://engine.tonyxyz.com> (Chinese manual and specs; English landing, quick start and command reference)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![ci](https://github.com/xyztony999/ai-project-engine/actions/workflows/ci.yml/badge.svg)](https://github.com/xyztony999/ai-project-engine/actions/workflows/ci.yml)
[![release](https://img.shields.io/github/v/release/xyztony999/ai-project-engine)](https://github.com/xyztony999/ai-project-engine/releases)
![engine](https://img.shields.io/badge/engine-1.2612.3.1-blue)
![client](https://img.shields.io/badge/client-1.2612.3.2-blue)
![node](https://img.shields.io/badge/node-%E2%89%A518-green)

> The project's primary docs (manual, methodology skills, rules) are written in Chinese; this page is a concise English
> overview. Issues and PRs in English are welcome.

## Screenshots

WinUI 3 native desktop client (dark theme): brand title bar at the top (gradient logo tile, engine Workbench, theme toggle and window buttons on the right), collapsible left pane; settings and about live in the pane footer.

| Pane expanded | Pane collapsed |
| --- | --- |
| ![main window, pane expanded](docs/screenshots/main-expanded.png) | ![main window, pane collapsed](docs/screenshots/main-collapsed.png) |

## What it is

A pluggable engineering engine that runs inside AI coding agents (Claude Code / ZCode / Codex / Cursor / DeepSeek Harness).
The engine is methodology skills and commands (`.claude/`), the engine manual (`engine/`), companion clients, and tech-stack
profiles installed on demand into the local stack library from the independent stacks repository. Business projects are not
stored in this repo — they plug in as a profile, one active at a time.

```
Engine core (pipeline D0-D4 / B1-B7 / F1-F4 + gates + state tracking)   ← .claude/ + engine/
  ⊕ Tech-stack profiles (×N, installed on demand from Stack marketplace) ← ~/.ai-project-engine/stacks/
  ⊕ Business profile (project knowledge base + workspace skeleton)      ← profiles/{name}/
```

Highlights:

- **End-to-end pipeline**: `/pipeline <requirement>` runs from requirement clarification (D0) through design (D1-D4),
  Gate 1, code generation (B/F) to Gate 2 delivery; resumable, with incremental mode detection
- **Lightweight fix `/fix`**: single-issue or small change on a delivered module — only the affected surface, quick verification
- **Three-layer rules**: engine rules (L1) ⊕ stack rules (L2) ⊕ business rules (L3), assembled by the active chain
- **Pluggable profile contract**: `/profile use` activates "business knowledge base + N tech stacks" in one step
- **Stack marketplace & local stack library**: official and community tech stacks live in the independent
  [`ai-project-engine-stacks`](https://github.com/xyztony999/ai-project-engine-stacks) repo; install, update and remove them
  on demand into `%USERPROFILE%/.ai-project-engine/stacks/` from Stack marketplace in the desktop client or with `engine-cli stack`
  (removal checks project references first)
- **Desktop client (native WinUI 3)**: cross-project dashboard, project incubator, stack manager, open-source marking,
  docs tree, domain view, feature-module views, light/dark themes, update checks — installer and portable zip on GitHub Releases
- **Plugin distribution**: `engine-cli pack` builds payload / zcode / claude / codex / market targets; the plugin market is
  published to [`ai-project-engine-marketplace`](https://github.com/xyztony999/ai-project-engine-marketplace) (public, MIT)

## Quick start

```bash
# Prerequisites: Node.js >= 18; any supported AI coding agent (Claude Code / ZCode / Codex / Cursor / DSH)
git clone https://github.com/xyztony999/ai-project-engine.git
cd ai-project-engine

# 1) Self-check: manifest / mounts / slots
node engine/cli/bin/engine-cli.js doctor

# 2) Desktop client: download the Installer or portable zip from GitHub Releases
#    (it bundles the local service and an engine copy — no separate server to start)

# 3) Start a pipeline inside your AI coding agent
/pipeline "order management module"
```

Install the plugin from the marketplace `xyztony999/ai-project-engine-marketplace` in ZCode / Cursor / Codex / DSH, or
download the WinUI desktop client from [Releases](https://github.com/xyztony999/ai-project-engine/releases).
See the [manual](engine/manual/README.md) (Chinese) for the full journey.

## Repository layout

| Part | Location | Notes |
| --- | --- | --- |
| Engine manual | `engine/` | pipeline definition, profile contract, extension guide, workflow adapter, command spec, manual (8 chapters), status index |
| Methodology skills & commands | `.claude/` | `/pipeline` `/design` `/fix` `/feature` `/validate` `/review` `/profile` `/stack`, engine rules, design / validation / fix / review skills, pipeline agent |
| Tech-stack profiles | [`ai-project-engine-stacks`](https://github.com/xyztony999/ai-project-engine-stacks) | single source for official/community tech stacks (`type=techstack`); installed on demand into the local stack library `%USERPROFILE%/.ai-project-engine/stacks/` via Stack marketplace or `engine-cli stack install <name>` — no longer bundled with the engine or plugin |
| CLI | `engine/cli/` | engine-cli: doctor / list / check / use / off / sync / stack / doccenter / pack / release — zero runtime deps, Node >= 18 |
| Local service | `engine/gui/` | local HTTP service used by the desktop client (`server.js` + `lib/**`, localhost only); the old Vue browser workbench was retired on 2026-12-25 |
| Desktop client | `engine/gui-winui/` | native WinUI 3 client (self-contained; no Node.js needed) — portable zip + Inno Setup installer via Releases |
| Workflows | `engine/workflows/` | workflow templates for ZCode dynamic workflows and DSH |
| Design records | `engine/design/` | design/report archive per capability batch |
| Website & docs | `website/` | VitePress site deployed to Cloudflare Pages at <https://engine.tonyxyz.com>; doc bodies sync from `engine/manual/` and the specs |

## Docs

- [Website & docs](https://engine.tonyxyz.com) — online manual, engine specs, tech-stack overview (from the stacks repo snapshot) and downloads
- [Manual](engine/manual/README.md) (Chinese) — 8 chapters: quick start, concepts, command reference, workbench, new project, stacks, workflows, maintenance
- [Engine specs](engine/README.md)
- [Status index](engine/INDEX.md)
- [Release policy](RELEASING.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Code of Conduct](CODE_OF_CONDUCT.md)

## Versioning

Date-based four-part `A.YYMM.C.D` (`YYMM` = release year/month, e.g. 2612 = Dec 2026, 2701 = Jan 2027; `C` = monthly feature release number starting at 1 and resetting across months; `D` = minor fix number starting at 0: feature releases bump `C` and reset `D` to 0, minor fixes bump `D` only; legacy three-part versions equal `D=0`, e.g. `1.2612.3` → `1.2612.3.1`). Two independent lines: engine `v*` (plugins & marketplace, current baseline `1.2612.3.1`) and desktop
client `client-v*` (current baseline `1.2612.3.2`). See [RELEASING.md](RELEASING.md) §二.

## License

[MIT](LICENSE) © 2026 Xinyi Zhang. Third-party assets: [engine/doc-center/NOTICE.md](engine/doc-center/NOTICE.md).
