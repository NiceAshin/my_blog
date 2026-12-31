module.exports = {
  title: 'AshinBlog',
  description: '黑夜中前行，仍照亮前路！',
  locales: { '/': { lang: 'zh-CN' } },
  dest: '.vuepress/dist',
  patterns: ['**/*.md', '**/*.vue', '!AGENTS.md', '!GEMINI.md'],
  base: '/',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/pixel/cat.svg' }],
    ['meta', { name: 'viewport', content: 'width=device-width,initial-scale=1' }],
    // 在首屏绘制前恢复配色，避免刷新时闪烁。
    [
      'script',
      {},
      `try {
      const mode = localStorage.getItem('ashin-theme')
      if (mode === 'light' || (mode === 'auto' && matchMedia('(prefers-color-scheme: light)').matches)) {
        document.documentElement.dataset.theme = 'light'
      }
    } catch (_) {}`
    ]
  ],
  themeConfig: {
    repo: 'NiceAshin/my_blog',
    editLinks: true,
    docsBranch: 'main',
    record: '鲁ICP备2020048949号',
    recordLink: 'https://beian.miit.gov.cn/',
    nav: require('./nav/zh'),
    logo: '/pixel/cat.svg',
    author: 'AshinZhang',
    authorAvatar: '/avatar.png',
    startYear: '2020',
    lastUpdated: '上次更新',
    noFoundPageByTencent: false
  },
  plugins: [
    // Reco 的滚动插件会把 URL 编码过的中文锚点当作 CSS 选择器。
    ['vuepress-plugin-smooth-scroll', false],
    ['@vuepress/active-header-links', false],
    ['@vuepress-reco/back-to-top', false],
    [
      'vuepress-plugin-dynamic-title',
      {
        showIcon: '',
        showText: '别走，还有干货…',
        hideIcon: '',
        hideText: '欢迎回来'
      }
    ]
  ],
  markdown: {
    lineNumbers: true,
    extendMarkdown: require('./theme/markdown')
  }
}
