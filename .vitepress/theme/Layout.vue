<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { page, theme } = useData()
const active = ref('home')
const expanded = ref(false)
const sidebar = ref<HTMLElement>()
const viewer = ref<HTMLDialogElement>()
const imageUrl = ref('')
const imageAlt = ref('')
let headings: HTMLElement[] = []
let frame = 0

function locate() {
  frame = 0
  let id = 'home'
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top > 84) break
    id = heading.id
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    id = headings.at(-1)?.id || id
  }
  if (id === active.value) return
  active.value = id
  const nav = sidebar.value
  const link = nav?.querySelector<HTMLAnchorElement>('a[href="#'+id+'"]')
  if (link && nav && nav.clientHeight && !expanded.value) {
    const delta = link.getBoundingClientRect().top - nav.getBoundingClientRect().top
    if (delta < 0 || delta + link.offsetHeight > nav.clientHeight) {
      nav.scrollTop += delta - nav.clientHeight / 2
    }
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(locate)
}

function openFigure(event: MouseEvent) {
  if (!(event.target instanceof HTMLImageElement)) return
  imageUrl.value = event.target.currentSrc
  imageAlt.value = event.target.alt
  viewer.value?.showModal()
}

function pauseOthers(event: Event) {
  const playing = event.target
  if (playing instanceof HTMLVideoElement) {
    for (const item of document.querySelectorAll('video')) if (item !== playing) item.pause()
  }
}

onMounted(() => {
  headings = Array.from(document.querySelectorAll('main h2[id],main h3[id]'))
  locate()
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  document.addEventListener('toggle',schedule,true)
})
onUnmounted(() => {
  window.removeEventListener('scroll',schedule)
  window.removeEventListener('resize',schedule)
  document.removeEventListener('toggle',schedule,true)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <main class="not-found" v-if="page.isNotFound">
    <h1>找不到该章节</h1>
    <a :href="withBase('/')">返回产品与开发指南</a>
  </main>
  <div class="book" v-else @keydown.esc="expanded=false">
    <aside ref="sidebar">
      <button class="mobile" :aria-expanded="expanded" aria-controls="chapters" @click="expanded=!expanded">
        产品与开发指南 <span>{{ expanded ? '收起' : '目录' }}</span>
      </button>
      <nav id="chapters" :class="{expanded}" aria-label="指南目录" @click="expanded=false">
        <a href="#home" :aria-current="active==='home'?'location':undefined">产品与开发指南</a>
        <div v-for="ch in theme.chapters" :key="ch.id">
          <a :href="'#'+ch.id" :aria-current="active===ch.id?'location':undefined">
            <span>{{ ch.number }}</span>{{ ch.title }}
          </a>
          <a v-for="item in ch.children" :key="item.id" :href="'#'+item.id"
            :aria-current="active===item.id?'location':undefined">
            <span>{{ item.number }}</span>{{ item.title }}
          </a>
        </div>
      </nav>
    </aside>
    <main class="vp-doc" id="VPContent" @click="openFigure" @play.capture="pauseOthers">
      <Content />
    </main>
    <dialog ref="viewer" :aria-label="imageAlt" @click="viewer?.close()">
      <button>关闭 ×</button>
      <img :src="imageUrl || undefined" :alt="imageAlt">
    </dialog>
  </div>
</template>
