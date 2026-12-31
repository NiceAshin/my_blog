<template>
  <svg
    aria-hidden="true"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
    v-html="paths[name] || paths.code"
  />
</template>

<script>
// 仅渲染本地定义的图标路径。
const paths = {
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  moon: '<path d="M20.8 13A9 9 0 0 1 11 3.2a9 9 0 1 0 9.8 9.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.2 2.2m11.2 11.2 2.2 2.2M4.2 19.8l2.2-2.2M17.6 6.4l2.2-2.2"/>',
  github:
    '<path stroke="none" fill="currentColor" d="M12 1.2a11 11 0 0 0-3.47 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.66-3.7-1.3-3.7-1.3-.5-1.26-1.22-1.6-1.22-1.6-1-.68.08-.66.08-.66 1.1.08 1.69 1.14 1.69 1.14.98 1.68 2.58 1.2 3.2.91.1-.7.38-1.2.7-1.48-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.95-.12-.28-.5-1.4.1-2.91 0 0 .93-.3 3.03 1.13a10.6 10.6 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.5.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1 .75 2.03v3.02c0 .3.2.64.76.53A11 11 0 0 0 12 1.2Z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  file: '<path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M7 3v4m10-4v4"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  tag: '<path d="M3 3h9l9 9-9 9-9-9z"/><circle cx="8" cy="8" r="1.4"/>',
  ai: '<path d="M10 3c-.3 6-2.5 8.4-8 9 5.5.7 7.5 3 8 9 1-6 3-8.3 8-9-5-.6-7-3-8-9zm9-2v6m-3-3h6m-3 12v5m-2.5-2.5h5"/>',
  java: '<path d="M10 10c-6-5 5-5 2-9m2 9c-3-3 4-4 3-6M4 12h13v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zm13 0h2a2.5 2.5 0 0 1 0 5h-2M3 22h16"/>',
  'cloud-native': '<path d="M7 19a5 5 0 0 1-.7-10A6 6 0 0 1 18 10a4.5 4.5 0 0 1-.5 9z"/>',
  design: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  ground:
    '<ellipse cx="12" cy="5.5" rx="8" ry="3.5"/><path d="M4 5.5v13c0 4.6 16 4.6 16 0v-13M4 12c0 4.6 16 4.6 16 0"/>',
  go: '<path d="M2 7h11m-9 5h8m-6 5h4m5.5-5H22c-.8 3.5-3 6-6 6-4 0-5.5-4-3-8 2-4 6-5 9-2"/>',
  code: '<path d="m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"/>',
  linux: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  box: '<path d="M3 7l9-5 9 5v10l-9 5-9-5zm0 0 9 5 9-5m-9 5v10"/>',
  read: '<path d="M12 6Q7 2 2 5v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 15H3V3h12v1"/>'
}

export default {
  name: 'Icon',
  props: { name: { type: String, required: true }, size: { type: Number, default: 18 } },
  created() {
    this.paths = paths
  }
}
</script>
