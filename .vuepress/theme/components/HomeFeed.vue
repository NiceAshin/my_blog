<template>
  <div>
    <section class="hero">
      <div class="wrap welcome">
        <h1>
          你好，我是 <b>{{ $frontmatter.heroText }}</b
          ><i class="cursor"></i>
        </h1>
        <p>
          <span class="full">{{ $frontmatter.tagline }}</span
          ><span class="compact">{{ $frontmatter.mobileTagline }}</span>
        </p>
        <SiteStats :blog="blog" />
      </div>
    </section>
    <div class="wrap split">
      <section id="articles" class="feed">
        <div class="head">
          <div class="tabs">
            <router-link to="/" :class="{ selected: !selected }">最新文章</router-link>
            <router-link
              v-if="featured.length"
              :to="{ path: '/', query: { tab: 'featured' } }"
              :class="{ selected }"
              >精选文章</router-link
            >
          </div>
          <router-link to="/timeline/" class="more">文章归档 <Icon name="arrow" :size="16" /></router-link>
        </div>
        <PostList :pages="visible" covers />
        <div v-if="count > 1" class="pages">
          <router-link v-if="number > 1" :to="pageLink(number - 1)"
            ><Icon name="back" :size="15" />上一页</router-link
          >
          <span>{{ number }} / {{ count }}</span>
          <router-link v-if="number < count" :to="pageLink(number + 1)"
            >下一页<Icon name="arrow" :size="15"
          /></router-link>
        </div>
      </section>
      <SectionList :topics="blog.topics" />
    </div>
  </div>
</template>

<script>
import Icon from './Icon.vue'
import PostList from './PostList.vue'
import SectionList from './SectionList.vue'
import SiteStats from './SiteStats.vue'

const pageSize = 8
export default {
  components: { Icon, PostList, SectionList, SiteStats },
  props: { blog: Object },
  computed: {
    featured() {
      return (this.$frontmatter.featured || [])
        .map((path) => this.blog.posts.find((post) => post.path === path))
        .filter(Boolean)
    },
    selected() {
      return !!this.featured.length && this.$route.query.tab === 'featured'
    },
    feed() {
      return this.selected ? this.featured : this.blog.posts
    },
    count() {
      return Math.max(1, Math.ceil(this.feed.length / pageSize))
    },
    number() {
      return Math.max(1, Math.min(this.count, parseInt(this.$route.query.page, 10) || 1))
    },
    visible() {
      return this.feed.slice((this.number - 1) * pageSize, this.number * pageSize)
    }
  },
  methods: {
    pageLink(page) {
      const query = this.selected ? { tab: 'featured' } : {}
      if (page > 1) query.page = page
      return { path: '/', query, hash: '#articles' }
    }
  }
}
</script>
