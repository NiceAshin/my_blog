<template>
  <div v-if="path === '/about/'" class="wrap inner about">
    <img
      :src="$withBase($themeConfig.authorAvatar)"
      :alt="$themeConfig.author + ' 的头像'"
      width="86"
      height="86"
    />
    <Content />
    <SiteStats :blog="blog" />
    <p>{{ $site.description }}</p>
    <router-link to="/topics/" class="more-btn">浏览专题 <Icon name="arrow" :size="15" /></router-link>
    <a
      :href="'https://github.com/' + $themeConfig.repo.split('/')[0]"
      target="_blank"
      rel="noopener noreferrer"
      class="more-btn"
      ><Icon name="github" :size="17" /> GitHub</a
    >
  </div>
  <div v-else-if="path === '/timeline/'" class="wrap inner archive">
    <div class="breadcrumbs"><router-link to="/">首页</router-link><Icon name="next" :size="14" />归档</div>
    <h1>文章归档</h1>
    <p class="intro">共 {{ blog.posts.length }} 篇，按发布日期排列</p>
    <section v-for="group in years" :key="group.year">
      <h2>{{ group.year }}</h2>
      <router-link v-for="item in group.pages" :key="item.key" :to="item.path" class="archive-row">
        <time :datetime="item.post.date">{{ item.post.date.slice(5) }}</time>
        <b>{{ item.title }}</b
        ><small>{{ topicTitle(item.post.topic) }}</small>
      </router-link>
    </section>
  </div>
  <div v-else-if="path === '/topics/'" class="wrap inner">
    <div class="breadcrumbs"><router-link to="/">首页</router-link><Icon name="next" :size="14" />专题</div>
    <Content />
    <p class="intro">{{ blog.topics.length }} 个专题，共 {{ blog.posts.length }} 篇文章</p>
    <div class="topic-grid">
      <router-link
        v-for="item in blog.topics"
        :key="item.key"
        :to="item.path"
        class="feat"
        :class="'c-' + item.key"
      >
        <Icon :name="item.icon" :size="26" />
        <div>
          <h2>{{ item.title }}</h2>
          <p>{{ item.posts.length }} 篇文章</p>
        </div>
        <Icon name="next" :size="17" />
      </router-link>
    </div>
    <router-link to="/tag/" class="more-btn"><Icon name="tag" />按标签浏览</router-link>
    <router-link to="/categories/" class="more-btn"><Icon name="grid" />按分类浏览</router-link>
  </div>
  <div v-else-if="topic" class="wrap inner split topic-main">
    <section>
      <div class="breadcrumbs">
        <router-link to="/">首页</router-link><Icon name="next" :size="14" /><router-link to="/topics/"
          >专题</router-link
        ><Icon name="next" :size="14" />{{ topic.title }}
      </div>
      <h1 :class="'c-' + topic.key"><Icon :name="topic.icon" :size="31" />{{ topic.title }}</h1>
      <p class="intro">{{ topic.description }}共 {{ topic.posts.length }} 篇文章</p>
      <details class="guide" :open="!!$route.hash">
        <summary>专题导读与原文目录</summary>
        <Content class="prose theme-reco-content" />
      </details>
      <PostList :pages="topic.posts" />
    </section>
    <SectionList :topics="blog.topics" :current="topic.key" />
  </div>
  <div v-else class="wrap inner topic-main archive">
    <div class="breadcrumbs">
      <router-link to="/topics/">专题</router-link><Icon name="next" :size="14" />{{ tags ? '标签' : '分类' }}
    </div>
    <h1>{{ tags ? '文章标签' : '文章分类' }}</h1>
    <div class="filters">
      <router-link v-for="item in groups" :key="item.path" :to="item.path" class="more-btn">
        {{ item.name }} · {{ item.pages.length }}
      </router-link>
    </div>
    <PostList :pages="classified" />
  </div>
</template>
<script>
import { topicTitle } from '../catalog'
import Icon from './Icon.vue'
import SectionList from './SectionList.vue'
import SiteStats from './SiteStats.vue'
import PostList from './PostList.vue'

export default {
  components: { Icon, SiteStats, PostList, SectionList },
  props: { blog: Object, topic: Object },
  computed: {
    path() {
      return this.$page.path
    },
    tags() {
      return this.path.startsWith('/tag/')
    },
    years() {
      const years = new Map()
      for (const page of this.blog.posts) {
        const year = page.post.date.slice(0, 4) || '未标日期'
        if (!years.has(year)) years.set(year, [])
        years.get(year).push(page)
      }
      return Array.from(years, ([year, pages]) => ({ year, pages }))
    },
    groups() {
      const list = this.tags ? this.$tags.list : this.$categories.list
      return list
        .map((item) => ({ ...item, pages: item.pages.filter((page) => page && page.post) }))
        .filter((item) => item.pages.length)
        .sort((a, b) => b.pages.length - a.pages.length || a.path.localeCompare(b.path, 'en'))
    },
    classified() {
      const group = this.groups.find((item) => item.name === this.$route.meta.id)
      const members = group ? group.pages : this.groups.flatMap((item) => item.pages)
      const keys = new Set(members.map((page) => page.key))
      return this.blog.posts.filter((page) => keys.has(page.key))
    }
  },
  methods: { topicTitle }
}
</script>
