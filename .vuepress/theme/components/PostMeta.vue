<template>
  <div class="meta" :class="'c-' + post.topic">
    <router-link v-if="author" to="/about/">{{ $themeConfig.author }}</router-link>
    <span v-if="topic" class="label">{{ topicTitle(post.topic) }}</span>
    <span v-if="post.date"
      ><Icon name="calendar" :size="14" /><time :datetime="post.date">{{ post.date }}</time></span
    >
    <span class="time"><Icon name="clock" :size="14" />{{ post.minutes }} 分钟阅读</span>
  </div>
</template>

<script>
import Icon from './Icon.vue'
import { topicTitle } from '../catalog'
export default {
  components: { Icon },
  props: { post: Object, topic: Boolean, author: Boolean },
  methods: { topicTitle }
}
</script>
