<template>
  <header class="site" @keydown.esc="menu = false">
    <div class="wrap site-bar">
      <router-link class="wordmark" to="/" @click.native="menu = false">
        <img :src="$withBase($themeConfig.logo)" width="36" height="32" alt="" />
        {{ $site.title }}
      </router-link>
      <nav id="nav" :class="{ open: menu }" aria-label="主导航">
        <router-link
          v-for="item in $themeConfig.nav"
          :key="item.link"
          :to="item.link"
          :class="{ selected: current === item.link }"
          @click.native="menu = false"
        >
          {{ item.text }}
        </router-link>
      </nav>
      <div class="tools">
        <button
          v-if="showTop"
          class="icon-btn top-link"
          aria-label="回到顶部"
          title="回到顶部"
          @click="backToTop"
        >
          <Icon name="arrow" :size="20" />
        </button>
        <button class="search-key" aria-label="搜索文章" aria-keyshortcuts="Control+k Meta+k" @click="search">
          <Icon name="search" :size="17" /><span>搜索文章</span><kbd>{{ shortcut }}</kbd>
        </button>
        <div class="theme-choice">
          <button
            class="icon-btn"
            :aria-label="switchLabel"
            :title="switchLabel"
            @click="setMode(light ? 'dark' : 'light')"
          >
            <Icon :name="light ? 'moon' : 'sun'" :size="20" />
          </button>
          <details ref="modes">
            <summary aria-label="配色偏好" title="配色偏好"><Icon name="next" :size="13" /></summary>
            <div class="mode-options">
              <button
                v-for="option in modes"
                :key="option.value"
                :aria-pressed="String(mode === option.value)"
                @click="setMode(option.value)"
              >
                {{ option.label }}
              </button>
            </div>
          </details>
        </div>
        <a
          class="icon-btn github"
          :href="'https://github.com/' + $themeConfig.repo"
          aria-label="GitHub 仓库"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="github" :size="21" />
        </a>
        <button
          class="icon-btn menu"
          :aria-expanded="String(menu)"
          :aria-label="menu ? '收起导航' : '展开导航'"
          aria-controls="nav"
          @click="menu = !menu"
        >
          <Icon :name="menu ? 'close' : 'menu'" :size="21" />
        </button>
      </div>
    </div>
    <div id="progress" :style="{ width: progress + '%' }"></div>
    <dialog
      ref="finder"
      id="finder"
      aria-label="搜索文章"
      @click.self="close"
      @keydown.down.prevent="move(1)"
      @keydown.up.prevent="move(-1)"
    >
      <div class="search-head">
        <Icon name="search" :size="21" />
        <input
          ref="query"
          v-model="query"
          autocomplete="off"
          placeholder="输入文章名、专题或标签"
          aria-label="输入文章名、专题或标签"
          @keydown.enter="openFirst"
        />
        <button id="esc" aria-label="关闭搜索" @click="close">Esc</button>
      </div>
      <div id="matches" ref="matches">
        <p role="status">{{ query.trim() ? '找到 ' + matches.length + ' 篇文章' : '最近更新' }}</p>
        <router-link v-for="page in matches" :key="page.key" :to="page.path" @click.native="close">
          <span>{{ page.title }}</span
          ><small>{{ topicTitle(page.post.topic) }}</small>
        </router-link>
        <div v-if="!matches.length" class="empty">
          没有匹配的文章，试试其他关键词。<br />
          <button @click="reset">清空搜索</button>
        </div>
      </div>
    </dialog>
  </header>
</template>

<script>
import Icon from './Icon.vue'
import { topicTitle } from '../catalog'

export default {
  components: { Icon },
  props: { posts: Array, progress: Number },
  data() {
    return {
      menu: false,
      showTop: false,
      query: '',
      shortcut: 'Ctrl K',
      light: false,
      mode: 'dark',
      modes: [
        { value: 'dark', label: '深色' },
        { value: 'light', label: '浅色' },
        { value: 'auto', label: '跟随系统' }
      ]
    }
  },
  computed: {
    current() {
      const path = this.$route.path
      return this.$themeConfig.nav.some((item) => item.link === path) ? path : '/topics/'
    },
    switchLabel() {
      return this.light ? '切换到深色模式' : '切换到浅色模式'
    },
    matches() {
      const term = this.query.trim().toLowerCase()
      if (!term) return this.posts.slice(0, 6)
      return this.posts.filter(({ title, post, frontmatter }) =>
        [title, topicTitle(post.topic), post.topic, frontmatter.tags].join(' ').toLowerCase().includes(term)
      )
    }
  },
  watch: {
    $route() {
      this.menu = false
      this.close()
    },
    query() {
      this.$refs.matches.scrollTop = 0
    }
  },
  mounted() {
    if (/mac/i.test(navigator.platform)) this.shortcut = '⌘ K'
    this.media = window.matchMedia('(prefers-color-scheme: light)')
    try {
      this.mode = localStorage.getItem('ashin-theme') || 'dark'
    } catch (_) {}
    this.applyMode()
    this.media.addListener(this.applyMode)
    this.onScroll()
    window.addEventListener('scroll', this.onScroll, { passive: true })
    document.addEventListener('keydown', this.onKey)
    // 在菜单切换图标前判断点击位置，避免把已移除的 SVG 路径当作外部点击。
    document.addEventListener('click', this.onClick, true)
  },
  beforeDestroy() {
    this.media.removeListener(this.applyMode)
    window.removeEventListener('scroll', this.onScroll)
    document.removeEventListener('keydown', this.onKey)
    document.removeEventListener('click', this.onClick, true)
  },
  methods: {
    topicTitle,
    onScroll() {
      this.showTop = window.scrollY > 400
    },
    backToTop() {
      this.menu = false
      document.getElementById('main').focus({ preventScroll: true })
      window.scrollTo(0, 0)
    },
    setMode(mode) {
      this.mode = mode
      this.applyMode()
      this.$refs.modes.open = false
      try {
        localStorage.setItem('ashin-theme', mode)
      } catch (_) {}
    },
    applyMode() {
      this.light = this.mode === 'auto' ? this.media.matches : this.mode === 'light'
      document.documentElement.dataset.theme = this.light ? 'light' : 'dark'
    },
    onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (this.$refs.finder.open) this.close()
        else this.search()
      }
      if (e.key === 'Escape') {
        this.$refs.modes.open = false
        this.menu = false
      }
    },
    onClick(e) {
      if (!this.$el.contains(e.target)) this.menu = false
      if (!this.$refs.modes.contains(e.target)) this.$refs.modes.open = false
    },
    search() {
      this.menu = false
      this.$refs.finder.showModal()
      this.reset()
    },
    reset() {
      this.query = ''
      this.$refs.query.focus()
      this.$refs.matches.scrollTop = 0
    },
    close() {
      if (this.$refs.finder.open) this.$refs.finder.close()
    },
    move(step) {
      const links = Array.from(this.$refs.matches.querySelectorAll('a'))
      const index = links.indexOf(document.activeElement) + step
      if (index < 0) this.$refs.query.focus()
      else if (links[index]) links[index].focus()
    },
    openFirst(event) {
      if (!event.isComposing && this.matches.length) {
        this.close()
        this.$router.push(this.matches[0].path)
      }
    }
  }
}
</script>
