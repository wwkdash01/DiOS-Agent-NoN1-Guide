import {defineConfig} from 'vitepress'
import {slug} from 'github-slugger'
import {readFileSync} from 'node:fs'
const titles=JSON.parse(readFileSync('.site/chapters.json','utf8'))
const links=new Set()
function entry(key:string,text?:string){
  if(!titles[key]) throw new Error('Navigation target missing: '+key)
  links.add(key)
  return {text:text||titles[key],link:'/'+key.replace(/(^|\/)index$/,'$1')}
}

const sidebar={
 '/dios/':[{text:'DiOS Service',items:[
   entry('dios/index','调用概览'),entry('dios/identity'),entry('dios/request'),
   entry('dios/events'),entry('dios/tools'),entry('dios/recovery')
 ]}],
 '/agentic-native/':[{text:'Agentic Native',items:[
   entry('agentic-native/index','设计与改造'),entry('agentic-native/components'),
   entry('agentic-native/layout'),entry('agentic-native/mcp'),entry('agentic-native/coordination')
 ]}]
}
const nav=[
 {...entry('dios/index','外部接口参考'),activeMatch:'^/dios/'},
 {...entry('agentic-native/index','优化适配指南'),activeMatch:'^/agentic-native/'},
 {...entry('examples/index','参考改造案例'),activeMatch:'^/examples/'}
]
links.add('index')
for(const k in titles) if(!links.has(k))throw Error('Unlisted chapter: '+k)
export default defineConfig({
 title:'DiOS',lang:'zh-CN',description:'DiOS Service 外部接口参考、Agentic Native 应用改造与 GDW 交互演示',
 base:'/DiOS-Agent-NoN1-Guide/',srcDir:'.site',lastUpdated:false,
 markdown:{anchor:{slugify:slug},image:{lazyLoading:true}},
 themeConfig:{
  nav,sidebar,outline:{label:'本页目录',level:[2,3]},docFooter:{prev:'上一节',next:'下一节'},
  sidebarMenuLabel:'目录',returnToTopLabel:'返回顶部',darkModeSwitchLabel:'外观',
  socialLinks:[{icon:'github',link:'https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide'}],
  search:{provider:'local',options:{
   miniSearch:{options:{tokenize:(s:string)=>s.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff](?=[\u3400-\u9fff])|[\u3400-\u9fff]/g)||[]},searchOptions:{combineWith:'AND',prefix:true,fuzzy:false}},
   translations:{button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},modal:{displayDetails:'显示详情',resetButtonTitle:'清除',backButtonTitle:'返回',noResultsText:'没有符合条件的文档',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}}
  }}
 }
})
