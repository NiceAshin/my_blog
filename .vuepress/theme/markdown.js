// 保留 VuePress 的语法高亮与行号，工具栏放在代码区外，复制时不包含行号。
module.exports = function extendMarkdown(md) {
  const highlight = md.options.highlight
  const languages = { blade: 'markup', env: 'ini', conf: 'text', proto: 'protobuf' }
  md.options.highlight = (code, language) => highlight(code, languages[language] || language)
  const fence = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, index, ...rest) => {
    const lang = tokens[index].info.match(/^[\w.+-]+/)
    return fence(tokens, index, ...rest).replace(
      '<!--afterbegin-->',
      '<CodeTools language="' + (lang ? lang[0] : 'text') + '" />'
    )
  }

  // 时间已在文章标题下展示。仅处理引文中的阅读提示，不改代码示例。
  md.core.ruler.before('inline', 'blog-reading-time', (state) => {
    const tokens = state.tokens
    for (let i = tokens.length - 1; i >= 2; i--) {
      const line = tokens[i]
      if (line.type !== 'inline' || tokens[i - 2].type !== 'blockquote_open') continue
      if (!line.content.includes('预计阅读')) continue
      line.content = line.content
        .replace(/^预计阅读(?:时间)?\s*[：:]\s*\d+\s*分钟[。.]?[ \t]*(\n|$)/m, '')
        .trim()
      if (!line.content && tokens[i + 2] && tokens[i + 2].type === 'blockquote_close') {
        tokens.splice(i - 2, 5)
        i -= 2
      }
    }
  })

  // 文章页已经输出主标题，正文保留旧标题的 id，原来的锚点链接仍可用。
  md.core.ruler.push('blog-headings', ({ tokens, env }) => {
    if (!env.relativePath || /^(about|topics)\/README\.md$/.test(env.relativePath)) return
    for (let i = 0; i < tokens.length; i++) {
      const heading = tokens[i]
      if (heading.type !== 'heading_open' || heading.tag !== 'h1') continue
      const first = i === 0
      heading.tag = tokens[i + 2].tag = first ? 'div' : 'h2'
      if (first) {
        heading.attrSet('class', 'source-title')
        heading.attrSet('aria-hidden', 'true')
      }
    }
  })
}
