import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'

export default defineConfig({
  title: 'DiOS 开发者手册',
  titleTemplate: false,
  scrollOffset: { selector: '.mobile', padding: 18 },
  lang: 'zh-CN',
  description: 'DiOS A2A 任务接口、Agentic Native 应用改造与 GDW 交互演示',
  base: '/DiOS-Agent-NoN1-Guide/',
  srcDir: '.site',
  themeConfig: {
    chapters: JSON.parse(readFileSync('.site/chapters.json','utf8'))
  },
  markdown: {
    image: {lazyLoading: true},
    theme: 'github-light'
  }
})
