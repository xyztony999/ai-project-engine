# Quick Start

> Goal: from zero to "the engine is leading your design" in 15 minutes. If the plugin is already installed, jump to step 3.

> The full 8-chapter manual is currently written in Chinese — see the [操作手册](/guide/). This English section covers Quick Start and the Command Reference while translation is in progress.

## 1. Install the plugin

The plugin is distributed through a public GitHub marketplace (used by both **ZCode** and **Cursor**): `github.com/xyztony999/ai-project-engine-marketplace`. It is public — add it directly, no permission request needed.

**ZCode**: Settings → Plugins → Add marketplace → GitHub source, enter the marketplace repo `owner/name` → install `ai-project-engine`.

**Cursor**: add the GitHub repository as a plugin marketplace (same repo) → install `ai-project-engine`.

You are set when the skills list shows `ai-project-engine:design` and `ai-project-engine:validation`, and the slash commands include `/pipeline` `/design` `/profile` `/feature` `/validate` `/stack`.

> To update later: on both clients, **refresh marketplace → update** on the plugin page, then **restart the session** (skills are loaded at session start only).

## 2. Know your three surfaces

| Where | What |
|-------|------|
| AI session (ZCode / Cursor / Claude Code) | Slash commands + skills ([Command Reference](./commands.md)) |
| Desktop client (WinUI 3, engine workbench) | Project overview / cockpit / domain views / documents ([Workbench](/guide/workbench), Chinese) |
| Terminal | `engine-cli` (deterministic operations for profiles, stacks and doc data — see the command reference) |

## 3. Activate a project profile

The engine tells projects apart by **profile**: one business project = one knowledge base plus workspace conventions under `profiles/<project>/`. In your project repo root (inside the AI session):

```
/profile list          # see which profiles this repo has and which one is active
/profile use <project> # activate (idempotent; restart the session when prompted)
```

- No profile for the project yet? → [New Project](/guide/new-project) (Chinese; wizard or the seven-step path)
- Only want stack specs for code generation? `/profile use --stacks <stack>` (stack-only mode, no business profile needed; install the stack first from Stack marketplace or with `engine-cli stack install <name>`)

## 4. Run your first design

```
/design order-management
```

The engine walks you through each step with confirmation points (no silent progress):

1. **D0 requirement clarification**: asks about business concepts, roles and flows, one question at a time
2. **D1 architecture**: business architecture / application architecture / feature list
3. **D2 PRD**: completeness check + DDD domain model (aggregates / domain objects)
4. **D3 API**: chapter-by-chapter API design following the active stack's specs
5. **D4 interaction**: infers page structure, confirms with you and produces PageSpec
6. **Gate 1**: design artifact quality gate (PASS / WARN / FAIL)

Artifacts land in the project's `workspace/` directories (exact paths come from the profile slots) and state is written to `INDEX.md` — you can stop any time and resume next session.

## 5. Keep going

| You want to | Command |
|-------------|---------|
| End-to-end through code | `/pipeline <module>` |
| Backend code only | `/feature` |
| Acceptance checks only | `/validate` |
| Fix one problem or make a small change in a delivered module | `/fix <problem>` (lightweight, does not rerun the full pipeline) |
| Manage stacks (create / adopt / edit) | `/stack list` first (see [Stack Management](/guide/stacks), Chinese) |
| Visualise domain structure | Workbench → Domain views ([Workbench](/guide/workbench), Chinese) |

## 6. Common first snags

- **`/design` says no profile is active** → run `/profile use` first; for a new project follow [New Project](/guide/new-project) (Chinese)
- **Engine changed but nothing took effect** → the plugin is a cached copy: refresh marketplace → update → **restart the session** (see [Maintenance FAQ](/guide/maintenance#faq), Chinese)
- **Want background parallel execution in ZCode** → choose "workflow mode" for `/pipeline` (see [Workflows](/guide/workflows), Chinese)
