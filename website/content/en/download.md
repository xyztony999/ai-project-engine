# Download & Install

> Three delivery forms: the desktop client, the plugin marketplace, and the CLI. Requirements: Windows 10/11 x64 for the desktop client; Node.js ≥ 18 for the CLI and the plugin.

## Desktop client (WinUI 3)

Native Windows client, self-contained, no Node.js runtime needed. It ships its own local service and an engine copy and works right out of the box.

<p class="dl-actions">
<a class="dl-btn" href="https://github.com/xyztony999/ai-project-engine/releases/latest" target="_blank" rel="noreferrer">Download latest stable</a>
<a class="dl-btn secondary" href="https://github.com/xyztony999/ai-project-engine/releases" target="_blank" rel="noreferrer">All releases</a>
</p>

- The client line has its own version and tags (`client-vA.YYMM.C.D`, e.g. `client-v1.2612.3.1`); the newest release in GitHub Releases is the current stable client
- Each client release provides an **installer** (Inno Setup, .exe) and a **portable zip**: the installer adds Start Menu/Desktop entries, the zip runs after extracting
- The About page checks both the client line and the engine line, and can download the new installer in-app
- Engine `v*` tags only publish the plugin/marketplace, not client installers; the bundled engine version is shown on the About page
- Every push to `main` only builds and uploads an Actions artifact (kept for 90 days); no Release is created

## AI coding agent plugin (ZCode / Cursor)

The plugin is distributed through one public GitHub marketplace used by both ZCode and Cursor:

- **ZCode**: Settings → Plugins → Add marketplace → GitHub source, enter `xyztony999/ai-project-engine-marketplace` → install `ai-project-engine`
- **Cursor**: add the same GitHub repository as a plugin marketplace → install `ai-project-engine`
- The marketplace is public; later updates: **refresh marketplace → update** in the plugin page, then **restart your session**

When installed, the skills list shows `ai-project-engine:design` / `ai-project-engine:validation`, and the slash commands include `/pipeline` `/design` `/fix` `/profile` `/feature` `/validate` `/review` `/stack`.

> Neither the plugin nor the desktop client bundles tech stacks anymore. When you first need code generation, open Stack marketplace in the desktop client or run `/stack search <keyword>` / `/stack install <name>` to install an official/community stack into your local stack library (`%USERPROFILE%/.ai-project-engine/stacks/`). Official and community stacks live in the independent public repository [`xyztony999/ai-project-engine-stacks`](https://github.com/xyztony999/ai-project-engine-stacks); updating a stack requires no engine or client release.

## Command line (engine-cli)

Zero runtime dependencies; Node.js ≥ 18 is enough. Clone the repo and run it directly, or use the copy bundled with the plugin:

```bash
git clone https://github.com/xyztony999/ai-project-engine.git
cd ai-project-engine
node engine/cli/bin/engine-cli.js --version
node engine/cli/bin/engine-cli.js doctor
```

## Next steps

- First time here → [Quick Start](/en/guide/quick-start)
- All commands → [Command Reference](/en/guide/commands)
- Client UI and usage → [Workbench](/guide/workbench) (Chinese)
- Versioning and release rules → [Releasing](/reference/releasing) (Chinese)
