// 用实际 id 定位中文章节。顶部间距由页面的 scroll-padding-top 统一控制。
export function scrollToHash(hash) {
  let id = hash.slice(1)
  try {
    id = decodeURIComponent(id)
  } catch (_) {
    // 格式不完整的百分号也可能是标题的一部分，保留原文。
  }
  const target = document.getElementById(id)
  if (target) target.scrollIntoView()
}

export default ({ router, isServer }) => {
  if (isServer) return
  router.options.scrollBehavior = (to, from, savedPosition) => {
    if (savedPosition) return savedPosition
    if (!to.hash) return { x: 0, y: 0 }
    // 首次进入时路由可能先于正文就绪，交给布局挂载后定位。
    if (from.matched.length) scrollToHash(to.hash)
    return false
  }
}
