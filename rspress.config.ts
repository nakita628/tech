import { defineConfig } from '@rspress/core'

const categories = [
  { text: 'TypeScript', link: '/typescript/' },
  { text: 'Node.js', link: '/nodejs/' },
  { text: 'Bun', link: '/bun/' },
  { text: 'Hono', link: '/hono/' },
  { text: 'Effect', link: '/effect/' },
  { text: 'neverthrow', link: '/neverthrow/' },
]

export default defineConfig({
  title: 'Tech',
  lang: 'ja',
  base: '/tech/',
  themeConfig: {
    nav: [{ text: 'カテゴリ', items: categories }],
    sidebar: {
      '/': [{ text: 'カテゴリ', items: categories }],
    },
  },
})
