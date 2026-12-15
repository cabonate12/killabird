import React,{useState,useEffect,useRef} from 'react'
import {ArrowDown,ArrowUpRight,ChevronLeft,ChevronRight,Download,FileSearch,Pause,Play,Film,X} from 'lucide-react'
import {byId,clock,date,textOf,platforms,lanes,analysis,distinct} from './model'
import './brief.css'

const {groups,pairs,before,images}=analysis
const id=i=>byId.get(i)
const brand='5376085955185294',call='5376086973356561',thread='5376096477647437'
const top=groups.flatMap(g=>g.ids)
const proofs=[
 [...before,brand],
 ['5376033643302024',brand,call,'5376087437872130','5376087707617436','5376089472892944','5376090190647107'],
 ['5376087655974780','5376092891513899','5376096333728170'],
 ['5376087464086614',thread,'5376103238605086','5376103344506869'],
 ['5376097774731284','5376101209868920','5376101608063128','5376101949904049','5376105643247340','5376170092660688','5376329245788482'],
 top,
 [...new Set(pairs.flatMap(p=>p.pairs.flatMap(([i,j])=>[i,j])))]
]
const slides=[
 ['17:16','同文出现','铺图号召之前，春晚评论区发生了什么？','两个账号各发了三次“惊喜同台”。首条比微博上要求向许飞评论区发图的留言早 40 分 50 秒。','小红书 · 春晚探班视频  /  微博 · 凡士林评论区'],
 ['17:57','两次号召','4 分 03 秒，两次公开号召','两位作者，未见直接转发或回复。第一条指定了合照，第二条没附图。','微博 · 凡士林评论区  /  厉娜超话'],
 ['18:04','图片复用','两张图汇入一条天猫话题帖','同一账号发过的评论图和微博图，在 18:38 的微博里一同出现。','微博 · 天猫话题帖  /  附件字节核对'],
 ['18:39','语气与对象','25 秒，两种号召','厉娜超话里，发帖者先说要“还回去”，随后在自己的帖下连发两条评论。','微博 · 厉娜超话  /  原帖全文及作者跟评'],
 ['18:44','不同诉求','有人召集支援，也有人劝停','当晚有人支援、劝停。次日上午，也有人喊话许飞粉丝挖对方的黑料。','微博 · 两边超话与其他公开发言'],
 ['分布','重复与集中','同一句话，多少账号在发？','春晚探班视频下，重复最多的四组文案，既有审查要求，也有声援。','小红书 · 春晚探班视频  /  1,851 条可见评论'],
 ['交集','账号重合','哪些文案由同一批账号发过？','两组对照各有 7 个账号发过两种文案，其中各有 4 个账号发帖间隔在 10 分钟内。','小红书 · 春晚探班视频  /  四组文案两两对照']
]
const accents=['#87f2cd','#ffc477','#93ccff','#ffad89','#b4c5ff','#86e7e7','#91d3ff']
const labels=['同台话术','要求审查','期待许飞演唱','维护军人名誉']
const tidyTime=r=>date(r.minute)+' '+r.time
const fmt=n=>('0'+n).slice(-2)
function Before({see}){
 const data=before.map(id),actors=[...new Set(data.map(x=>x.account))]
 const left=56,right=293,scale=t=>left+(right-left)*(t-17*3600-900)/(id(brand).sec-17*3600-900)
 return <div className="echo">
 <button className="quoted" onClick={()=>see(before[0])}>“飞飞和好朋友邱晨惊喜同台…”</button>
 <svg viewBox="0 0 320 134" aria-label="每点一条评论，两行分别记录两个账号">
 {[0,1].map(i=><g key={i} transform={'translate(0,'+(47+i*36)+')'}>
 <text x="0" y="4" fontSize="11" fill="#bfd0d6">账号 {i?'B':'A'}</text>
 <path d="M49 0 H293" stroke="#465762"/>
 {data.filter(r=>r.account===actors[i]).map(r=><g key={r.id} className="hit" onClick={()=>see(r.id)}><title>{r.time}</title><circle cx={scale(r.sec)} cy={0} r={9} fill="transparent"/><circle cx={scale(r.sec)} cy={0} r={3.65} stroke="#101c26" fill="var(--a)"/></g>)}</g>)}
 <g fontSize="10.5" fill="#9caebc">{[15,30,45].map(t=><text key={t} x={scale(61200+t*60)} textAnchor="middle" y={111}>17:{t}</text>)}</g>
 <path d="M293 28 V96" stroke="#ffc477" strokeDasharray="3 3"/><path d="M293 19l6 6 -6 6 -6 -6Z" fill="#ffc477"/>
 <text x="310" y="12" textAnchor="end" fontSize="11" fill="#ffc477">17:57　微博号召</text>
 <text x="59" y="29" fill="var(--a)" fontSize="11">17:16:27</text>
 <text x="2" y="132" fontSize="10.5" fill="#9caebc">每点一条评论 · 去除标点、表情和提及后文字一致</text>
 </svg></div>
}
function quoteTokens(s){
 return s.split(/(铺平许飞评论区|可以铺qc那条了|还回去|该退的退|积极铺设|支援一下吧|组织一下|多多扩散|不要去讨论)/).map((v,i)=>i%2?<mark key={i}>{v}</mark>:v)
}
const lines={
 1:[
 [brand,'凡士林评论区','各位路过的记得以后把这张图铺平许飞评论区'],
 [call,'厉娜超话','可以铺qc那条了水果们'],
 ['5376087437872130','评论追问','哪里？'],
 ['5376087707617436','超话发帖人回复','天🐱']],
 3:[
 [thread,'原帖末段','攻击有时候是最好的防守，大家积极维权，别人怎么伤害我们的我们也要还回去！'],
 ['5376103238605086','跟评一 · 品牌','大家该退的退，该维权的维权！'],
 ['5376103344506869','跟评二 · 艺人','至于狒狒，大家积极铺设她自己做的亏心事！']],
 4:[
 ['5376097774731284','许飞超话 · 支援','商务和春晚评论区支援一下吧！'],
 ['5376105643247340','厉娜超话 · 好评','我会发个模版大家多多扩散，净化小雪的评论区'],
 ['5376170092660688','厉娜超话 · 劝停','大家不要去讨论对面zzlc的问题哈'],
 ['5376329245788482','向许飞粉丝喊话','别自证，直接挖对方的黑料']]
}
function Quotes({page,see}){
 return <div className="say">{lines[page].map(([i,tag,s],j)=><button key={i} data-record={i} onClick={()=>see(i)}>
 <div><time>{id(i).minute>=1440?'次日 ':''}{id(i).time}</time><span>{tag}</span></div><q>{quoteTokens(s)}</q>
 </button>)}</div>
}
function Images({see}){
 return <div className="merger">
 <div className="twins">{[images[1],images[0]].map((g,j)=>{
 const x=id(g.ids[0])
 return <button key={x.id} onClick={()=>see(x.id)}><time>{x.time}</time><b>{j?'「同台」话题配图':'号召帖下的评论图'}</b><code>{g.sha.slice(0,12)}</code></button>
 })}</div>
 <svg viewBox="0 0 320 60" aria-hidden="true"><path d="M77 0V10C77 32 242 28 242 51V60M242 0V10C242 32 77 28 77 51V60" fill="none" stroke="var(--a)" strokeWidth="1.6"/><circle cx="77" cy="57" r="3" fill="var(--a)"/><circle cx="242" cy="57" r="3" fill="var(--a)"/></svg>
 <button className="joined" onClick={()=>see(images[0].ids[1])}>
 <div>{images.map(g=><code key={g.sha}>图{g.position}　{g.sha.slice(0,12)}</code>)}</div>
 <time>18:38:32</time><b>「许飞 天猫」话题帖</b></button>
 <small>同一短码代表同一张图。两组文件均核对了完整 SHA-256。</small>
 </div>
}
function Density({see}){
 return <div className="density">
 <div className="topLabel"><span>文案摘意</span><span>账号数 / 条数</span></div>
 {groups.map((g,j)=>{
   const bars=Array(85).fill(0)
   for(const i of g.ids)bars[Math.floor((id(i).minute-17*60)/15)]++
   return <button key={j} onClick={()=>see(g.seed,g.ids)}>
   <div><b>{labels[j]}</b><span><strong>{g.authors}</strong> / {g.ids.length}</span></div>
   <svg viewBox="0 0 340 30" preserveAspectRatio="none">
   <path stroke="#344658" d="M0 29H340"/><path stroke="#6a8294" strokeDasharray="2 2" d="M112 0V30"/>
   {bars.map((n,k)=>n?<rect key={k} fill="var(--a)" x={k*4} width={3} y={29-28*n/peak} height={28*n/peak}><title>{clock(1020+15*k)}　{n} 条</title></rect>:null)}
   </svg></button>
 })}
 <div className="scale4"><span>14 日 17:00</span><span>15 日 00:00</span><span>14:15</span></div>
 <small>每柱 15 分钟，纵轴相同。去除表情、标点等后按同文统计。</small>
 </div>
}
const peak=Math.max(...groups.flatMap(g=>Object.values(g.ids.reduce((d,i)=>{const k=Math.floor(id(i).minute/15);d[k]=(d[k]||0)+1;return d},{}))))
function Overlap({see}){
 return <div className="overlap">
 {[pairs[0],pairs[5]].map((p,j)=>{
   const a=new Map()
   for(const [i,k,gap] of p.pairs){const n=id(i).account;if(!a.has(n)||gap<a.get(n).gap)a.set(n,{gap,i,k})}
   return <div key={j}><b>{labels[j*2]} ＋ {labels[j*2+1]}</b>
   <div>{[...a.values()].sort((a,b)=>a.gap-b.gap).map(({gap,i,k})=><button key={i} onClick={()=>see(i,[i,k])}>
   <i className={gap<=600?'shortGap':''}/><span>{gap<60?gap+'秒':Math.floor(gap/60)+'′'+fmt(gap%60)+'″'}</span></button>)}</div></div>
 })}
 <small>每点一个账号，标注两种发言的最短间隔。实心点表示间隔在 10 分钟内。</small>
 </div>
}
const foot=[
 '文案在先。谁最先拟写，尚无定论。',
 '“天🐱”指向天猫，未指定哪条帖子。',
 '这是一条带天猫话题的独立微博。',
 '据同一作者 18:03 的话题和用语，“狒狒”在这里指许飞。',
 '“小雪”指厉娜，“zzlc”指政治立场。',
 '“审查合作艺人”这句没有点名对象。',
 '重合能说明重复参与，无法认定统一指挥。'
]
export function Card({page,see}){
 const s=slides[page],View=[Before,Quotes,Images,Quotes,Quotes,Density,Overlap][page]
 return <article data-ids={proofs[page].join(",")} className={'brief-card page-'+page} style={{'--a':accents[page]}}>
 <div className="card-top"><span><i/> 杀死一只歌唱的飞鸟</span><span>{page<4?'2026.12.14':'2026.12.14–15'}　 /　{fmt(page+1)} · 07</span></div>
 <div className="card-grid">
 <div className="intro4"><h2>{s[2]}</h2><p>{s[3]}</p></div>
 <div className="drawing"><View page={page} see={see}/></div>
 <div className="limit4">{foot[page]}</div>
 </div>
 <div className="credit4"><span>{s[4]}</span><span>北京时间</span></div>
 </article>
}
export function Brief({detail,seek,showAll,section}){
 const [page,set]=useState(0),[playing,play]=useState(false),[speed,pace]=useState(1),[ids,list]=useState(null),[cap,more]=useState(24)
 const dialog=useRef(),root=useRef()
 const change=n=>{play(false);set(n)}
 function see(i,items){play(false);if(!items){detail(id(i));return}
   list([...items].sort((a,b)=>id(a).sec-id(b).sec));more(24);dialog.current.showModal();dialog.current.scrollTop=0}
 useEffect(()=>{
  if(!playing)return
  const t=setTimeout(()=>page===6?play(false):set(page+1),10000/speed)
  return ()=>clearTimeout(t)
 },[playing,page,speed])
 useEffect(()=>{
  const fn=e=>{
   if(!root.current.offsetHeight||root.current.getBoundingClientRect().top>innerHeight/2||document.querySelector('dialog[open]')||e.target.closest('input,select,button,a')||root.current.getBoundingClientRect().bottom<innerHeight/2)return
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change(Math.min(6,Math.max(0,page+(e.key==='ArrowRight'?1:-1))))}
  }
  window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)
 },[page])
 return <div className="brief" ref={root} id="brief">
 <div className="br-nav">
 <strong className="br-name">七张图卡</strong>
 <button onClick={()=>{play(false);showAll()}}>全量时间线 <ArrowDown/></button>
 <a download href={'./cards/'+fmt(page+1)+'.png'}><Download/> 存图</a>
 <a href="#exhibits" onClick={()=>{play(false);section(6)}}><Film/> 短片</a><a href="#gallery" onClick={()=>{play(false);section(0)}}>截图</a><a className="trace-link" href="#research" onClick={()=>play(false)}>溯源 ↓</a></div>
 <div className="br-main">
 <div className="br-steps">{slides.map(([time,title],i)=><button key={i} onClick={()=>change(i)} aria-pressed={i===page}><time>{time}</time>{title}</button>)}</div>
 <div className="panel4"><Card key={page} page={page} see={see}/>
 <div className="br-controls">
 <button aria-label="上一页证据" disabled={!page} onClick={()=>change(page-1)}><ChevronLeft/></button>
 <button className="br-play" onClick={()=>{if(!playing&&page===6)set(0);play(!playing)}}>{playing?<Pause/>:<Play fill="currentColor"/>}{playing?' 暂停':' 播放'}</button>
 <button aria-label="下一页证据" disabled={page===6} onClick={()=>change(page+1)}><ChevronRight/></button>
 <select aria-label="证据播放速度" value={speed} onChange={e=>pace(+e.target.value)}>{[.5,1,1.5,2].map(v=><option key={v} value={v}>{v}×</option>)}</select>
 <div className="pager4">{slides.map((s,i)=><button key={i} aria-label={s[1]} aria-pressed={i===page} onClick={()=>change(i)}><i style={{animationDuration:10000/speed+'ms'}} className={playing&&i===page?'moving':''}/></button>)}</div>
 <button className="verify4" onClick={()=>see(null,proofs[page])}><FileSearch/> 查原文</button>
 </div></div></div>
 <dialog ref={dialog} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
 {ids&&<div className="modalInner"><div className="modalHead">原文 · {ids.length} 条 / {distinct(ids.map(id))} 个账号<button aria-label="关闭原文" onClick={()=>dialog.current.close()}><X/></button></div>
 {page>=5&&<p className="method4">{analysis.method}</p>}
 {page===5&&<div className="peak4"><b>各组十分钟峰值</b>{groups.map((g,i)=><button key={g.seed} onClick={()=>{list(g.peak.ids);more(24)}}><span>{labels[i]}　{tidyTime(id(g.peak.ids[0]))}</span><span>{g.peak.accounts} 账号 / {g.peak.ids.length} 条 ↗</span></button>)}</div>}
 {ids.slice(0,cap).map(i=>{const r=id(i);return <button key={i} className="original4" onClick={()=>{dialog.current.close();detail(r)}}><small>{tidyTime(r)}　{platforms[r.platform]} · {lanes[r.lane]}　#{r.account} <ArrowUpRight/></small><p>{textOf(r)}</p></button>})}
 {cap<ids.length&&<button onClick={()=>more(cap+36)}>继续查看 ↓</button>}</div>}
 </dialog>
 </div>
}
export function Reading({x,go}){
 const r=x.reading
 return r?<div className="reading4"><b>{r.tone}　·　{r.subject}</b><p>{r.reason}</p>{r.refs.map(i=><button key={i} onClick={()=>go(id(i))}>{id(i).time} <ArrowUpRight/></button>)}</div>:null
}
