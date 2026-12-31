<template>
  <div class="wrap inner split reader" :class="{ 'no-toc': !headers.length }">
    <article>
      <div class="breadcrumbs">
        <router-link to="/">首页</router-link><Icon name="next" :size="14" />
        <router-link to="/topics/">专题</router-link>
        <template v-if="section"
          ><Icon name="next" :size="14" /><router-link :to="section.path">{{
            section.title
          }}</router-link></template
        >
      </div>
      <BlogTitle tag="h1" :title="$page.title" />
      <PostMeta v-if="$page.post" :post="$page.post" author />
      <details v-if="headers.length" ref="mobile" class="mob-toc">
        <summary>文章目录</summary>
        <a v-for="item in headers" :key="item.slug" :href="'#' + item.slug" @click="closeMenu">{{
          item.title
        }}</a>
      </details>
      <Content class="prose theme-reco-content" />
      <div class="post-nav">
        <router-link v-if="previous" :to="previous.path"
          ><Icon name="back" :size="16" /> {{ previous.title }}</router-link
        >
        <router-link v-else-if="section" :to="section.path"
          ><Icon name="back" :size="16" /> {{ section.title }}</router-link
        >
        <router-link v-if="next" :to="next.path"
          >{{ next.title }} <Icon name="arrow" :size="16"
        /></router-link>
        <a v-else href="#main">回到顶部 ↑</a>
      </div>
      <div class="edit">
        <a
          v-if="$themeConfig.editLinks && $page.relativePath"
          :href="editLink"
          target="_blank"
          rel="noopener noreferrer"
          >在 GitHub 上编辑此页 ↗</a
        >
        <span v-if="$page.lastUpdated">上次更新 {{ $page.lastUpdated }}</span>
      </div>
    </article>
    <aside v-if="headers.length" ref="toc" class="toc">
      <div class="toc-title"><Icon name="list" />文章目录</div>
      <a
        v-for="(item, index) in headers"
        :key="item.slug"
        :class="{ active: active === index }"
        :href="'#' + item.slug"
        >{{ item.title }}</a
      >
    </aside>
  </div>
</template>

<script>
import Icon from './Icon.vue'
import BlogTitle from './BlogTitle.vue'
import PostMeta from './PostMeta.vue'
import { resolvePage } from '@parent-theme/helpers/utils'

export default {
  components: { Icon, BlogTitle, PostMeta },
  props: { section: Object },
  data() {
    return { active: 0 }
  },
  computed: {
    headers() {
      const all = this.$page.headers || []
      const top = all.filter((item) => item.level === 2)
      return top.length ? top : all
    },
    previous() {
      return this.neighbor('prev')
    },
    next() {
      return this.neighbor('next')
    },
    editLink() {
      const { repo, docsBranch } = this.$themeConfig
      return 'https://github.com/' + repo + '/edit/' + docsBranch + '/' + this.$page.relativePath
    }
  },
  mounted() {
    this.headings = this.headers.map((item) => document.getElementById(item.slug))
    window.addEventListener('scroll', this.schedule, { passive: true })
    window.addEventListener('resize', this.schedule)
    this.resize = new ResizeObserver(this.schedule)
    this.resize.observe(this.$el)
    this.schedule()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.schedule)
    window.removeEventListener('resize', this.schedule)
    this.resize.disconnect()
    cancelAnimationFrame(this.frame)
  },
  methods: {
    neighbor(key) {
      const target = this.$frontmatter[key]
      if (typeof target !== 'string') return null
      const page = resolvePage(this.$site.pages, target, this.$page.regularPath)
      return page.path ? page : null
    },
    closeMenu() {
      this.$refs.mobile.open = false
    },
    schedule() {
      if (this.frame) return
      this.frame = requestAnimationFrame(() => {
        this.frame = null
        const depth = document.documentElement.scrollHeight - window.innerHeight
        this.$emit('progress', depth > 0 ? Math.min(100, Math.max(0, (window.scrollY / depth) * 100)) : 0)
        let index = 0
        this.headings.forEach((node, i) => {
          if (node && node.getBoundingClientRect().top <= 120) index = i
        })
        if (depth > 0 && window.scrollY >= depth - 3) index = this.headings.length - 1
        if (index !== this.active) {
          this.active = index
          const toc = this.$refs.toc
          const link = toc && toc.querySelectorAll('a')[index]
          if (
            link &&
            (link.offsetTop < toc.scrollTop ||
              link.offsetTop + link.offsetHeight > toc.scrollTop + toc.clientHeight)
          ) {
            toc.scrollTop = link.offsetTop - 52
          }
        }
      })
    }
  }
}
</script>
