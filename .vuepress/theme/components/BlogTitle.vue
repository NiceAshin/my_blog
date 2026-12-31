<template>
  <component :is="tag"
    ><span v-for="(part, i) in parts" :key="i" :class="{ together: i % 2 }">{{ part }}</span></component
  >
</template>

<script>
export default {
  props: { title: String, tag: { type: String, default: 'h3' } },
  computed: {
    parts() {
      return this.title.split(/(Claude Code|Spring Boot|Agent Skill|[\u4e00-\u9fff]{2,4}、)/)
    }
  }
}
</script>
