import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'

export default defineConfig({
  title: 'DiOS 产品与开发指南',
  titleTemplate: false,
  scrollOffset: { selector: '.mobile', padding: 18 },
  lang: 'zh-CN',
  description: 'DiOS 智能体管理、应用接入凭据、调用追踪、A2A 任务接口与 Agentic Native 应用改造',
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
