---
layout: home
title: AI Project Engine — A pipeline engine for AI coding agents
titleTemplate: false

hero:
  name: AI Project Engine
  text: Engineering method for AI coding agents
  tagline: Turn requirement → design → code → verification into a reusable, pluggable engine. Runs inside ZCode, Cursor, Claude Code, Codex and DeepSeek Harness. Open source under MIT.
  image:
    src: /brand/logo-256.png
    alt: AI Project Engine logo
  actions:
    - theme: brand
      text: Get started
      link: /en/guide/quick-start
    - theme: alt
      text: Download desktop client
      link: /en/download
    - theme: alt
      text: GitHub
      link: https://github.com/xyztony999/ai-project-engine

features:
  - title: End-to-end pipeline
    details: /pipeline runs from requirement clarification (D0) to design, backend and frontend code, and the final gate (Gate 2). Resume any stage; /fix patches a delivered module without rerunning the whole pipeline.
  - title: Three execution modes
    details: Session orchestration, multi-agent, and workflow mode (ZCode dynamic workflows and DSH templates). Outputs, state and gate semantics stay identical across all three.
  - title: 15 official & community tech stacks
    details: Vue, React, NestJS, Go, Spring Boot, Python FastAPI, WinUI 3, .NET, Android and more. Every stack ships its own rules, spec documents and code-generation orchestrator; stacks live in an independent repository and install on demand into your local stack library.
  - title: Native Windows client
    details: A WinUI 3 desktop app with a multi-repo status board, pipeline cockpit, domain views, document tree, stack manager, new-project wizard and in-app update checks with installer download.
  - title: Two gates, three rule layers
    details: Engine rules (L1) ⊕ stack rules (L2) ⊕ business rules (L3). Gate 1 guards design-to-code; Gate 2 verifies build, tests and active-stack rules, assembled from the active chain.
  - title: Pluggable profiles, MIT licensed
    details: Project knowledge plugs in as a profile, one active at a time, mounted via symlink or copy and easy to roll back. Everything in the repo is MIT licensed.
---

<section class="lp-section">
<p class="lp-kicker">Desktop client</p>
<h2 class="lp-title">What you see is what the pipeline produced</h2>
<p class="lp-lead">A native WinUI 3 Windows client with no Node.js runtime required. Project status, pipeline cockpit, domain views, document tree, stack management and the new-project wizard live in one window. Light and dark themes included; the About page checks for client and engine updates and can download the installer in-app.</p>
<div class="lp-shots">
<figure class="lp-shot">
<img src="/screenshots/main-expanded.png" alt="AI Project Engine desktop client main window with the left pane expanded" loading="lazy" />
<figcaption>Main window: left pane expanded</figcaption>
</figure>
<figure class="lp-shot">
<img src="/screenshots/main-collapsed.png" alt="AI Project Engine desktop client main window with the left pane collapsed" loading="lazy" />
<figcaption>Main window: left pane collapsed to an icon rail</figcaption>
</figure>
</div>
</section>

<section class="lp-section">
<p class="lp-kicker">One pipeline</p>
<h2 class="lp-title">From a sentence of requirement to deliverable code</h2>
<p class="lp-lead">Clarify → design → PRD → API → interaction → backend → frontend → two gates. Every stage takes the previous stage's output as its input, writes state back to the index so runs can resume, and each gate returns a PASS / WARN / FAIL verdict with a report.</p>
<div class="lp-flow" role="img" aria-label="Pipeline stages: D0 clarification, D1 architecture, D2 PRD, D3 API design, D4 interaction design, Gate 1 design gate, B1-B7 backend code, F1-F4 frontend code, Gate 2 acceptance gate, delivery">
<div class="lp-node"><b>D0</b><span>Clarify</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D1</b><span>Architecture</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D2</b><span>PRD</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D3</b><span>API design</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D4</b><span>Interaction</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node gate"><b>Gate 1</b><span>Design gate</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>B1–B7</b><span>Backend</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>F1–F4</b><span>Frontend</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node gate"><b>Gate 2</b><span>Acceptance gate</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node done"><b>Ship</b><span>Reports</span></div>
</div>
<p class="lp-flow-legend">Gate 1 aggregates D1–D4 design quality; Gate 2 checks build, tests and active-chain rules. PASS moves on, FAIL must be fixed and retried, WARN records suggestions without blocking.</p>
</section>

