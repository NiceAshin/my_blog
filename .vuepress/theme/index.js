const path = require('path')
const reco = path.dirname(require.resolve('vuepress-theme-reco'))

// 除首页精选摘要外，新文章直接取 Markdown 正文，无需额外填写字段。
const summaries = {
  'ai/ai-agent-engineering-guide': '从任务拆解和工具调用入手，设计可评测、可回退的 Agent 工作流。',
  'ai/context-engineering-guide': '把任务、记忆和工具结果放在合适的位置，减少长对话中的信息丢失。',
  'ai/agent-skills-writing-guide': '从最小的 SKILL.md 开始，拆解目录结构、触发条件和常见陷阱。',
  'ground/kafka/spring-boot-kafka-practice': '用一个订单事件，串起消息确认、消费幂等、失败重试与死信处理。',
  'ai/ecc-tools-claude-code-guide': '给 Claude Code 配好规则、技能和自动化流程，让项目经验可以复用。',
  'cloud-native/k8s/statefulset-in-place-update': '对比两种更新策略，看看有状态服务如何在升级时保护数据。',
  'java/spring-cloud-nacos-refresh': '跟着配置变更走一遍监听、事件分发和 Bean 刷新的过程。',
  'linux/grep-and-pipe-guide': '从筛选日志到统计频次，把常用的命令串成可复用的查询。',
  'linux/network-diagnostics': '按连通性、端口和网络连接逐步缩小故障范围。',
  'linux/vim-quick-start': '从模式切换到查找替换，整理日常编辑最常用的操作。',
  'ai/rag-system-design-guide': '围绕知识库问答，梳理数据接入、检索与生成各环节的取舍。',
  'go/concurrency-patterns': '从 goroutine、channel 到 GMP，理解并发任务如何调度。',
  'ddd/event-source': '通过不可变的事件流，理解业务状态如何记录和重建。'
}

function summaryOf(text) {
  const paragraph = text
    .replace(/^\x60{3}[\s\S]*?^\x60{3}.*$/gm, '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find(
      (line) =>
        /^[\u4e00-\u9fffA-Za-z]/.test(line) &&
        line.length > 18 &&
        /[\u4e00-\u9fff]/.test(line) &&
        !line.includes('://')
    )

  return (paragraph || '')
    .replace(/[*_\x60#]/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^(.{20,76}?[。？！]).*$/, '$1')
    .replace(/^(.{66}).{2,}$/, '$1…')
}

module.exports = {
  extend: 'reco',
  // 父主题的插件和混入仍通过 @theme 引用自己的模块。
  alias: {
    '@theme/mixins': path.join(reco, 'mixins'),
    '@theme/helpers': path.join(reco, 'helpers')
  },
  extendPageData(page) {
    const { frontmatter: data, relativePath: file, _strippedContent: text } = page
    if (!file) {
      // 沿用 Reco 生成的标签、分类、时间线路由和分页。
      if (/^\/(tag|categories|timeline)\//.test(page.regularPath)) {
        data.layout = 'Layout'
        const names = { '/timeline/': '文章归档', '/tag/': '文章标签', '/categories/': '文章分类' }
        if (names[page.regularPath]) page.title = data.title = names[page.regularPath]
      }
      return
    }
    if (
      !file.endsWith('.md') ||
      !file.includes('/') ||
      /\/README\.md$/i.test(file) ||
      data.publish === false ||
      data.keys ||
      !text
    )
      return

    const minutes = text.match(/预计阅读(?:时间)?\s*[：:]\s*(\d+)\s*分钟/)
    const words = (text.match(/[\u4e00-\u9fff]|[A-Za-z0-9_]+/g) || []).length
    const key = file.slice(0, -3)
    const date = new Date(data.date)
    page.post = {
      topic: file.split('/')[0],
      date: Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10),
      minutes: minutes ? Number(minutes[1]) : Math.max(1, Math.round(words / 285)),
      summary: data.description || summaries[key] || summaryOf(text)
    }
  }
}
