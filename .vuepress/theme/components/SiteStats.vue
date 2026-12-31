<template>
  <div class="stats">
    <router-link to="/timeline/"
      ><Icon name="file" :size="16" /><strong>{{ blog.posts.length }}</strong> 篇文章</router-link
    >
    <router-link to="/topics/"
      ><Icon name="grid" :size="16" /><strong>{{ blog.topics.length }}</strong> 个专题</router-link
    >
    <span><Icon name="calendar" :size="16" />始于 {{ $themeConfig.startYear }} 年</span>
  </div>
</template>
<script>
import Icon from './Icon.vue'
export default { components: { Icon }, props: { blog: Object } }
</script>
