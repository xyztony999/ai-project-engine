---
layout: home
title: AI Project Engine — AI 工程化流水线引擎
titleTemplate: false

hero:
  name: AI Project Engine
  text: 让 AI 编码代理按工程方法交付项目
  tagline: 把「需求 → 设计 → 代码 → 验证」的完整工程方法打包成可复用、可分发的引擎资产，跑在 ZCode、Cursor、Claude Code、Codex、DSH 等 AI 编码代理里。开源 MIT。
  image:
    src: /brand/logo-256.png
    alt: AI Project Engine 标志
  actions:
    - theme: brand
      text: 快速上手
      link: /guide/quick-start
    - theme: alt
      text: 下载桌面客户端
      link: /download
    - theme: alt
      text: GitHub
      link: https://github.com/xyztony999/ai-project-engine

features:
  - title: 端到端流水线
    details: /pipeline 一条命令从 D0 需求澄清跑到 Gate 2 交付——架构、PRD、API、交互、前后端代码一气呵成。断点续跑；已交付模块的小改动走 /fix，只改受影响面。
  - title: 三种执行方式
    details: 会话编排、多代理、工作流（ZCode 动态工作流与 DSH 模板）。产物落点、状态写回、门控语义在三种方式下完全一致，入口按客户端能力给出可用选项。
  - title: 15 个官方与社区技术栈
    details: Vue、React、NestJS、Go、Spring Boot、Python FastAPI、WinUI 3、.NET、Android……每个栈自带规则、规约文档与代码生成编排代理；统一在独立栈仓维护，按需安装到本地栈库，插拔复用。
  - title: WinUI 3 桌面客户端
    details: 原生 Windows 客户端：多仓状态板、流水线驾驶舱、领域视图、文档树、技术栈管理、新建项目向导，能在关于页检查更新并下载安装包。
  - title: 双层门控 · 三层规则
    details: 引擎纪律（L1）⊕ 技术栈规则（L2）⊕ 业务规则（L3）。Gate 1 把住设计到代码，Gate 2 把住编译、测试与规约，检查项按激活链组装。
  - title: 可插拔 Profile · MIT 开源
    details: 项目知识以 profile 形式接入，一次激活一个；symlink / copy 双模式挂载，幂等可回退。全仓 MIT 许可，欢迎参与贡献。
---

<section class="lp-section">
<p class="lp-kicker">桌面客户端</p>
<h2 class="lp-title">界面上看到的，就是流水线跑出来的</h2>
<p class="lp-lead">WinUI 3 原生 Windows 客户端，免装 Node.js。项目状态、流水线驾驶舱、领域视图、文档树、技术栈管理与新建项目向导都在一个窗口里；支持明暗主题，关于页可检查客户端与引擎版本并直接下载安装包。</p>
<div class="lp-shots">
<figure class="lp-shot">
<img src="/screenshots/main-expanded.png" alt="AI Project Engine 桌面客户端主窗口（左侧窗格展开）" loading="lazy" />
<figcaption>主窗口：左侧窗格展开</figcaption>
</figure>
<figure class="lp-shot">
<img src="/screenshots/main-collapsed.png" alt="AI Project Engine 桌面客户端主窗口（左侧窗格收起）" loading="lazy" />
<figcaption>主窗口：左侧窗格收起为图标栏</figcaption>
</figure>
</div>
</section>

<section class="lp-section">
<p class="lp-kicker">一条流水线</p>
<h2 class="lp-title">从一句需求，到可交付的代码</h2>
<p class="lp-lead">「澄清 → 架构 → PRD → API → 交互 → 后端 → 前端 → 双重验收」——每一步的输入都是上一步的产物。每个阶段写回状态索引，断电可续跑；每个门控给出 PASS / WARN / FAIL 判定与报告。</p>
<div class="lp-flow" role="img" aria-label="流水线阶段：D0 需求澄清、D1 架构设计、D2 PRD、D3 API 设计、D4 交互设计、Gate 1 设计门控、B1-B7 后端代码、F1-F4 前端代码、Gate 2 验收门控、交付">
<div class="lp-node"><b>D0</b><span>需求澄清</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D1</b><span>架构设计</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D2</b><span>PRD</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D3</b><span>API 设计</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>D4</b><span>交互设计</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node gate"><b>Gate 1</b><span>设计门控</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>B1–B7</b><span>后端代码</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node"><b>F1–F4</b><span>前端代码</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node gate"><b>Gate 2</b><span>验收门控</span></div>
<div class="lp-arrow">→</div>
<div class="lp-node done"><b>交付</b><span>报告与产物</span></div>
</div>
<p class="lp-flow-legend">Gate 1 汇总 D1–D4 的设计质量；Gate 2 检查编译、测试与激活链规则。PASS 才进入下一阶段，FAIL 必须修复后重试，WARN 记录建议项但不阻塞。</p>
</section>