<section class="lp-section">
<p class="lp-kicker">Five-minute setup</p>
<h2 class="lp-title">Three steps to your first design</h2>
<p class="lp-lead">All you need is Node.js ≥ 18 and an AI coding agent (ZCode, Cursor, Claude Code, Codex or DSH).</p>
<div class="lp-steps">
<div class="lp-step">
<span class="lp-step-no">1</span>
<h3>Install the plugin</h3>
<p>In ZCode or Cursor, add the public GitHub plugin marketplace and install <code>ai-project-engine</code>. No access request needed.</p>
<pre class="lp-code"><code># Marketplace → Add marketplace → GitHub source
xyztony999/ai-project-engine-marketplace</code></pre>
</div>
<div class="lp-step">
<span class="lp-step-no">2</span>
<h3>Activate a project profile</h3>
<p>In your project repo root run <code>/profile use &lt;project&gt;</code> to mount the project knowledge base and stack specs. No profile yet? See New Project (Chinese) or use the desktop wizard.</p>
<pre class="lp-code"><code>/profile use &lt;project&gt;</code></pre>
</div>
<div class="lp-step">
<span class="lp-step-no">3</span>
<h3>Run design or the full pipeline</h3>
<p><code>/design</code> produces the four design documents plus Gate 1. <code>/pipeline</code> runs end-to-end through Gate 2. Or open the desktop client and watch the status board.</p>
<pre class="lp-code"><code>/design order-management</code></pre>
</div>
</div>
</section>

<section class="lp-section">
<p class="lp-kicker">Pluggable stacks</p>
<h2 class="lp-title">15 official & community stacks across backend, frontend and desktop</h2>
<p class="lp-lead">Each stack is an L2 package: rules, API and component specs, a code-generation orchestrator and a build verification command. Stacks are maintained in the independent stacks repository and installed on demand into your local stack library from Stack marketplace (or <code>/stack install</code>). Use <code>/stack</code> to create, adopt or adjust a stack from a real project, or mount stack specs only without a business knowledge base.</p>
<div class="lp-chips">
<span class="lp-chip">vue3-engine</span>
<span class="lp-chip">react-vite-web</span>
<span class="lp-chip">node-nestjs-mongo</span>
<span class="lp-chip">go-vue3</span>
<span class="lp-chip">springboot-vue-web</span>
<span class="lp-chip">go-core</span>
<span class="lp-chip">node-cli</span>
<span class="lp-chip">node-mcp</span>
<span class="lp-chip">python-fastapi</span>
<span class="lp-chip">electron-vue3</span>
<span class="lp-chip">winui3</span>
<span class="lp-chip">windows-winui3</span>
<span class="lp-chip">android-java</span>
<span class="lp-chip">dotnet-core</span>
<span class="lp-chip">dotnet-desktop</span>
</div>
<p><a href="/en/stacks">See all 15 stacks and how to use them →</a></p>
</section>

<section class="lp-section">
<p class="lp-kicker">Inside the engine</p>
<h2 class="lp-title">One engine, four ways in</h2>
<div class="lp-links">
<a class="lp-link" href="/en/guide/quick-start"><b>Quick Start</b><span>Install the plugin, activate a profile and run your first design in 15 minutes.</span></a>
<a class="lp-link" href="/en/guide/commands"><b>Command Reference</b><span>All slash commands and engine-cli subcommands at a glance.</span></a>
<a class="lp-link" href="/en/stacks"><b>Tech Stacks</b><span>Descriptions, layers, versions and required environment variables for every stack.</span></a>
<a class="lp-link" href="/guide/"><b>Full Manual (中文)</b><span>The complete 8-chapter manual: concepts, workbench, new projects, stacks, workflows and maintenance.</span></a>
</div>
<div class="lp-stats">
<div class="lp-stat"><b>8</b><span>manual chapters</span></div>
<div class="lp-stat"><b>15</b><span>tech stacks</span></div>
<div class="lp-stat"><b>8</b><span>slash commands</span></div>
<div class="lp-stat"><b>3</b><span>execution modes</span></div>
<div class="lp-stat"><b>2</b><span>quality gates</span></div>
<div class="lp-stat"><b>MIT</b><span>license</span></div>
</div>
</section>

<section class="lp-cta">
<div>
<h2>Ready to give your AI coding agent an engineering process?</h2>
<p>Start with the 15-minute quick start, or browse the full manual in Chinese.</p>
</div>
<div class="lp-cta-actions">
<a class="lp-cta-btn" href="/en/guide/quick-start">Get started</a>
<a class="lp-cta-btn ghost" href="https://github.com/xyztony999/ai-project-engine" target="_blank" rel="noreferrer">GitHub repository</a>
</div>
</section>
