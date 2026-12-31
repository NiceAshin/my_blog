<template>
  <div class="code-tools">
    <span>{{ language }}</span>
    <button type="button" :aria-expanded="String(!folded)" @click="toggle">
      {{ folded ? '展开' : '折叠' }}
    </button>
    <button type="button" aria-live="polite" @click="copy">{{ message }}</button>
  </div>
</template>

<script>
export default {
  props: { language: String },
  data() {
    return { folded: false, message: '复制代码' }
  },
  beforeDestroy() {
    clearTimeout(this.timer)
  },
  methods: {
    toggle() {
      this.folded = this.$el.parentNode.classList.toggle('folded')
    },
    async copy() {
      const code = this.$el.parentNode.querySelector('pre code')
      try {
        await navigator.clipboard.writeText(code.textContent)
        this.message = '已复制'
      } catch (_) {
        if (this.folded) this.toggle()
        const range = document.createRange()
        range.selectNodeContents(code)
        const selection = window.getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        this.message = '已选中，请手动复制'
      }
      clearTimeout(this.timer)
      this.timer = setTimeout(() => {
        this.message = '复制代码'
      }, 2200)
    }
  }
}
</script>
