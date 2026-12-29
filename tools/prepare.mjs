import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, copyFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'
import { slug } from 'github-slugger'

// GitHub uses individual Markdown files. Pages reads the same chapters as one book.
const out = '.site'
const source = path => readFileSync(join('docs', path), 'utf8').trim()
const index = source('README.md')
const sections = [...index.matchAll(/^## \[(.+?)\]\(([^)]+)\)\n\n(.+)$/gm)]
const anchors = new Map()
const book = sections.map(([, title, start, contents], n) => {
  const id = dirname(start)
  const pages = [...contents.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(([,label,ref]) => {
    const [path,fragment] = ref.split('#')
    // Keep the public story URL independent of the Chinese heading on GitHub.
    const key = fragment
      ? slug(fragment).replace(/^(us-\d{2})-.+$/, '$1')
      : path.replace(/\.md$/, '').replace('/README','/overview').replace('/','-')
    if (anchors.has(ref) || [...anchors.values()].includes(key)) throw Error('Duplicate entry: '+ref)
    anchors.set(ref,key)
    return {label, ref, path, fragment, id:key}
  })
  if (pages[0]?.path !== start) throw Error('Missing chapter introduction: '+title)
  return {title,id,pages,number:'一二三四'[n]}
})
// Links from the adaptation guide can point to an individual scene within a story.
for (const [,title] of source('examples/README.md').matchAll(/^### (.+)$/gm)) {
  const key = slug(title)
  anchors.set('examples/README.md#'+key,key)
}
if(book.length !== 4) throw Error('Expected four chapters in docs/README.md')
rmSync(out,{force:true,recursive:true})
mkdirSync(out)
for(const path of readdirSync('docs',{recursive:true})){
  if (path.endsWith('.md') && path !== 'README.md' && !anchors.has(path)) throw Error('Unlisted file: '+path)
  if (/\.(mp4|jpg|png|svg)$/.test(path)){
    const dest=join(out,'public',path)
    mkdirSync(dirname(dest),{recursive:true})
    copyFileSync(join('docs',path), dest)
  }
}
function render({path,fragment,id},number) {
  let text = source(path)
  if(path==='examples/README.md'){
    const [intro,...blocks] = text.split(/^## /m)
    if(!fragment) return intro.replace(/^# (.+)$/m,'**$1**').trim()
    const block=blocks.find(s=>slug(s.split('\n')[0])===fragment)
    if(!block) throw Error('Missing video chapter: '+id)
    text='# '+block.replace(/^US-\d{2} /,'').replace(/^### /gm,'## ')
  }
  text=text.replace(/^(##|###) /gm,'##$1 ')
           .replace(/^# (.+)$/m,(_,title)=>'### '+number+'　'+title+' {#'+id+'}')
  text=text.replace(/\]\(([^)\s:]+\.md(?:#[^)]*)?)\)/g,(_,ref)=>{
    const name=posix.join(dirname(path),ref)
    if(!anchors.has(name)) throw Error('Broken cross-reference in '+path+': '+ref)
    return '](#'+anchors.get(name)+')'
  })
  // Use the linked GitHub thumbnail as the player poster. Keep original media bytes.
  text=text.replace(/^\[!\[([^\]]+)\]\(([^)]+\.(?:png|jpg))\)\]\(([^)]+\.mp4)\)$/gm,
    (_,alt,poster,video) => {
      const asset = file => '/'+posix.join(dirname(path),file)
      return '<video controls playsinline preload="none" aria-label="'+alt+'" poster="'+asset(poster)+'" src="'+asset(video)+'"></video>'
    })
  text=text.replace(/!\[([^\]]+)\]\(([^)]+\.(?:svg|png|jpg))\)/g,'![$1](/'+dirname(path)+'/$2)')
  return text.trim()
}
const [title,summary]=index.split('\n\n')
const md=[
  '<section id="home" class="cover">',
  '<h1>'+title.slice(2).replace('DiOS','<span>DiOS</span>')+'</h1>',
  '<p>'+summary+'</p>','</section>'
]
const sidebar=[]
for(const [n,ch] of book.entries()){
  md.push('<section class="chapter">','<h2 id="'+ch.id+'"><span>第'+ch.number+'章</span>'+ch.title+'</h2>')
  const children=[]
  let i=0
  for(const page of ch.pages){
    const featured=page.path==='examples/README.md'&&!page.fragment
    if(!featured) i++
    const number=(n+1)+'.'+i
    md.push(render(page,number))
    if(!featured) children.push({title:page.label,id:page.id,number})
  }
  sidebar.push({title:ch.title,id:ch.id,number:'0'+(n+1),children})
  md.push('</section>')
}
writeFileSync(out+'/index.md',md.join('\n\n')+'\n')
writeFileSync(out+'/chapters.json',JSON.stringify(sidebar))
