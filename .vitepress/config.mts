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
function section(text:string,dir:string,items:string[],collapsed=true){
  return {text,collapsed,items:items.map(k=>{const [path,title]=k.split('|');return entry(dir+path,title)})}
}
const groups=[
 section('总览','',['index|文档首页','CHANGELOG|版本与兼容性'],false),
 section('产品设计','product/',['index|产品范围','M1/index','M1/user-stories/index|用户故事','M1/user-stories/requirements|需求与改造范围','M2/index','M3/index'],false),
 section('M1 用户故事','product/M1/user-stories/',Array.from({length:8},(_,i)=>'US-0'+(i+1))),
 section('系统架构','architecture/',['index|总体架构','M1','dios/index','diagent/index','non1/index','integration/index'],false),
 section('开发者手册','developer/',['index|接入方式','agentic-native/index','dios/index','diagent/index','non1/index','examples/index'],false),
 section('应用改造','developer/agentic-native/',['new','adapt','parity','handover','direct','extend']),
 section('服务配置与调用','developer/',['dios/connect','dios/operate','dios/launch','dios/directory','dios/admission','diagent/text']),
 section('装箱案例','developer/examples/',['materials','planning','updates','material','page']),
 section('工程规范','engineering/',['index|工程流程概述','workflow/g0-product','workflow/g1-design','workflow/g2-planning','workflow/g2-delivery','workflow/acceptance','workflow/g3-release']),
 section('质量与变更控制','engineering/',['standards/quality-gates','standards/documentation','standards/traceability','review/independent-review','review/defect-escape','contribution/pull-requests','contribution/upstream-feedback']),
 section('工程证据','evidence/',['index|证据索引','M1/G2.1/index','M1/G2.1/business','M1/G2.1/platform','M1/G2.2/index','M1/G2.2/business','M1/G2.2/platform','M1/G2.2/agent','M1/G2.2/changes'])
]
for(const k in titles) if(!links.has(k))throw Error('Unlisted chapter: '+k)
export default defineConfig({
 title:'DiOS · DiAgent · No.N1',lang:'zh-CN',description:'产品设计、软件架构、开发接入与验证证据',
 base:'/DiOS-Agent-NoN1-Guide/',srcDir:'.site',lastUpdated:false,
 markdown:{anchor:{slugify:slug},image:{lazyLoading:true}},
 themeConfig:{
  nav:[['产品','product'],['架构','architecture'],['开发','developer'],['工程','engineering'],['证据','evidence']].map(([text,dir])=>({text,link:'/'+dir+'/',activeMatch:'^/'+dir+'/'})),
  sidebar:groups,outline:{label:'本页目录',level:[2,3]},docFooter:{prev:'上一节',next:'下一节'},
  sidebarMenuLabel:'目录',returnToTopLabel:'返回顶部',darkModeSwitchLabel:'外观',
  socialLinks:[{icon:'github',link:'https://github.com/wwkdash01/DiOS-Agent-NoN1-Guide'}],
  search:{provider:'local',options:{
   miniSearch:{options:{tokenize:(s:string)=>s.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff](?=[\u3400-\u9fff])|[\u3400-\u9fff]/g)||[]},searchOptions:{combineWith:'AND',prefix:true,fuzzy:false}},
   translations:{button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},modal:{displayDetails:'显示详情',resetButtonTitle:'清除',backButtonTitle:'返回',noResultsText:'没有符合条件的文档',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}}
  }}
 }
})
