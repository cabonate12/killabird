import React,{useState} from 'react'
import {ArrowUpRight,Download} from 'lucide-react'
import {accounts,review,rows,byId,byActor,calls,callList,num,textOf,photos,label,distinct,big,date,toneColors} from './model'
import './research.css'
const {topics,aliases,trace,prior,high,multi,reposts}=review
const pool=Object.values(accounts),known=pool.filter(a=>a.followers!=null)
const badges={1000:'千粉',2000:'2 千粉',5000:'5 千粉',10000:'万粉',20000:'2 万粉',50000:'5 万粉',100000:'10 万粉'}
export function Threshold({limit,change}){
 return <label className="threshold4">V <select aria-label="影响力标记门槛" value={limit} onChange={e=>change(+e.target.value)}>{Object.entries(badges).map(([k,v])=><option key={k} value={k}>{v}以上</option>)}</select></label>
}
function Choices({options,value,set}){
 return <div className="choices4">{options.map((s,i)=><button key={i} aria-pressed={value===i} onClick={()=>set(i)}>{s}</button>)}</div>
}
function Row({r,tag,seek}){
 return <button className="line4" onClick={()=>seek(r)}>
 <span><time>{date(r.minute)}　{r.time}</time><i style={{color:toneColors[r.signal]}}>{tag||r.kind}</i>　{label(r)} <ArrowUpRight/></span><p>{textOf(r)}</p></button>
}
function Trail({seek}){
 const [index,pick]=useState(0),[active,show]=useState(5)
 const s=trace[index],x=s.records[active],a=x.file?[x.file]:x.album?.map(t=>t.file)||[]
 const chain=index===0,imgs=chain&&active===5
 return <>
 <Choices options={trace.map(t=>t.title)} value={index} set={i=>{pick(i);show(i===0?5:i===1?2:0)}}/>
 <div className="split4"><div className="tree4">
 {s.records.map((r,i)=><button key={r.id} onClick={()=>show(i)} aria-pressed={i===active} className={r.parent===x.id||x.parent===r.id?'near4':''}><time>{r.time}</time><span><i>{r.author}</i> {r.note}</span></button>)}
 </div>
 <div className="evidence4">
 <h3>{['同一个人，两个根帖','谁在引文外点名？','“站厉娜”要连着上文读','大号发帖前已有提及'][index]}</h3>
 <p>{s.intro}</p>
 {imgs&&<div className="compare4">{[['0918.jpg','09:18 · 夜景'],['5375991044379785-1.jpg','11:40 · 拼图'],['group.jpg','14:29 · 日景']].map(([f,c])=><a key={f} href={'./'+f} target="_blank" rel="noreferrer"><img loading="lazy" decoding="async" src={'./'+f} alt={c}/>{c} ↗</a>)}</div>}
 {imgs&&<p>夜景照出现在 11:12、11:40 的拼图上部。17:57 号召铺的是日景照。相同画面无法确定传递路径。</p>}
 {!imgs&&a.length>0&&<div className="compare4">{a.map((f,i)=><a key={f} href={'./'+f} target="_blank" rel="noreferrer"><img loading="lazy" decoding="async" src={'./'+f} alt={'附件 '+(i+1)}/>原图 {i+1} ↗</a>)}</div>}
 <div className="pointer4"><b>{x.time}　{x.author}</b><p>{x.note}</p>
 <code>记录　{x.id}<br/>所属微博　{x.root}<br/>直接上级　{x.parent||'未单列'}<br/>SHA-256　{x.sha.slice(0,18)}…</code>
 {byId.has(x.id)?<button onClick={()=>seek(byId.get(x.id))}>{x.id==='5375957252702964'?'核对编辑史':'回放原文'} ↗</button>:<a target="_blank" rel="noreferrer" href={'https://m.weibo.cn/detail/'+(x.id===x.root||!['5376051858378567','5376052182124560','5375835079181185'].includes(x.id)?x.id:x.root)}>微博原载体 ↗</a>}</div>
 {index===3&&<p><a target="_blank" rel="noreferrer" href="https://www.douban.com/group/topic/508714034/?_spm_id=Mjg5MzI2MDE0">豆瓣「后会友期」组 ↗</a>　12.14 20:46:35 已讨论许飞的回应。暂未找到这里率先发布拼图的原帖。</p>}
 </div></div></>
}
const order=['声称','要求审查','质问','暗示','引述','反驳','待定']
function Topics({seek}){
 const [k,choose]=useState(0),[role,set]=useState('全部')
 const t=topics[k],ids=Object.keys(t.entries),active=ids.filter(i=>['声称','质问','暗示'].includes(t.entries[i]))
 const actors=distinct(active.map(i=>byId.get(i)))
 return <div className="split4"><div>
 <Choices options={topics.map(t=>t.label)} value={k} set={i=>{choose(i);set('全部')}}/>
 <h3>{t.title}</h3><p>{t.summary}</p>
 <div className="number4">{actors} <small>账号</small>　{active.length} <small>条声称、质问或暗示</small></div>
 <p>同一条可涉及多项。引述、反驳和待定不计入上方数字。这里统计传播，不据此判断真伪。</p>
 <details><summary>{Object.keys(multi).length} 个账号谈到多项说法</summary>{Object.entries(multi).sort((a,b)=>b[1].length-a[1].length).map(([a,l])=><p key={a}>#{a}　{l.length} 项　{l.join(' / ')}</p>)}</details>
 </div><div><div className="choices4">{['全部',...order].map(v=>{
 const n=ids.filter(i=>v==='全部'||t.entries[i]===v).length
 return n?<button key={v} aria-pressed={v===role} onClick={()=>set(v)}>{v} {n}</button>:null
 })}</div>
 <div className="scroll4">{ids.filter(i=>role==='全部'||role===t.entries[i]).map(i=><Row key={i} r={byId.get(i)} tag={t.entries[i]} seek={seek}/>)}</div></div></div>
}
const aliasCount=k=>new Set(aliases.flatMap(a=>Object.keys(a.entries).filter(i=>[k,'双方'].includes(a.entries[i])&&a.term!=='续飞'))).size
function Epithet({seek}){
 const [k,pick]=useState(0),a=aliases[k]
 return <div className="split4"><div><div className="number4">{aliasCount("本人")} <small>条针对本人</small>　{aliasCount("粉丝")} <small>条针对粉丝</small></div><p>两类可重叠。每个称呼按记录去重。点词看语境，括号内含转引和反例。</p>
 <Choices options={aliases.map(x=>x.term+' ('+Object.keys(x.entries).length+')')} value={k} set={pick}/>
 <p>“狒狒”有时作粉丝的定语。“老许飞”也见于声援。“飞舞”另见 12 月 12 日的转发，未计入主样本。“续飞”在抵制语境出现，可能是谐写。</p>
 </div><div><h3>{a.term}</h3>
 <p>{Object.keys(a.entries).length} 条 · {distinct(Object.keys(a.entries).map(i=>byId.get(i)))} 个账号　“双方”指同时提及许飞与粉丝。</p>
 <div className="scroll4">{Object.entries(a.entries).map(([id,t])=><Row key={id} r={byId.get(id)} tag={t} seek={seek}/>)}</div></div></div>
}
const nameFor=a=>byActor.get(a).find(r=>r.name)?.name||'账号 '+a
const incoming=new Map()
for(const r of rows)if(r.kind==='转发')incoming.set(r.root,(incoming.get(r.root)||0)+1)
function Reach({limit,change,seek}){
 const [selected,set]=useState(3),[view,switchView]=useState(0)
 const large=known.filter(a=>big(a,limit)).sort((a,b)=>b.followers-a.followers)
 const ids=view===0?large.map(a=>a.account):view===1?[...new Set(callList.map(r=>r.account))]:high.map(ls=>byId.get(ls[0]).account)
 const a=ids.includes(selected)?selected:ids[0],u=accounts[a],sample=prior[a]
 const items=who=>byActor.get(who).filter(r=>view===0|| (view===1?r.role==='call':r.kind==='转发'))
 const top=items(a)
 return <>
 <div className="reach4"><Choices options={['大号 '+large.length,'号召者 '+distinct(callList),'高频转发 '+high.length]} value={view} set={i=>{switchView(i);set(i===0?3:null)}}/><Threshold {...{limit,change}}/></div>
 <div className="split4"><div>
 <p>{[known.length+' 个账号有粉丝数，另 '+num(pool.length-known.length)+' 个未取得。V 表示平台认证或达到所选粉丝门槛。',callList.length+' 条明确面向他人的号召，含支援、扩散、举报等不同方向。',reposts.posts+' 条微博转发来自 '+reposts.actors+' 个账号，涉及 '+reposts.roots+' 个原帖。这里列出转发至少 3 次的账号。'][view]}</p>
 <div className="scroll4">{ids.map(n=>{
 const list=items(n),u=accounts[n],known=u.followers!=null
 return <button className="who4" key={n} aria-pressed={a===n} onClick={()=>set(n)}><span>{(u.verified||big(u,limit))&&<i>V </i>}{nameFor(n)}</span><small>{view===2?new Set(list.map(r=>r.root)).size+' 根帖':known?num(u.followers)+' 粉丝':'粉丝数未取'}</small><b>{list.length} 条</b></button>
 })}</div></div>
 <div><h3>{nameFor(a)}　{u.verified==='red'?'红 V':u.verified?'认证':''}</h3>
 {view===0&&a===3&&<p>11:40 独立发五图。标题只写“许飞的高质量朋友圈”，没有列出先前的讨论来源。</p>}
 {view===0&&a===2&&<p>11:12 发两张图。随后提问和两个相反的选项均出自同一账号。</p>}
 {view===2&&a===1805&&<p>六次转发都在凡士林同一根帖下。不能当作六次独立指控。</p>}
 {view===2&&a===1373&&<p>125 秒内，将同一段复合指控转到四个不同的根帖下。</p>}
 {sample&&<details><summary>前 30 天　{sample.count} 条相关自写摘文{sample.examples.length?' · '+sample.examples.length+' 条含“狒狒”':''}</summary>
 <p>11.14–12.13 检索 {sample.search.join('、')}，只取结果首页未编辑的本人文字，按帖子去重。</p>
 {sample.examples.map(x=><p key={x.sha}><a href={'https://m.weibo.cn/detail/'+x.post} rel="noreferrer" target="_blank">{x.date} ↗</a>　{x.text}</p>)}
 {u.history.map(h=><p key={h.sha}>{h.date}　{h.fragment}</p>)}
 </details>}
 <div className="scroll4">{top.map(r=><div key={r.id}><Row r={r} seek={seek} tag={calls[r.id]?'号召':r.kind}/>{incoming.has(r.id)&&<p>样本内被转发 {incoming.get(r.id)} 次　{r.snapshotStats?.reposts_count!=null?'平台快照 '+r.snapshotStats.reposts_count+' 次':''}</p>}</div>)}</div>
 </div></div></>
}
function Compare({seek}){
 const [ix,pick]=useState(3),entry=review.compare[ix]
 return <div className="split4"><div><h3>谁先提到政治立场？</h3>
 <p>按北京时间分开看作者、发言对象和措辞。12 月 9 日的两条微博有直接转发关系。</p>
 <div className="tree4">{review.compare.map((x,i)=><button key={x.id} aria-pressed={ix===i} onClick={()=>pick(i)}><time>{x.time}</time><span>{x.label}</span></button>)}</div>
 <p>已查样本未发现许飞本人或后援会发布上述指控。不能把对经纪人的影射直接归为针对厉娜本人的指控。</p>
 </div><div><h3>{entry.label}</h3><p>{entry.note}</p>
 <div className="compare4">{entry.images.map((m,i)=><a href={'./'+m.file} target="_blank" rel="noreferrer" key={m.file}><img loading="lazy" decoding="async" src={'./'+m.file} alt={entry.label}/>附件 {i+1} ↗</a>)}</div>
 <a href={'https://m.weibo.cn/detail/'+entry.id} target="_blank" rel="noreferrer">{entry.time} · 微博载体 ↗</a>
 <p>12 月 14 日春晚视频下，第二条是对第一条的直接回复。</p>
 {['6b1fdeba0000000034016bc0','6b1fdfa6000000002c02412b'].map(i=><Row key={i} r={byId.get(i)} seek={seek}/>)}
 </div></div>
}
export function Research({seek,limit,change}){
 const [tab,set]=useState(0),View=[Trail,Topics,Epithet,Reach,Compare][tab]
 return <section className="research4" id="research">
 <div className="rhead4"><h2>沿原帖追溯</h2><a download href="./review.json"><Download/> 下载索引</a></div>
 <div className="rtabs4"><Choices options={['转发链','说法与反驳','称呼','大号与号召','先后核对']} value={tab} set={set}/></div>
 <View {...{limit,change,seek}}/>
 <div className="rfoot4">前情另列 · 主样本 {num(rows.length)} 条　<a href="#top">分钟回放 ↓</a></div>
 </section>
}
