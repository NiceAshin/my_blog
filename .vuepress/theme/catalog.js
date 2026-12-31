const labels = {
  ai: 'AI 实践',
  java: 'Java 技术栈',
  'cloud-native': '云原生',
  design: '设计模式',
  ground: '中间件',
  go: 'Go 语言',
  laravel12: 'Laravel 12',
  yii2: 'Yii2 框架',
  linux: 'Linux',
  docker: 'Docker',
  ddd: '领域驱动设计',
  microservice: '微服务',
  more: '工程实践'
}

const descriptions = {
  ai: '从 Agent、RAG 到模型选型，记录 AI 工具在开发中的实际用法。',
  java: 'Java 基础、JVM、并发编程与框架实践。',
  'cloud-native': '容器、Kubernetes、服务网格与 Serverless。',
  ground: '数据库、缓存与消息队列的部署和使用。',
  go: 'Go 工程管理、调度机制与服务治理。',
  design: '从创建型到行为型，结合代码理解设计模式。'
}

const covers = {
  ai: 'bot',
  java: 'coffee',
  'cloud-native': 'cloud',
  docker: 'cloud',
  ground: 'nodes',
  microservice: 'nodes',
  ddd: 'nodes',
  linux: 'term',
  yii2: 'term',
  laravel12: 'coffee'
}

// 按源文件归类，保留现有 URL。新增一级目录时自动使用该目录的 README 标题。
export function catalog(pages) {
  const posts = pages
    .filter((page) => page.post)
    .sort(
      (a, b) => b.post.date.localeCompare(a.post.date) || a.relativePath.localeCompare(b.relativePath, 'en')
    )
  const keys = [...new Set([...Object.keys(labels), ...posts.map((page) => page.post.topic)])]
  const topics = keys
    .map((key) => {
      const index = pages.find((page) => page.relativePath === key + '/README.md')
      return {
        key,
        path: index && index.path,
        title: labels[key] || (index && index.title) || key,
        description: descriptions[key],
        icon: ['docker', 'microservice', 'ddd'].includes(key) ? 'box' : key,
        posts: posts.filter((page) => page.post.topic === key)
      }
    })
    .filter((topic) => topic.path)
  return { posts, topics }
}

export const topicTitle = (key) => labels[key] || key

export function coverFor(page) {
  if (page.frontmatter.cover) return page.frontmatter.cover
  const type = page.relativePath === 'ai/ecc-tools-claude-code-guide.md' ? 'term' : covers[page.post.topic]
  return '/pixel/' + (type || 'code') + '.png'
}
