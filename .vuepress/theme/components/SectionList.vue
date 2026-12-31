<template>
  <aside class="side">
    <div class="topic-heading">
      <h2>技术专题</h2>
      <router-link to="/topics/" class="more"
        >全部 {{ topics.length }} <Icon name="next" :size="15"
      /></router-link>
    </div>
    <router-link
      v-for="item in visible"
      :key="item.key"
      :to="item.path"
      class="topic"
      :class="['c-' + item.key, { current: item.key === current }]"
    >
      <span class="topic-name"><Icon :name="item.icon" :size="20" />{{ item.title }}</span>
      <span class="num">{{ item.posts.length }}</span>
    </router-link>
  </aside>
</template>

<script>
import Icon from './Icon.vue'
export default {
  components: { Icon },
  props: { topics: Array, current: String },
  computed: {
    visible() {
      return this.current ? this.topics : this.topics.slice(0, 8)
    }
  }
}
</script>
