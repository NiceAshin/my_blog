<template>
  <div>
    <router-link v-for="page in pages" :key="page.key" :to="page.path" class="entry">
      <img v-if="covers" :src="$withBase(coverFor(page))" width="164" height="104" alt="" loading="lazy" />
      <div>
        <BlogTitle :title="page.title" />
        <p v-if="page.post.summary">{{ page.post.summary }}</p>
        <PostMeta :post="page.post" :topic="covers" />
      </div>
    </router-link>
    <p v-if="!pages.length" class="empty">暂无文章，<router-link to="/topics/">浏览其他专题</router-link></p>
  </div>
</template>

<script>
import { coverFor } from '../catalog'
import BlogTitle from './BlogTitle.vue'
import PostMeta from './PostMeta.vue'
export default {
  components: { BlogTitle, PostMeta },
  props: { pages: Array, covers: Boolean },
  methods: { coverFor }
}
</script>