<section class="lp-section">
<p class="lp-kicker">五分钟上手</p>
<h2 class="lp-title">三步开始第一次设计</h2>
<p class="lp-lead">前置只有 Node.js ≥ 18 和一个 AI 编码代理（ZCode / Cursor / Claude Code / Codex / DSH 任选）。</p>
<div class="lp-steps">
<div class="lp-step">
<span class="lp-step-no">1</span>
<h3>装插件</h3>
<p>在 ZCode 或 Cursor 里添加 GitHub 插件市场，仓库填 <code>xyztony999/ai-project-engine-marketplace</code>，安装 <code>ai-project-engine</code>。市场是公开仓，不用申请权限。</p>
<pre class="lp-code"><code># 市场 → 添加市场 → GitHub 源
xyztony999/ai-project-engine-marketplace</code></pre>
</div>
<div class="lp-step">
<span class="lp-step-no">2</span>
<h3>激活项目 profile</h3>
<p>在项目仓根运行 <code>/profile use &lt;项目名&gt;</code>，把项目知识库和技术栈规范一键挂进来。还没有 profile？看第 5 章接入，或用桌面客户端的孵化向导。</p>
<pre class="lp-code"><code>/profile use &lt;项目名&gt;</code></pre>
</div>
<div class="lp-step">
<span class="lp-step-no">3</span>
<h3>跑设计或整条流水线</h3>
<p><code>/design</code> 只出设计四件套加 Gate 1；<code>/pipeline</code> 端到端跑到 Gate 2 交付。也可以打开桌面客户端，从项目页看状态板。</p>
<pre class="lp-code"><code>/design 订单管理</code></pre>
</div>
</div>
</section>

<section class="lp-section">
<p class="lp-kicker">可插拔技术栈</p>
<h2 class="lp-title">15 个官方与社区技术栈，覆盖主流前后端与桌面端</h2>
<p class="lp-lead">每个栈是一组 L2 规范包（规则、接口与组件规约、代码生成编排代理、编译验证命令）。栈统一在独立栈仓维护，客户端「技术栈广场」或 <code>/stack install</code> 按需装到本地栈库；用 <code>/stack</code> 可以按项目本体新建、纳管或调整一个栈，也可以只挂栈规范不接业务知识。</p>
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
<p><a href="/stacks">查看全部 15 个技术栈与用法 →</a></p>
</section>

<section class="lp-section">
<p class="lp-kicker">引擎组成</p>
<h2 class="lp-title">一套引擎，四个入口</h2>
<div class="lp-links">
<a class="lp-link" href="/guide/quick-start"><b>操作手册</b><span>8 章按使用旅程编排：上手、概念、命令、工作台、接项目、技术栈、工作流、维护。</span></a>
<a class="lp-link" href="/reference/"><b>引擎规格</b><span>流水线定义、Profile 契约、接入指南、执行方式适配与 /profile 命令规格。</span></a>
<a class="lp-link" href="/stacks"><b>技术栈一览</b><span>官方与社区技术栈的说明、分层、版本与需要的环境变量。</span></a>
<a class="lp-link" href="/download"><b>下载客户端</b><span>WinUI 3 桌面客户端安装包与便携版，查看最新正式版与更新方式。</span></a>
</div>
<div class="lp-stats">
<div class="lp-stat"><b>8</b><span>章操作手册</span></div>
<div class="lp-stat"><b>15</b><span>个技术栈</span></div>
<div class="lp-stat"><b>8</b><span>个斜杠命令</span></div>
<div class="lp-stat"><b>3</b><span>种执行方式</span></div>
<div class="lp-stat"><b>2</b><span>道门控</span></div>
<div class="lp-stat"><b>MIT</b><span>开源许可</span></div>
</div>
</section>

<section class="lp-cta">
<div>
<h2>准备好让 AI 编码代理按工程方法干活了吗？</h2>
<p>从 15 分钟快速上手开始，或者先翻翻完整操作手册。</p>
</div>
<div class="lp-cta-actions">
<a class="lp-cta-btn" href="/guide/quick-start">快速上手</a>
<a class="lp-cta-btn ghost" href="https://github.com/xyztony999/ai-project-engine" target="_blank" rel="noreferrer">GitHub 仓库</a>
</div>
</section>
