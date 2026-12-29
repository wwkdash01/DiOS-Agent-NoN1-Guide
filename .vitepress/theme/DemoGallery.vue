<script setup lang="ts">
import {computed,ref,onMounted,onUnmounted,nextTick} from 'vue'
import {useData,withBase} from 'vitepress'
import {slug} from 'github-slugger'

type Clip = {id:string, title:string, caption:string, alt:string}
const {frontmatter} = useData()
const clips = frontmatter.value.clips as Clip[]
const current = ref(0)
const clip = computed(() => clips[current.value])
const player = ref<HTMLVideoElement>()
const media = (id:string, ext:string) => withBase('/examples/'+id+'.'+ext)

function readHash(){
  const index = clips.findIndex(c=>encodeURIComponent(slug(c.title))===location.hash.slice(1))
  if (index>=0) current.value=index
}
async function select(index:number) {
  current.value=index
  history.replaceState(history.state,'','#'+slug(clip.value.title))
  await nextTick()
  const video=player.value
  if(!video) return
  if(video.ended) video.currentTime=0
  video.play().catch(()=>{ /* Native controls remain available. */ })
}
onMounted(()=>{readHash(); window.addEventListener('hashchange',readHash)})
onUnmounted(()=>window.removeEventListener('hashchange',readHash))
</script>

<template>
  <div class="theatre">
    <section aria-live="polite">
      <video ref="player" :key="clip.id" :aria-label="clip.alt" controls playsinline
        preload="metadata" :poster="media(clip.id,'jpg')" :src="media(clip.id,'mp4')">
        <a :href="media(clip.id,'mp4')">{{ clip.title }}</a>
      </video>
      <h2>{{ clip.title }}</h2>
      <p>{{ clip.caption }}</p>
    </section>
    <nav aria-label="演示选集">
      <button v-for="(item,i) in clips" :key="item.id" :id="slug(item.title)" :aria-pressed="current===i" @click="select(i)">
        <span class="thumb"><img :src="media(item.id,'jpg')" alt="" /></span>
        <span>{{ item.title }}</span>
      </button>
    </nav>
  </div>
</template>
