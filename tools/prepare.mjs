import {existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, copyFileSync} from 'node:fs'
import {join, dirname} from 'node:path'

// Pages publishes the developer handbook only. README files stay readable on GitHub.
const out = '.site'
rmSync(out, {force:true, recursive:true})
const chapters = {}

function homepage(markdown) {
  const cards = [...markdown.matchAll(/^## \[(.+?)\]\(([^)]+)index\.md\)\n\n(.+)$/gm)]
  if (cards.length !== 3) throw new Error('Expected three handbook sections')
  const intro = markdown.split('\n## ')[0]
  return [
    '---','layout: page','---','<main class="handbook home-grid">','',intro,
    '<div class="chapters">',
    ...cards.map(([,title,path,description],i) =>
      `<a class="chapter" href="./${path}"><Cover :index="${i}" /><strong>${title}</strong><span>${description}</span></a>`),
    '</div>','</main>'
  ].join('\n')
}

function gallery(markdown) {
  const clips = [...markdown.matchAll(/^## (.+)\n\n\[!\[(.+?)\]\((\d+)\.jpg\)\]\(\3\.mp4\)\n\n(.+)$/gm)]
    .map(([,title,alt,id,caption]) => ({title,alt,id,caption}))
  if (!clips.length || clips.length !== markdown.match(/^## /gm)?.length) throw new Error('Check video cards')
  for(const clip of clips){
    for(const ext of ['jpg','mp4']){
      if(!existsSync(join('docs/examples',clip.id+'.'+ext))) throw new Error('Missing media for '+clip.title)
    }
  }
  return [
    '---','layout: page','clips: '+JSON.stringify(clips),'---',
    '<main class="handbook gallery">','',markdown.split('\n## ')[0],
    '<DemoGallery />','','</main>'
  ].join('\n')
}

function walk(dir='') {
  for(const item of readdirSync(join('docs',dir),{withFileTypes:true})){
    const file=join(dir,item.name)
    if(item.isDirectory()){ walk(file); continue }
    const src=join('docs',file)
    const target=file.replace(/README\.md$/,'index.md')
    const dest=join(out,/\.(mp4|jpg)$/.test(file)?'public':'',target)
    mkdirSync(dirname(dest),{recursive:true})
    if(!file.endsWith('.md')){
      if(/\.(svg|mp4|jpg)$/.test(file)) copyFileSync(src,dest)
      continue
    }
    let text=readFileSync(src,'utf8').replace(/\]\(([^)\s:]*?)README\.md(?=[)#])/g,']($1index.md')
    const title=text.match(/^# (.+)$/m)?.[1]
    if(!title) throw new Error('Missing title in '+file)
    chapters[target.slice(0,-3)]=title
    if(target==='index.md') text=homepage(text)
    if(target==='examples/index.md') text=gallery(text)
    writeFileSync(dest,text)
  }
}
walk()
writeFileSync(out+'/chapters.json',JSON.stringify(chapters))
