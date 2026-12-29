import DefaultTheme from 'vitepress/theme'
import {onMounted,onUnmounted} from 'vue'
import Cover from './Cover.vue'
import DemoGallery from './DemoGallery.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({app}) {
    app.component('Cover', Cover)
    app.component('DemoGallery', DemoGallery)
  },
  setup() {
    function zoom(event:MouseEvent) {
      const img=event.target
      if(!(img instanceof HTMLImageElement) || !img.closest('.vp-doc') || img.closest('a,dialog')) return
      const viewer=document.createElement('dialog')
      viewer.className='diagram-view'
      viewer.setAttribute('aria-label',img.alt || '技术图')
      const close=document.createElement('button')
      close.textContent='关闭 ×'
      close.onclick=()=>viewer.close()
      const copy=img.cloneNode() as HTMLImageElement
      copy.loading='eager'
      copy.onclick=()=>viewer.close()
      viewer.append(close,copy)
      document.body.append(viewer)
      viewer.onclose=()=>viewer.remove()
      viewer.showModal()
    }
    onMounted(()=>document.addEventListener('click',zoom))
    onUnmounted(()=>document.removeEventListener('click',zoom))
  }
}
