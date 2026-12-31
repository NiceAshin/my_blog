<template>
  <div class="blog">
    <a class="skip" href="#main">跳到正文</a>
    <SiteHeader :posts="blog.posts" :progress="progress" />
    <main id="main" tabindex="-1">
      <HomeFeed v-if="$frontmatter.home" :blog="blog" />
      <BlogIndex v-else-if="isIndex" :key="$page.key" :blog="blog" :topic="topic" />
      <ArticlePage
        v-else-if="$page.relativePath"
        :key="$page.key"
        :section="section"
        @progress="progress = $event"
      />
      <div v-else class="wrap inner">
        <h1>找不到这篇内容</h1>
        <p class="intro">可以从首页重新选择文章或专题。</p>
        <router-link class="more-btn" to="/"><Icon name="back" :size="16" />返回首页</router-link>
      </div>
    </main>
    <footer class="wrap foot">
      <span>© {{ $themeConfig.startYear }} – {{ year }} {{ $themeConfig.author }}</span>
      <span>{{ $site.description }}</span>
      <a :href="$themeConfig.recordLink" target="_blank" rel="noopener noreferrer">{{
        $themeConfig.record
      }}</a>
    </footer>
  </div>
</template>
<script>
import { catalog } from '../catalog'
import { scrollToHash } from '../enhanceApp'
import Icon from '../components/Icon.vue'
import SiteHeader from '../components/SiteHeader.vue'
import HomeFeed from '../components/HomeFeed.vue'
import BlogIndex from '../components/BlogIndex.vue'
import ArticlePage from '../components/ArticlePage.vue'

export default {
  components: { Icon, SiteHeader, HomeFeed, BlogIndex, ArticlePage },
  data() {
    return { progress: 0, year: new Date().getFullYear() }
  },
  mounted() {
    if (this.$route.hash) scrollToHash(this.$route.hash)
  },
  computed: {
    blog() {
      return catalog(this.$site.pages)
    },
    topic() {
      return this.blog.topics.find((item) => item.path === this.$page.path)
    },
    section() {
      return this.blog.topics.find((item) => this.$page.path.startsWith(item.path))
    },
    isIndex() {
      return this.topic || /^\/(topics|about|timeline|tag|categories)\//.test(this.$page.path)
    }
  },
  watch: {
    '$page.key'() {
      this.progress = 0
    }
  }
}
</script>

<style src="../../styles/blog.css"></style>
<style src="../../styles/reading.css"></style>
