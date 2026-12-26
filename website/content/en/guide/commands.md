# Command Reference

> All slash commands in the AI session plus the terminal `engine-cli` quick reference. Full details for every command are in the Chinese [操作手册](/guide/commands).

## Slash commands

| Command | In one line |
|---------|-------------|
| `/profile <subcommand>` | Profile lifecycle: list / create / check / use / off / knowledge bootstrap / remount |
| `/design <module or requirement>` | Design only: D0–D4 + Gate 1, no code generation |
| `/pipeline <module or requirement>` | End-to-end: design → code → both gates → delivery |
| `/feature` | Backend code generation only (B1–B7, through the active stack's orchestrator) |
| `/validate` | Gate 2 acceptance only, with a report |
| `/fix <problem>` | Fix one problem or make a small change in a delivered module (lightweight, no full gates) |
| `/review [scope]` | Lightweight code review: rule- and design-grounded findings with severity and verdict (reviews only, never edits) |
| `/stack <subcommand>` | Stack management: list / search / install / update / create / edit / adopt / remove |

### `/profile`

| Subcommand | Kind | What it does |
|------------|------|--------------|
| `list` | deterministic | All profiles and the active chain (`*` active business profile, `+` chain stacks, `#` legacy built-in stacks; local-stack-library entries are unmarked — see `origin`/`location` in `--json`) |
| `create <name> [--stack a,b]` | generative | Create a business profile skeleton (four knowledge directories + workspace templates) |
| `kb <name> --from <material>` | generative | Knowledge bootstrap: turn requirement docs / pain-point lists into the four knowledge categories (repeatable incrementally) |
| `check [<name>]` | deterministic | Contract checks C-01~C-11; activation is blocked while any FAIL exists |
| `use <name>` / `use --stacks a,b` | deterministic | Activate a profile or a stack combination (idempotent; restart the session afterwards) |
| `off` | deterministic | Detach and return to pure engine state |
| `sync` | deterministic | Re-sync mounted files: unchanged content is not rewritten, missing sources are skipped |

Deterministic subcommands are actually `engine-cli` under the hood — trust the tool output and do not hand-edit mount files.

### `/design`

- **Precondition**: an active profile (the engine guides you to `/profile use` otherwise); pure-engine maintenance of the engine repo itself is exempt
- **Three execution modes**: chosen at start — workflow mode, multi-agent mode (main session orchestrates, subagents per stage), or session mode. Only modes available in the current client are offered
- **Artifacts**: D1 three documents (business architecture / application architecture / feature list) → D2 PRD + domain model → D3 API document (per stack spec) → D4 PageSpec; Gate 1 report
- **Automatic**: each stage writes `INDEX.md` on archive; domain architecture changes refresh `doc-center.json`
- D1–D4 methodology lives in the design skill's stage files and is loaded on demand

### `/pipeline`

- **Input**: a module name (incremental / resume) or a one-sentence requirement (cold start)
- **Start mode auto-detection**: module absent from `INDEX.md` → cold start; todo stages present → resume; all done but changed → incremental (only affected stages run)
- Each stage's executor follows the **execution registry** (engine default → profile `execution:` override → adjustable at entry confirmation): in-session / subagent delegation / workflow
- Entry work happens in the main session first: capability probing, execution-mode question, plan confirmation (including how to handle WARN gate verdicts)
- Ends with a delivery report (stage status / gate verdicts / coverage)
- Mode differences and per-client support: see the [Workflows](/guide/workflows) chapter (Chinese)

### `/feature`

- **Precondition**: the active chain includes a backend stack
- Flow: read the `{ws.api}` design doc → stack orchestrator produces a task list (tasks.md) → generate SQL / Entity / Service / Controller / tests task by task
- Resume: the task list tracks each task's status; continue from T{n}, rerun, or skip at any time

### `/validate`

- Gate 2: scan code against rules assembled from the active chain (engine GR ⊕ stack rules ⊕ business rules) + build verification + frontend-backend contract alignment
- Report lands in the reports directory with severities and file locations; `/feature` calls it automatically at the end

### `/stack`

`list` (project-local stacks + local stack library `+` + legacy built-in `#`) / `search [keyword]` (search Stack marketplace, i.e. the stacks repository `index.json`) / `install <name>` (download from the stacks repository into the local stack library `%USERPROFILE%/.ai-project-engine/stacks/`; idempotent, no downgrade, checks `min_engine`) / `update [name]` (update installed official/community stacks; local and legacy skipped) / `create <name>` (analyse the project → `stack scaffold` in the local stack library → fill in session) / `edit <name>` (edit local self-built stacks in session; official/community stacks are read-only locally) / `adopt <name>` (move a project-local stack into the local stack library, original archived under `.archived/`) / `remove <name>` (real delete from the local stack library; confirm first, CLI `--yes`; refused while used by a project; `forget` is a deprecated alias).

Missing stacks reported by `doctor` / `check` / `sync`: run `stack search <keyword>`, then `stack install <name> --json`, then `sync` or re-activate the project. The AI session never installs stacks without user confirmation.

### `/fix`

Use `/fix` when a delivered module has one problem or needs a small change — do not rerun the whole `/pipeline`. It does not re-clarify requirements, regenerate design docs, or run full gates.

- **Scope**: behaviour mismatches, errors, copy or interaction tweaks, and small changes to fields, enums, endpoints, rules, states or events — within a single module
- **Flow**: locate → judge affected surface → one choice to confirm the fix plan (scope can be trimmed; a single-site tweak may skip confirmation) → edit only affected doc sections and code → lightweight verification → write back
- **Lightweight verification has four parts**: build (plus related project check scripts), affected tests, rule scan within the changed files, and contract checks when APIs change; at most 3 fix rounds (stop if the same failure persists after 3). For defects, verify in reverse first: the reproduction case must fail before the fix and pass after
- **The report states what was not done**: full rule scan, full tests and coverage were not run. Use `/validate` for broad changes or full acceptance
- **Engine repo maintenance**: in pure-engine state, fixing the engine itself needs no profile; the report goes to `engine/design/<module-dir>/` and state updates `engine/INDEX.md`
- **When not to use it**: new module/page/business domain → `/design`; unclear requirements → `/design`; across multiple modules → `/pipeline`; module never passed Gate 2 → `/validate` first
- Runs in-session by default (no mode question, no multi-agent); naming workflow mode uses the workflow track (`engine/workflows/fix.dwf.ts` / `dsh-fix.js`, backend and frontend fixes can run in parallel)

### `/review`

For a quick "does this change look right?" without running the whole pipeline or full gates. Reviews only, never edits.

- **Scope**: the given range (default: uncommitted changes in the working tree; module name, file paths or commit range also accepted)
- **Grounding**: engine rules (ER/GR/DR) + active stack rules + business rules + related design documents
- **Four axes**: correctness, rules (slot discipline / plain-language copy / sensitive info / doc sync / stack CRITICAL), contract & design consistency, test coverage
- **Output**: severity-ranked findings (🔴 blocking / 🟡 suggestion / 🔵 note, each with file:line and basis) + one of three verdicts (pass / pass with suggestions / needs changes); writes `review-<date>.md` when `{ws.reports}` exists
- **Boundaries**: does not edit code (use `/fix` to fix); does not replace `/validate`; no style preferences

## engine-cli (terminal)

Entry: `node <engine-root>/engine/cli/bin/engine-cli.js` (same path inside the plugin; referred to as `engine-cli` below).

Common flags: `--root <project-repo>` for multi-repo operations, `--json` for machine-readable output. Exit codes: `0` PASS / `1` WARN / `2` FAIL / `3` usage error. For `stack` subcommands: `0` success (including already-installed / up-to-date / mixed / removed), `2` refused or runtime failure (E-STK-11/12/13/14, `status: refused`), `3` usage/argument/target errors (other E-STK codes, missing `--yes`).

| Command | Purpose |
|---------|---------|
| `list` / `doctor` | Profile inventory / activation reconciliation (D-01~D-14, first stop for troubleshooting) |
| `check [<name>]` | Contract checks (same as `/profile check`) |
| `use <name>` · `use --stacks a,b [--with <business>]` · `off` · `sync` | Activation state management |
| `doccenter [<name>] [--force]` | Regenerate `doc-center.json` from the latest design docs (domain-view data source; hand-edited files are skipped by default) |
| `stack <list\|search\|install\|update\|remove\|scaffold\|adopt>` | Deterministic stack operations on the independent stacks repository + local stack library (see `/stack` above); `remove` requires `--yes`, `--stack-version <v>` only accepts the current index version, `forget` is a deprecated alias |
| `pack [--target payload\|zcode\|claude\|codex\|market\|all]` | Package the plugin (maintainers) |
| `release <engine\|client> [--set <version>] [--apply] [--tag]` | Release helper for the ai-project-engine repo only: check → compute next date version → bump → commit → tag; dry-run by default (see [Releasing](/reference/releasing), Chinese) |

## Error code cheat sheet

| Prefix | Domain | Common ones |
|--------|--------|-------------|
| D-xx | doctor reconciliation | D-01 state mismatch · D-14 invalid manifest |
| C-xx | contract checks | C-09 engine purity (project-specific names in engine text) |
| E-xx | use / activation | E-02 no active profile · E-06 conflict · E-07 missing env var |
| E-STK-x | stack management | 1 name exists in local library (scaffold) · 2/3 invalid name/layers · 4 invalid / read-only · 6 name conflict · 7 not installed · 8 corrupt metadata · 10 not in marketplace · 11/12 download or verification failed · 13 refused (in use) · 14 engine too old · 15 confirmation required (full table in `engine/manual/06-stacks.md`) |
