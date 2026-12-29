import {readFileSync,writeFileSync,mkdirSync,readdirSync,rmSync,copyFileSync} from 'node:fs'
import {join,dirname} from 'node:path'
// Render the same chapters on GitHub and Pages. Only the generated directory is replaced.
const out = '.site'
rmSync(out,{force:true,recursive:true})
const chapters={}
function add(file){
  const target=file.replace(/README\.md$/,'index.md')
  mkdirSync(join(out,dirname(target)),{recursive:true})
  if(!file.endsWith('.md')) {
    if(/\.(svg|png|jpe?g|webp|mp4)$/i.test(file)) copyFileSync(file,join(out,target))
    return
  }
  let s=readFileSync(file,'utf8')
  if(file.startsWith('docs/')) s=s.replaceAll('evidence/M1/', 'project/M1/waves/')
    .replaceAll('evidence/README.md','project/M1/waves/README.md')
    .replaceAll('architecture/M1.md','architecture/M1/README.md')
    .replaceAll('architecture/diagent/README.md','architecture/M1/systems/diagent.md')
  const title=s.match(/^# (.+)$/m)?.[1]
  if(!title) throw new Error('Missing title in '+file)
  chapters[target.slice(0,-3)]=title
  // Keep in-repository navigation on GitHub. On Pages the sidebar supplies it.
  s=s.replace(/^(# .+\n\n)\[项目首页\].*\n\n/,'$1')
     .replace(/\]\(([^)\s:]*?)README\.md(?=[)#])/g,']($1index.md')
     .replace(/^.*\[在线文档\]\(https.*$/m,'')
  // A linked poster in GitHub Markdown becomes a native player on Pages.
  s=s.replace(/^\[!\[([^\]]+)\]\((\d+)\.jpg\)\]\(\2\.mp4\)$/gm,
    '<video controls playsinline preload="none" style="width:100%" aria-label="$1" poster="./$2.jpg" src="./$2.mp4"></video>')
    .replace('点击预览图可打开无声视频。','使用播放器查看无声视频。')
  writeFileSync(join(out,target),s)
}
function walk(dir){
  for(const f of readdirSync(dir,{withFileTypes:true})){
    const name=join(dir,f.name)
    if(f.isDirectory()) walk(name)
    else if(f.isFile() && !['architecture/M1.md','architecture/diagent/README.md'].includes(name)) add(name)
  }
}
add('README.md')
add('CHANGELOG.md')
for(const d of ['product','architecture','docs','engineering','project','acceptance']) walk(d)
writeFileSync(out+'/chapters.json',JSON.stringify(chapters))
