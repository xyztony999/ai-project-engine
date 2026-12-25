import { defineConfig } from 'vitepress';

const REPO = 'https://github.com/xyztony999/ai-project-engine';
const SITE_URL = 'https://engine.tonyxyz.com';

const zhSearch = {
  provider: 'local' as const,
  options: {
    translations: {
      button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
      modal: {
        noResultsText: '无法找到相关结果',
        resetButtonTitle: '清除查询条件',
        footer: {
          selectText: '选择',
          navigateText: '切换',
          closeText: '关闭',
        },
      },
    },
  },
};

const enSearch = {
  provider: 'local' as const,
  options: {
    translations: {
      button: { buttonText: 'Search docs', buttonAriaLabel: 'Search docs' },
      modal: {
        noResultsText: 'No results found',
        resetButtonTitle: 'Clear search query',
        footer: {
          selectText: 'Select',
          navigateText: 'Navigate',
          closeText: 'Close',
        },
      },
    },
  },
};

const guideSidebar = [
  {
    text: '操作手册',
    items: [
      { text: '手册概览', link: '/guide/' },
      { text: '01 快速上手', link: '/guide/quick-start' },
      { text: '02 核心概念', link: '/guide/concepts' },
      { text: '03 命令手册', link: '/guide/commands' },
    ],
  },
  {
    text: '使用指南',
    items: [
      { text: '04 工作台（桌面客户端）', link: '/guide/workbench' },
      { text: '05 新项目接入', link: '/guide/new-project' },
      { text: '06 技术栈管理', link: '/guide/stacks' },
      { text: '07 工作流与多代理', link: '/guide/workflows' },
    ],
  },
  {
    text: '维护者',
    items: [
      { text: '08 维护与排障', link: '/guide/maintenance' },
      { text: '发版规定', link: '/reference/releasing' },
    ],
  },
  {
    text: '参考',
    items: [
      { text: '引擎规格总览', link: '/reference/' },
      { text: '流水线定义', link: '/reference/pipeline-definition' },
      { text: 'Profile 契约', link: '/reference/profile-spec' },
      { text: '接入指南', link: '/reference/extension-guide' },
      { text: '执行方式适配', link: '/reference/workflow-adapter' },
      { text: '/profile 命令规格', link: '/reference/profile-command-spec' },
    ],
  },
];

const referenceSidebar = [
  {
    text: '引擎规格',
    items: [
      { text: '规格总览', link: '/reference/' },
      { text: '流水线定义', link: '/reference/pipeline-definition' },
      { text: 'Profile 契约', link: '/reference/profile-spec' },
      { text: '接入指南', link: '/reference/extension-guide' },
      { text: '执行方式适配', link: '/reference/workflow-adapter' },
      { text: '/profile 命令规格', link: '/reference/profile-command-spec' },
    ],
  },
  {
    text: '发布与手册',
    items: [
      { text: '发版规定', link: '/reference/releasing' },
      { text: '操作手册', link: '/guide/' },
    ],
  },
];

const enSidebar = [
  {
    text: 'English Docs',
    items: [
      { text: 'Quick Start', link: '/en/guide/quick-start' },
      { text: 'Command Reference', link: '/en/guide/commands' },
      { text: 'Bundled Stacks', link: '/en/stacks' },
      { text: 'Download', link: '/en/download' },
    ],
  },
  {
    text: '中文文档',
    items: [
      { text: '操作手册（8 章）', link: '/guide/' },
      { text: '随发技术栈', link: '/stacks' },
      { text: '引擎规格', link: '/reference/' },
    ],
  },
];

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI Project Engine',
  titleTemplate: ':title · AI Project Engine',
  description:
    'AI 工程化流水线引擎——把「需求 → 设计 → 代码 → 验证」的完整工程方法打包成可复用、可分发的引擎资产，驱动 AI 编码代理端到端交付真实项目。',
  srcDir: 'content',
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/logo.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/brand/logo-256.png' }],
    ['meta', { name: 'theme-color', content: '#3b6fd4' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'AI Project Engine' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/screenshots/main-expanded.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  sitemap: { hostname: SITE_URL },
  themeConfig: {
    logo: { src: '/brand/logo.svg', width: 28, height: 28 },
    siteTitle: 'AI Project Engine',
    socialLinks: [{ icon: 'github', link: REPO }],
    footer: {
      message: 'MIT License · 开源引擎与文档',
      copyright: '© 2026 Xinyi Zhang',
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    langMenuLabel: '语言',
    notFound: {
      title: '页面不存在',
      quote: '这个地址没有内容，可以回到首页或搜索文档。',
      linkLabel: '回到首页',
      linkText: '回到首页',
    },
    search: zhSearch,
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      themeConfig: {
        nav: [
          { text: '手册', link: '/guide/quick-start', activeMatch: '/guide/' },
          { text: '参考', link: '/reference/', activeMatch: '/reference/' },
          { text: '技术栈', link: '/stacks' },
          { text: '下载', link: '/download' },
          { text: '更新日志', link: `${REPO}/releases` },
        ],
        sidebar: {
          '/guide/': guideSidebar,
          '/reference/': referenceSidebar,
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Docs', link: '/en/guide/quick-start', activeMatch: '/en/guide/' },
          { text: 'Stacks', link: '/en/stacks', activeMatch: '/en/stacks' },
          { text: 'Download', link: '/en/download' },
          { text: 'Manual (中文)', link: '/guide/' },
          { text: 'Releases', link: `${REPO}/releases` },
        ],
        sidebar: {
          '/en/guide/': enSidebar,
          '/en/stacks': enSidebar,
        },
        search: enSearch,
        footer: {
          message: 'MIT License · open-source engine and docs',
          copyright: '© 2026 Xinyi Zhang',
        },
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        langMenuLabel: 'Language',
        notFound: {
          title: 'Page not found',
          quote: 'This address has no content. You can go back home or search the docs.',
          linkLabel: 'Back to home',
          linkText: 'Back to home',
        },
      },
    },
  },
});
