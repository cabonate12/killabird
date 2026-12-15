import React,{useState,useEffect,useRef,useMemo} from 'react'
import {createRoot} from 'react-dom/client'
import * as Toggle from '@radix-ui/react-toggle-group'
import {Play,Pause,Maximize2,Minimize2,ChevronLeft,ChevronRight,ArrowUpRight,Download,ArrowRight,X,Search,Focus,ZoomIn,Clock3,Info,FileText} from 'lucide-react'
import {rows,lanes,platforms,start,end,num,clock,date,bins,byId,byActor,children,chapters,stops,photos,label,getTitle,localTime,distinct,primary,textOf} from './model'
import {Research,Threshold} from './Research'
import {big,toneNames,toneColors} from './model'
import {Exhibits,carriers} from './Exhibits'
import cues from './cues.json'
const qp=new URLSearchParams(location.search)
import {Field} from './plot'
import {Stack} from './Stack'
import {accounts,sideName,sideColors,roleName,symbols,groups,related,callList,calls,sample,directRows,direct,colorOf} from './model'
import {Route,SkipForward,ChevronDown as Down} from 'lucide-react'
import './style.css'
import './v3.css'
import {Brief,Card,Reading} from './Brief'

import proofs from './frameProofs.json'
import {Cover,Chapters,Appendix,DataEnd} from './Flight'
const keyMoment=new Map(stops.map(d=>[d.x.id,d]))
const toWeb=x=>x.platform===1?'https://www.xiaohongshu.com/explore/'+x.root:x.platform===2?'https://www.douyin.com/video/'+x.root:'https://m.weibo.cn/detail/'+(['回复','评论'].includes(x.kind)?x.root:x.id)
function Select({value,set,items,description}){
 return <Toggle.Root aria-label={description} type="single" className="seg" value={String(value)} onValueChange={v=>v&&set(v)}>{items.map(([v,t])=><Toggle.Item key={v} value={String(v)}>{t}</Toggle.Item>)}</Toggle.Root>
}
function InfoLine({x}){
 return <div className="who"><time>{x.time}</time><strong>{label(x)}</strong><span>{platforms[x.platform]} · {x.kind}</span></div>
}
function LinkedText({x}){
 const t=textOf(x),i=t.indexOf('//@')
 return <>{i<0?t:<>{t.slice(0,i)}<span className="quote">{t.slice(i)}</span></>}</>
}
function Details({x,go,openImage}){
 const parent=byId.get(x.parent),picture=photos[x.id]||(proofs[x.id]&&[proofs[x.id].file,proofs[x.id].type]),replies=children.get(x.id)||[]
 return <article className="detail">
 <div className="line"><span className="source" style={{color:'#a2f6dc'}}>{date(x.minute)}　{getTitle(x)}</span><button className="plain" onClick={()=>go(x)}><Focus/> 定位</button></div>
 <InfoLine x={x}/><p><LinkedText x={x}/></p><Reading x={x} go={go}/>
 {picture&&<button className="evidence" onClick={()=>openImage(picture)}><img loading="lazy" decoding="async" src={'./'+picture[0]} alt={picture[1]}/><span>{picture[1]} <ZoomIn/></span></button>}
 {parent&&<><h4>{x.via==='所属评论串'?'同一评论串的主评':'上级记录'}</h4><Compact x={parent} click={go}/></>}
 {replies.length>0&&<><h4>收录的下级记录 · {replies.length}</h4><div className="scrollList">{replies.map(v=><Compact key={v.id} x={v} click={go}/>)}</div></>}
 <AccountInfo x={x}/>
 <dl>{[['时间',date(x.minute)+' '+x.time+' · 北京时间（精确到'+x.precision+'）'],['记录 ID',x.id],['上级 ID',x.parent||'—'],['关联依据',({'params_direct_endpoint':'原帖评论接口','embedded_status.id':'评论内嵌的原帖','rootid_to_parent':'评论串回溯'})[x.via]||x.via],['原档 SHA-256',x.sha]].map(([k,v])=><React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
 <a href="./versions.html">编辑记录 <ArrowUpRight/></a>　　 <a target="_blank" rel="noreferrer" href={toWeb(x)}>打开平台{['评论','回复'].includes(x.kind)?'原帖':'记录'} <ArrowUpRight/></a>
 </article>
}
function Compact({x,click,active}){
 return <button className={'compact '+(active?'selected':'')} onClick={()=>click(x)}>
 <div><i style={{background:colorOf(accounts[x.account])}}/>{date(x.minute)}　{x.time}　{label(x)}　{platforms[x.platform]} · {x.kind}</div>
 <span>{textOf(x)}</span></button>
}
function Photo({pair,close}){
 const [zoom,set]=useState(false)
 return <div className="photo"><button onClick={()=>set(!zoom)} className={zoom?'enlarge':''}><img src={'./'+pair[0]} alt={pair[1]}/></button><div>{pair[1]}　·　点击图片{zoom?'还原':'放大'}</div></div>
}
function Choose({m,pick}){
 const [d,D]=useState(Math.floor(m/1440)),[t,T]=useState(clock(m))
 const n=d*1440+Number(t.slice(0,2))*60+Number(t.slice(3,5)),valid=t&&n>=start&&n<=end
 return <form onSubmit={e=>{e.preventDefault();if(valid)pick(n)}}><Select value={d} set={v=>D(+v)} items={[[0,'12 月 14 日'],[1,'12 月 15 日']]} description="日期"/>
 <input type="time" aria-label="时分" required value={t} onChange={e=>T(e.target.value)}/><p>{valid?bins[n].list.length+' 条记录':'可选范围 '+localTime(start)+' 至 '+localTime(end)}</p><button className="play" disabled={!valid}>定位 <ArrowRight/></button></form>
}
const spreads=[
 ['同一画面，三种用法','合照先作为拼图中的一部分出现。到了品牌评论区，人们开始用它追问立场。17:57 的回复直接指向这张照片。','photo.png','查看各版本对照',[
 ['5375984100708359','交友讨论','双图里嵌着一张四人合照。约 28 分钟后，乐子人也的帖子出现同一画面。相同构图无法说明是谁最先制作。'],
 ['5376033643302024','追问品牌','照片被单独贴在凡士林 12 月 10 日的旧微博下。15:44 的原生转发里，短链仍指向这条主评。'],
 ['5376085955185294','指定评论区','回复里的“这张图”有明确的上级评论。四分钟后另一账号发起的超话号召没有附图。']]],
 ['相隔十秒的两条微博','18:01 的两条记录靠得很近，发帖账号、附图和文字却不同。把它们拆开，才能看清哪些联系有直接证据。','5376086932197264-2.jpg','18:01:10 的第二张配图',[
 ['5376086932197264','拼图发布','第一张为合照，第二张将带有“党的生日”话题的微博和另一侧聊天截屏并置。'],
 ['5376086973356561','超话号召','另一账号写“可以铺qc那条了水果们”。这条没有配图，也没有给出具体原帖链接。'],
 ['5376087707617436','同一账号补充','在有人询问去处后，超话发帖人回复“天🐱”。此前小红书天猫预热帖下已有人追问品牌立场。']]],
 ['一句话，读完上下文','在没有点名的留言下，有人明确要求审查另一方。同一组关键词也会出现在对象完全不同的评论里。',null,'',[
 ['6b204149000000003a031797','未点名的主评','在春晚探班视频下，有人写“恳请严格审查合作艺人”。'],
 ['6b207d79000000002d003a3f','回复中才有名字','四小时后，另一账号在这条主评下写“严查厉娜和她经纪人”。'],
 ['5376296708473600','劝阻也要读下半句','许飞超话里有人说不要吵架，接着提议举报拉黑。劝退争吵和停止行动是两回事。']]]
]
function Story({seek,openImage}){
 const [n,N]=useState(0),[title,intro,file,cap,stages]=spreads[n]
 return <section id="story"><div className="kicker">证据阅读　/　0{n+1} — 03</div>
 <div className="storyHead"><h2>{title}</h2><Select value={n} set={v=>N(+v)} items={[[0,'合照'],[1,'拼图'],[2,'评论串']]} description="选择证据"/></div>
 <div className="spread"><div className="figure">
 {file?<button onClick={()=>openImage([file,cap])}><img loading="lazy" decoding="async" alt={cap} src={'./'+file}/><small>{cap} <ZoomIn/></small></button>:stages.slice(0,2).map(([id,t])=><blockquote key={id}><small>{t}　{byId.get(id).time}</small>{textOf(byId.get(id))}</blockquote>)}
 </div><div><p>{intro}</p>{stages.map(([id,h,d])=>{const x=byId.get(id);return <button className="step" key={id} onClick={()=>seek(x)}><time>{x.time} <ArrowUpRight/></time><div><b>{h}</b><p>{d}</p></div></button>})}</div></div></section>
}
function Index({seek,detail}){
 const [q,Q]=useState(''),[lane,L]=useState(-1),[site,F]=useState(-1),[page,set]=useState(0)
 const a=useMemo(()=>rows.filter(x=>(lane<0||x.lane===lane)&&(site<0||site===x.platform)&&[label(x),getTitle(x),x.id,x.text,x.time,...(x.reading?[x.reading.subject,x.reading.tone]:[])].join(' ').toLowerCase().includes(q.trim().toLowerCase())),[q,lane,site])
 const pages=Math.ceil(a.length/12)
 return <section id="records"><div className="kicker">数据与来源</div><div className="storyHead"><h2>逐条核查</h2><div className="links"><a href="./records.csv" download><Download/> CSV</a><a href="./replay.json" download><Download/> JSON</a><a href="./archive.html">原始档案 <ArrowUpRight/></a></div></div>
 <div className="query"><label><Search/><input type="search" placeholder="搜原话、对象、语气、账号或 ID" value={q} onChange={e=>{Q(e.target.value);set(0)}}/></label>
 {[[site,F,platforms,'全部平台'],[lane,L,lanes,'全部现场']].map(([v,fn,items,z])=><select key={z} aria-label={z} value={v} onChange={e=>{fn(+e.target.value);set(0)}}><option value={-1}>{z}</option>{items.map((y,i)=><option key={i} value={i}>{y}</option>)}</select>)}</div>
 <div className="resultbar"><span>{num(a.length)} 条记录 · {num(distinct(a))} 个账号</span><div><button disabled={!page} onClick={()=>set(page-1)} aria-label="上一页"><ChevronLeft/></button> {pages?page+1:0} / {pages} <button aria-label="下一页" disabled={page+1>=pages} onClick={()=>set(page+1)}><ChevronRight/></button></div></div>
 {a.slice(page*12,page*12+12).map(x=><div className="record" key={x.id}><button onClick={()=>seek(x)}><time>{date(x.minute)}　{x.time}</time><Focus/></button><small>{platforms[x.platform]} · {x.kind}<br/>{label(x)}</small><button onClick={()=>detail(x)}><span>{textOf(x)}</span><ArrowUpRight/></button></div>)}
 {!a.length&&<p>此筛选条件下没有记录。<button onClick={()=>{Q('');F(-1);L(-1)}}>清除筛选</button></p>}
 <div className="downloads">{[['cards/sources','图卡索引'],['analysis','语境与同文'],['accounts','账号资料'],['calls','号召'],['relations','关系'],['coverage','采集范围']].map(([k,v])=><a key={k} href={'./'+k+'.json'} download>{v} JSON <Download/></a>)}</div>
 <footer><span>按可见公开记录整理</span><a href="./versions.html">编辑记录 ↗</a><a href="./chronology.csv" download>时间线 CSV ↓</a><a href="#top">返回时间线 ↑</a></footer></section>
}

const overview=sample(rows)
const stepsNear=[
 ['5376085955185294','凡士林评论区的号召'],
 ['5376087437872130','有人追问「哪里？」'],
 ['5376087707617436','发帖者回复「天🐱」'],
 ['5376096333728170','评论附图出现在天猫话题帖']
]
const roleOptions=[['all','全部发言'],['call','◆ 号召'],['done','◎ 自述行动'],['normal','● 普通发言'],['quote','◇ 转述'],['stop','▽ 劝阻']]
const short=a=>'#'+String(a).padStart(4,'0')
const scopeLabels={replay:'事件回放',track:'号召追踪',paths:'账号路径'}
const springSteps=[
 ['6b1fb5da000000002c011832','质疑军人身份与居住地'],
 ['6b1fb676000000002c033aa1','留言要求「严查」'],
 ['6b1fbc3c0000000032000fce','点名许飞，表示拒看'],
 ['6b1fdfa6000000002c02412b','另有人要求严查厉娜及经纪人']
]
function AccountInfo({x}){
 const a=accounts[x.account],s=x.snapshotStats
 return <div className="accountInfo"><strong style={{color:colorOf(a)}}>{sideName[a.side]}</strong>　{a.verified==='red'?'红 V':a.verified?'平台认证':''}　{a.followers!=null?'粉丝 '+num(a.followers):'粉丝数未取得'}
 {s&&<p>采集时　{num(s.attitudes_count||0)} 赞　{num(s.comments_count||0)} 评　{num(s.reposts_count||0)} 转</p>}
 <p>{a.checked?'前 30 天首屏命中 '+a.matched+' 条 · 支持许飞 '+a.days[0]+' 天 / 厉娜 '+a.days[1]+' 天':'缺少完整的双关键词检索'}</p>
 {a.history.map((v,i)=><div key={i}>{v.date}　{v.fragment}</div>)}</div>
}
function Scope(){
 return <div className="method"><h2>读图与核验</h2>
 <p>北京时间 {localTime(start)} 至 {localTime(end)}。候选发言来自指定公开帖子、转发和评论串。只看得到平台返回的记录。斜纹标记春晚探班视频首条可见留言之前的空白。</p>
 {platforms.map((s,i)=>{const a=rows.filter(x=>x.platform===i);return <div className="breakdown" key={s}><strong>{s}</strong><b>{num(a.length)} 条</b><span>{num(distinct(a))} 个账号</span></div>})}
 <h4>每分钟，谁在发言</h4><p>默认每秒回放 16 分钟，全程约 1 分 52 秒。切到「1 分钟」可逐分钟查看。「跳看节点」只停在选出的关键发言。</p>
 <p>同一账号在同一行、同一分钟只画一个点，点状外圈表示多条。点击「本分钟」可看每条原文。大小按采集时的粉丝数对数缩放，缺失时用最小点。V 表示达到所选粉丝门槛或红 V 认证。账号只在平台内去重。</p>
 <h4>事前表达 · 全样本账号数</h4>
 {Object.entries(sideName).map(([k,v])=><div key={k} className="breakdown"><strong>{v}</strong><b>{num(totals[k])}</b><span>{(100*totals[k]/cohort.length).toFixed(1)}%</span></div>)}
 <p>比例按全部平台账号计算，不代表支持率。白点有相关发言，但筛选规则未确认明确支持。空心点包括未查到、查询不完整和平台未覆盖。</p>
 <p>历史表达按检索到的发言统计，未逐个通读账号主页。</p>
 <p>对微博账号分别检索事发前 30 天提及两人的公开内容，各取一页。只检查本人未修改的发言，剔除转引部分，按喜欢、支持、加油等明确表述计日。单独的恭喜、心疼、期待不计。1 天、2 至 4 天、5 天以上逐级加深。紫色代表两边都有。银色有相关历史但未判明，灰色空心表示缺少检索结果或平台未覆盖。颜色只表示曾经的表达。</p>
 <h4>如何读一条号召</h4>
 <p>菱形标记明确邀请他人行动的发言，涵盖扩散、消费、支援和维权。自述行动、转述、劝阻分列。单向向品牌提要求和普通提问都放在普通发言里。未标记的记录也可在逐条核查中检索。</p>
 <p>追踪中实线表示回复或转发，虚线表示附件 SHA-256 一致或本人文字去链接、话题及标点后相同（至少 12 字符）。账号路径的蓝线连接同账号发言。现场取目标行前后 30 分钟。相邻发言、同图或自述行动本身都无法证明接受过指令。</p>
 <p>默认颜色取本条语气，粉色也包括对支持者的嘲讽。未判包括仍待复核的发言。历史颜色取此前明确支持的日期数。V 表示红 V 认证或达到所选粉丝门槛。下方账号趋势在语气模式只显示总数。</p>
 <p>部分记录只精确到分钟，部分正文是摘录。评论中的指控为发言者观点。普通账号用编号代替，部分提及已隐去。</p>
 <a href="./archive.html">打开原始时间线与截图 <ArrowUpRight/></a></div>
}
const cohort=Object.values(accounts)
const totals=Object.fromEntries(Object.keys(sideName).map(k=>[k,cohort.filter(a=>a.side===k).length]))
function Legend({side,set,help,tones,swap,limit,change}){
 return <div className="legend">
 <select aria-label="点的颜色" value={tones?'tone':'past'} onChange={swap}><option value="tone">本条语气</option><option value="past">过往支持</option></select>
 {Object.entries(tones?toneNames:sideName).map(([k,v])=><button key={k} aria-pressed={side===k} onClick={()=>set(k===side?'all':k)} style={{'--sw':tones?toneColors[k]:sideColors[k].at(-1)}}><i className={k}/>{v}{!tones&&<small>{num(totals[k])}</small>}</button>)}
 <Threshold limit={limit} change={change}/><span>或红 V</span><button onClick={help} aria-label="读图说明"><Info/></button>
 </div>
}
function Item({r,go,chosen,suffix}){
 return <button onClick={()=>go(r)} className={'item '+(chosen?'chosen':'')}><div><time>{date(r.minute)}　{r.time}</time><span style={{color:colorOf(accounts[r.account])}}>{label(r)}</span><em className={r.role}>{symbols[r.role]} {suffix||roleName[r.role]}</em></div><p>{textOf(r)}</p></button>
}
const tabs=[['text','原文'],['direct','互动'],['later','后续'],['site','现场']]
function Study({limit,x,m,source,scene,tab,switchTab,view,go,focus,detail,image,path,togglePath,tracks,inspect,match,selectCall,call,roster,choose,showMinute}){
 const [category,C]=useState('全部')
 const rosterList=callList.filter(r=>category==='全部'||calls[r.id].category===category)
 const [cap,more]=useState(24),body=useRef(null)
 useEffect(()=>{more(24);if(body.current)body.current.scrollTop=0},[tab,x?.id,view,match,roster,showMinute])
 const list=(items,click=go)=>items?.length?<>{items.slice(0,cap).map(r=><Item key={r.id} r={r} go={click} chosen={r===x}/>)}{items.length>cap&&<button className="more" onClick={()=>more(cap+36)}>再看 {Math.min(items.length-cap,36)} 条 ↓</button>}</>:<p className="muted">当前范围没有对应记录</p>
 const top=x&&keyMoment.get(x.id),photo=x&&photos[x.id],a=x&&accounts[x.account]
 const parent=x&&byId.get(x.parent)
 const block=showMinute?'minute':roster?'calls':match?'match':view==='paths'?'paths':tab
 const count=items=><div className="count">{num(items.length)} 条 · {num(distinct(items))} 个账号</div>
 const detailLinks=x&&<div className="actions">
 <button onClick={()=>detail(x)}><FileText/> 原档信息</button>
 {view!=='paths'&&<button onClick={()=>path(x)}><Route/> 看账号</button>}
 {(groups.get(x.id)||[]).map(g=><button key={g.sha} onClick={()=>inspect(g)}>{g.type==='image'?'同图':'同文'} {g.ids.length}</button>)}
 </div>
 return <aside className="study">
 {view==='track'&&<div className="callhead"><button onClick={()=>selectCall(call)}>◆ {call.time}　{calls[call.id].target}</button><button onClick={()=>choose('calls')}>全部号召 <Down/></button></div>}
 {view!=='paths'&&<div className="subnav">{tabs.map(([k,v])=><button key={k} data-tab={k} aria-pressed={k===block} onClick={()=>switchTab(k)}>{v}{k==='direct'&&scene.replies.length>0&&<sup>{scene.replies.length}</sup>}{k==='later'&&scene.shared.length>0&&<sup>{scene.shared.length}</sup>}</button>)}</div>}
 <div className="bodylist" ref={body}>
 {['minute','calls','match'].includes(block)&&<div className="listHead"><b>{showMinute?clock(m)+' 本分钟':roster?'所有号召':match.type==='image'?'相同附件':'相同文案'}</b><button aria-label="收起列表" onClick={()=>choose('')}><X/></button></div>}
 {block==='minute'&&<>{count(source)}{list(source)}</>}
 {block==='calls'&&<><div className="categories">{['全部',...new Set(callList.map(r=>calls[r.id].category))].map(k=><button key={k} aria-pressed={category===k} onClick={()=>C(k)}>{k}</button>)}</div>{count(rosterList)}{list(rosterList,selectCall)}</>}
 {block==='match'&&<>{count(scene.samples)}<small>SHA-256　{match.sha}</small>{list(scene.samples)}</>}
 {block==='paths'&&<>
 <div className="listHead"><b>账号路径</b><small>最多 5 个</small></div>
 <div className="trackTags">{tracks.map(n=><button key={n} onClick={()=>togglePath(n)} style={{color:colorOf(accounts[n])}}>{short(n)} ×</button>)}</div>
 {x&&!tracks.includes(x.account)&&<button className="major" disabled={tracks.length>=5} onClick={()=>togglePath(x.account)}>＋ 加入 {label(x)}</button>}
 {x&&<><Item r={x} go={detail} chosen/>{detailLinks}<AccountInfo x={x}/></>}
 <h4>所选账号的发言</h4>{count(scene.paths)}{list(scene.paths)}
 </>}
 {block==='text'&&(x?<><div className="ident"><em className={x.role}>{symbols[x.role]} {x.role==='call'?'号召 · '+calls[x.id].category:roleName[x.role]}</em><span>{platforms[x.platform]} · {x.kind}</span><time>{date(m)}　{x.time}</time></div>
 <h3>{top?.title||x.target||getTitle(x)}</h3>
 <button className="by" onClick={()=>path(x)}><i style={{background:colorOf(a)}}/>{label(x)} {(a.verified||big(a,limit))&&<b className={a.verified||""}>V</b>} <span>过往 · {sideName[a.side]}</span>{big(a,limit)&&<strong style={{color:'#ffdc82'}}>{num(a.followers)} 粉丝</strong>}<ArrowUpRight/></button>
 <small style={{color:toneColors[x.signal]}}>本条 · {toneNames[x.signal]}</small>
 <p className="words"><LinkedText x={x}/></p>
 <Reading x={x} go={go}/>
 {top&&!x.reading&&<p className="note3">{top.note}</p>}
 {view==='replay'&&x.role==='call'&&<button className="major" onClick={()=>selectCall(x)}>追踪这条号召 <ArrowRight/></button>}
 {view==='track'&&x!==call&&<button className="back" onClick={()=>focus(call)}>↑ 回到号召原文</button>}
 {detailLinks}
 {photo&&<button className="thumb" onClick={()=>image(photo)}><img loading="lazy" decoding="async" src={'./'+photo[0]} alt={photo[1]}/><span>{photo[1]} <ZoomIn/></span></button>}
 {(x===primary||x.id==='6b1faafa0000000034004665')&&<div className="waypoints">{(x===primary?stepsNear:springSteps).map(([id,t])=><button key={id} onClick={()=>go(byId.get(id))}><time>{byId.get(id).time}</time>{t}<ArrowUpRight/></button>)}</div>}
 {parent&&<><h4>{x.via==='所属评论串'?'所在评论串':'上级发言'}</h4><Item r={parent} go={go}/></>}
 </>:<p className="muted">本分钟没有符合筛选的发言</p>)}
 {block==='direct'&&<><h3>回复与转发</h3>{count(scene.replies)}
 {root===primary&&<div className="note3">18 条直接评论，2 条楼中楼。发帖者本人也回复了一次。</div>}
 {scene.parent&&<><h4>上级发言</h4><Item r={scene.parent} go={focus}/></>}
 <h4>下级发言</h4>{list(scene.replies,view==='track'?focus:go)}</>}
 {block==='later'&&<><h3>同图与同文</h3>{count(scene.shared)}
 {root===primary&&<div className="note3">评论附图与 34 分 29 秒后天猫话题帖的第二张图完全相同。</div>}
 {scene.links.map(g=><section className="reuse" key={g.sha}><button onClick={()=>inspect(g)}>{g.type==='image'?'同图':'同文'} · {g.ids.length} 条 <ArrowUpRight/></button>
 {g.file&&<button className="thumb" onClick={()=>image([g.file,'原附件 · '+g.sha.slice(0,12)])}><img loading="lazy" decoding="async" src={'./'+g.file} alt="同图附件"/></button>}
 {g.ids.map(i=><Item key={i} r={byId.get(i)} go={focus} chosen={x?.id===i}/>)}</section>)}
 {!scene.links.length&&<p className="muted">未找到相同附件或文案</p>}</>}
 {block==='site'&&<><h3>{scene.siteTitle}</h3>{root===primary&&<div className="note3">地点取自发帖者 18:04:15 的回复「天🐱」。</div>}<h4>前后 30 分钟</h4>{count(scene.site)}{list(scene.site,focus)}</>}
 </div>
 </aside>
}
function timelineScene(root,tracks,match){
 const chain=root?directRows(root):[],replies=chain.slice(1),parent=byId.get(root?.parent)
 const links=related(chain),shared=[...new Set(links.flatMap(g=>g.ids))].map(id=>byId.get(id)).sort((a,b)=>a.sec-b.sec)
 const dest=calls[root?.id]?.lane, lane=dest??root?.lane
 return {replies,parent,links,shared,chain,siteTitle:lane==null?'现场':(dest==null?'发言所在 · ':'提及现场 · ')+lanes[lane],
   paths:tracks.length?rows.filter(r=>tracks.includes(r.account)):[],
   samples:match?match.ids.map(id=>byId.get(id)):[],
   site:root?rows.filter(r=>r.lane===lane&&Math.abs(r.sec-root.sec)<=1800):[]}
}
function tracing(scene,root,view,tab,match,tracks){
 const ids=new Set(),edges=[]
 const add=list=>{for(const r of list)ids.add(r.id)}
 const join=(a,b,k)=>{ids.add(a);ids.add(b);edges.push([a,b,k])}
 const connect=(list,k)=>list.slice(1).forEach((i,j)=>join(list[j],i,k))
 if(match)connect(match.ids,'shared')
 else if(view==='paths')for(const n of tracks){
   const list=byActor.get(n);add(list);connect(list.map(r=>r.id),'account')
 }
 else if(root){
   if(tab==='site')add(scene.site)
   else if(tab==='later')for(const g of scene.links)connect(g.ids,'shared')
   else if(tab==='direct'||view==='track'){
     add(scene.chain)
     for(const r of scene.chain){
       const d=direct.get(r.id)
       if(d&&d.type!=='thread')join(d.source,d.target,'direct')
     }
   }
   if(view==='track'&&tab!=='later')ids.add(root.id)
 }
 return {emphasis:ids,edges}
}
function App(){
 const more=useRef(),records=useRef()
 function jumpTo(hash){
  if(['#brief','#exhibits','#research','#story'].includes(hash))more.current.open=true
  if(['#people','#clippings'].includes(hash)){
   document.querySelectorAll('#gallery nav button')[hash==='#people'?1:2]?.click()
   hash='#gallery'
  }
  if(hash==='#playback')hash='#top'
  if(hash==='#records')records.current.open=true
  if(/^#[a-z0-9]+$/.test(hash))document.getElementById(hash.slice(1))?.scrollIntoView()
 }
 useEffect(()=>{
  const jump=()=>jumpTo(location.hash)
  if(qp.get('play')!=='1'&&location.hash)jump()
  window.addEventListener('hashchange',jump)
  return()=>window.removeEventListener('hashchange',jump)
 },[])
 const [stride,step]=useState(qp.get('step')==='1'?1:5),[cc,setCC]=useState(qp.get('cc')==='1')
 const [ex,setEx]=useState(1),[album,setAlbum]=useState({key:0})
 async function exhibit(index,g){
   P(false)
   if(document.fullscreenElement)await document.exitFullscreen()
   W(false)
   if(index===0){
    setAlbum(old=>({key:old.key+1,index:g}))
    requestAnimationFrame(()=>document.getElementById('gallery').scrollIntoView({block:'start'}))
    return
   }
   more.current.open=true;setEx(index)
   requestAnimationFrame(()=>document.getElementById('exhibits').scrollIntoView({block:'start'}))
 }
 const [m,setMinute]=useState(primary.minute),[x,setX]=useState(primary)
 const [call,setCall]=useState(primary),[view,V]=useState('replay'),[tab,T]=useState('text'),[tracks,A]=useState([])
 const [tones,setTones]=useState(true),[limit,change]=useState(1000)
 const [match,G]=useState(null),[list,L]=useState(''),[side,S]=useState('all'),[lane,H]=useState(null),[role,R]=useState('all')
 const [zoom,Z]=useState(180),[stack,D]=useState('active'),[playing,P]=useState(false),[tour,Q]=useState(false),[speed,F]=useState([.5,1,2,4,8,16].includes(+qp.get('speed'))?+qp.get('speed'):stride===5?8:1),[skip,K]=useState(false),[following,B]=useState(false)
 const [wide,W]=useState(false),[popup,U]=useState(null),box=useRef(null),modal=useRef(null)
 const source=useMemo(()=>role==='all'&&side==='all'&&lane==null?rows:rows.filter(r=>
   (role==='all'||r.role===role||(role==='normal'&&['ask','clarify'].includes(r.role)))&&
   (side==='all'||(tones?r.signal:accounts[r.account].side)===side)&&(lane==null||r.lane===lane)),[role,side,lane,tones])
 const {timeline,times,total}=useMemo(()=>source===rows?overview:sample(source),[source])
 const {list:minuteRows,n,added,cum}=timeline[m]
 const root=view==='track'?call:x
 const scene=useMemo(()=>timelineScene(root,tracks,match),[root,tracks,match])
 const trace=useMemo(()=>tracing(scene,root,view,tab,match,tracks),[scene,root,view,tab,match,tracks])
 function focus(r){P(false);setMinute(r.minute);setX(r)}
 function choose(k){P(false);G(null);L(list===k?'':k)}
 function switchTab(k){
   P(false);G(null);L('');T(k)
   if(k!=='text')Q(false)
   if(k==='later'&&scene.shared.length){
     const [first]=scene.shared,last=scene.shared.at(-1)
     if(view==='track')focus(first)
     const span=last.minute-first.minute
     Z(span<29?60:span<89?180:0)
   }
   if(k==='direct'&&root){
     focus(root)
     const distance=Math.max(root.minute-(scene.parent?.minute??root.minute),scene.chain.at(-1).minute-root.minute)
     Z(distance>89?0:distance<29?60:180)
   }
   if(k==='site'&&root){focus(root);Z(60)}
 }
 function go(r){B(false);focus(r);switchTab('text');Q(false)}
 function reset(){S('all');H(null);R('all')}
 function seek(r){reset();V('replay');go(r);modal.current.close();box.current.scrollIntoView({block:'start'})}
 function selectCall(r){reset();V('track');setCall(r);go(r);Z(180)}
 function path(r){reset();V('paths');A([r.account]);go(r);Z(0)}
 function togglePath(n){A(tracks.includes(n)?tracks.filter(a=>a!==n):[...tracks,n].slice(0,5))}
 function inspect(g){P(false);G(g);L('');Q(false);Z(Math.max(...g.ids.map(id=>Math.abs(byId.get(id).minute-m)))<85?180:0)}
 function mode(v){
   if(v==='track')return selectCall(x?.role==='call'?x:call)
   if(v==='paths')return path(x||minuteRows[0]||primary)
   V(v);switchTab('text');Q(false)
 }
 function move(t,r){setMinute(t);setX(r||timeline[t].list.find(v=>keyMoment.has(v.id))||timeline[t].list[0])}
 function pick(t){B(false);P(false);Q(false);move(t);switchTab('text')}
 function jump(d){
   const remaining=skip?times.filter(t=>d*(t-m)>0):[]
   const offset=Math.min(stride,remaining.length)
   const t=skip?remaining.at(d>0?offset-1:-offset):Math.max(start,Math.min(end,m+d*stride))
   if(t!=null&&t>=start&&t<=end)pick(t)
 }
 function nextStop(){const j=stops.findIndex(s=>s.x===x);return j<0?stops.find(s=>s.x.minute>m):stops[j+1]}
 function startTimeline(){
   reset();V('replay');switchTab('text');Z(stride===5?0:180);Q(false);K(false);move(start,stops[0].x);B(true);P(true)
 }
 function tourStart(){
   reset();V('replay');switchTab('text');Z(180);Q(true);move(start,stops[0].x);F(1);P(true)
 }
 function play(){
   if(playing){P(false);return}
   if(tour&&!nextStop())return tourStart()
   if(!tour&&stride===5)Z(0)
   B(true)
   if(!tour&&m>=end)move(times[0]||start)
   P(true)
 }
 useEffect(()=>{
   if(!playing)return
   if(!tour){
     const origin=performance.now(),duration=2500/(speed*stride)
     const begin=skip?times.findIndex(t=>t>m):m+1
     if(begin<0){P(false);return}
     let frame,last=m
     function advance(now){
       const j=Math.floor((now-origin)/duration)
       if(j>0){
         const i=begin+j-1
         const target=skip?times[Math.min(i,times.length-1)]:Math.min(i,end)
         if(target!==last){move(target);last=target}
         if(skip?i>=times.length-1:i>=end){P(false);return}
       }
       frame=requestAnimationFrame(advance)
     }
     frame=requestAnimationFrame(advance)
     return ()=>cancelAnimationFrame(frame)
   }
   const timer=setTimeout(()=>{
     const s=nextStop()
     if(!s)P(false);else move(s.x.minute,s.x)
   },6500/speed)
   return ()=>clearTimeout(timer)
 },[playing,tour,tour?m:null,tour?x:null,speed,skip,times,stride])
 useEffect(()=>{
   if(qp.get('play')==='1'){startTimeline();box.current.scrollIntoView()}
   else if(location.hash==='#top')box.current.scrollIntoView()
 },[])
 useEffect(()=>{
   if(source===rows)return
   if(x&&source.includes(x))return
   const t=times.find(i=>i>=m)??times.at(-1)??m
   move(t)
 },[source])
 function filter(fn,v){mode('replay');fn(v)}
 function open(type,value){P(false);U({type,value});if(!modal.current.open)modal.current.showModal();modal.current.scrollTop=0}
 const image=v=>open('图像证据',v),detail=v=>open('记录详情',v),help=()=>open('读图说明')
 useEffect(()=>{
   const follow=()=>W(Boolean(document.fullscreenElement))
   document.addEventListener('fullscreenchange',follow);return()=>document.removeEventListener('fullscreenchange',follow)
 },[])
 async function expand(){
   if(document.fullscreenElement)return document.exitFullscreen()
   if(wide)return W(false)
   try{await box.current.requestFullscreen()}catch{W(true)}
 }
 useEffect(()=>{
   const on=e=>{
     if(document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,select,textarea,[role=slider],[role=group]'))return
     if(e.key==='Escape'){W(false);P(false)}
     if(!wide&&(box.current.getBoundingClientRect().bottom<80||box.current.getBoundingClientRect().top>innerHeight/2))return
     if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(e.key==='ArrowLeft'?-1:1)}
     if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();play()}
   }
   window.addEventListener('keydown',on);return()=>window.removeEventListener('keydown',on)
 })
 const current=chapters.findLast(s=>s.x.minute<=m)
 const caption=match?'虚线 · '+(match.type==='image'?'同一附件':'相同文案'):view==='paths'?'蓝线 · 同一账号':tab==='site'?'同一现场 · 前后 30 分钟':tab==='later'?'虚线 · 同图或同文':trace.edges.length?'实线 · 回复或转发':''
 useEffect(()=>{
   const bar=box.current.querySelector('.chapters'),btn=bar.querySelector('[aria-pressed=true]')
   if(btn&&bar.scrollWidth>bar.clientWidth)bar.scrollLeft=btn.offsetLeft-bar.offsetLeft-bar.clientWidth/2+btn.offsetWidth/2
 },[current])
 const [prev,next]=[times.some(t=>t<m),times.some(t=>t>m)]
 useEffect(()=>{
   if(!playing)return
   const stop=()=>{if(document.hidden)P(false)}
   const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)P(false)})
   observer.observe(box.current)
   document.addEventListener('visibilitychange',stop)
   return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',stop)}
 },[playing])
 return <><Cover/><Chapters {...{detail,exhibit,image,seek}}/><div id="top" ref={box} className={'studio'+(wide?' wide':'')}>
 <div className="mast"><div className="mark">{[7,16,25,12,20,10].map((h,i)=><i key={i} style={{height:h}}/>)}</div>
 <h1>详细数据浏览</h1><span>12/14 09:18 — 12/15 15:06</span>
 {!wide&&<><a href="#chapters" className="back4" onClick={()=>P(false)}>↑ 事件回放</a><a href="#records" onClick={()=>{records.current.open=true}}>逐条核查</a></>}
 <button className="tour" onClick={startTimeline}><Play fill="currentColor"/> 从头播放</button>
 <button aria-label={wide?'退出全屏':'全屏'} onClick={expand}>{wide?<Minimize2/>:<Maximize2/>}</button></div>
 <div className="chapters">{chapters.map(s=><button key={s.x.id} onClick={()=>seek(s.x)} aria-pressed={current===s}><time>{s.x.minute>=1440?'次日 ':''}{clock(s.x.minute)}</time>{s.title}</button>)}</div>
 <div className="frame">
 <div className="desk">
 <div className="rail"><Select value={view} set={mode} description="视图" items={Object.entries(scopeLabels)}/>
 <select aria-label="发言类型" value={role} onChange={e=>filter(R,e.target.value)}>{roleOptions.map(([v,k])=><option key={v} value={v}>{k}</option>)}</select>
 {source!==rows&&<button className="clear" onClick={reset}>清除 ×</button>}
 <Select value={zoom} set={v=>Z(+v)} items={[[0,'全程'],[180,'3 时'],[60,'1 时'],[1,'1 分']]} description="时间范围"/></div>
 <div className="metrics3">
 <button className="stamp" onClick={()=>open('按时间定位')}><small>{date(m)}</small> {clock(m)} <Clock3/></button>
 <button className="atminute" onClick={()=>choose('minute')} aria-label="本分钟"><b>{n}</b> 个账号 · {minuteRows.length} 条 <Down/></button>
 <span title="筛选范围内第一次出现的账号">首次 <b>+{added}</b></span><span>累计账号 <b>{num(cum)}</b></span>
 <small>{num(total)} 账号 / {num(source.length)} 条</small></div>
 <Legend {...{limit,change,tones}} swap={()=>{S('all');setTones(!tones)}} side={side} set={v=>filter(S,v)} help={help}/>
 <Field evidence={carriers} showSource={n=>exhibit(0,n)} {...{limit,tones}} source={source} m={m} x={x} zoom={zoom} go={go} pick={pick} reveal={tour||playing||following} {...trace} lane={lane} setLane={v=>filter(H,v)}/>
 <div className="key3">{roleOptions.slice(1).map(([k,v])=><button key={k} className={k} aria-pressed={role===k} onClick={()=>filter(R,role===k?'all':k)}>{v}</button>)}<span>{caption}</span></div>
 <div className="stackbar"><Select value={stack} set={D} items={[['active','活跃'],['new','首次'],['total','累计']]} description="账号趋势"/>
 <Stack rows={source} accounts={tones?null:accounts} start={start} end={end} mode={stack} reveal={tour||playing||following} m={m} pick={pick}/></div>
 <div className="playbar"><button aria-label="上一步" disabled={skip?!prev:m===start} onClick={()=>jump(-1)}><ChevronLeft/></button>
 <button className="go3" aria-label={playing?'暂停':'播放'} onClick={play} disabled={!source.length}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button>
 <button aria-label="下一步" disabled={skip?!next:m===end} onClick={()=>jump(1)}><ChevronRight/></button>
 <select aria-label="播放速度" value={speed} onChange={e=>F(+e.target.value)}>{[.5,1,2,4,8,16].map(n=><option key={n} value={n}>{n}×</option>)}</select>
 <select aria-label="播放方式" value={tour?'tour':stride===5?'five':'minutes'} onChange={e=>{if(e.target.value==='tour')tourStart();else{P(false);Q(false);B(false);const fast=e.target.value==='five';step(fast?5:1);F(fast?8:1);Z(fast?0:180)}}}><option value="minutes">1 分钟</option><option value="five">5 分钟</option><option value="tour">跳看节点</option></select>
 {!tour&&<label><input type="checkbox" checked={skip} onChange={e=>K(e.target.checked)}/> 跳过空白</label>}
 <button className="caption4" aria-label="字幕" aria-pressed={cc} onClick={()=>setCC(!cc)}>CC</button>
 <button disabled={!nextStop()} onClick={()=>seek(nextStop().x)}>下一节点 <SkipForward/></button></div>
 <div className="context4"><button onClick={()=>exhibit(0)}>证据图集 ↘</button><button onClick={()=>exhibit(1)}>凡士林合作</button><button onClick={()=>exhibit(4)}>会宁地震</button><button onClick={()=>exhibit(3)}>立场相关用词</button><button onClick={()=>exhibit(5)}>声明前后</button><button onClick={()=>exhibit(6)}>视频</button></div>
 {cc&&<div className="subtitles4">{cues.findLast(c=>c[0]<=m)?.[2]}</div>}
 </div>
 <Study {...{limit,x,m,source:minuteRows,scene,tab,switchTab,view,go,focus,detail,image,path,togglePath,tracks,inspect,match,selectCall,call,roster:list==='calls',choose,showMinute:list==='minute'}}/>
 </div>
 <dialog ref={modal} onClick={e=>{if(e.target===modal.current)modal.current.close()}} className={popup?.type==='图像证据'?'large':''}>
 <div className="modalInner"><div className="modalHead">{popup?.type}<button aria-label="关闭" onClick={()=>modal.current.close()}><X/></button></div>
 {popup?.type==='图像证据'&&<Photo key={popup.value[0]} pair={popup.value}/>}
 {popup?.type==='记录详情'&&<Details x={popup.value} go={seek} openImage={image}/>}
 {popup?.type==='按时间定位'&&<Choose m={m} pick={t=>{pick(t);modal.current.close()}}/>}
 {popup?.type==='读图说明'&&<Scope/>}</div></dialog>
 </div>
 <Appendix {...{exhibit,detail,image,album}}>
 <details name="more-evidence" ref={more} className="fold5"><summary>按专题查原帖、转发和声明</summary>
 <Exhibits {...{seek,image}} tab={ex} setTab={i=>i===0?exhibit(0):setEx(i)} />
 <Research {...{seek,detail,limit,change}}/>
 <div className="paper"><Story seek={seek} openImage={image}/></div>
 <Brief detail={detail} section={exhibit} showAll={()=>box.current.scrollIntoView({block:'start'})}/>
 </details></Appendix>
 <DataEnd><details ref={records} className="fold5"><summary>搜索全部记录与账号</summary><div className="paper"><Index seek={seek} detail={detail}/></div></details></DataEnd></>
}
const printPage=Number(new URLSearchParams(location.search).get('card'))
createRoot(document.getElementById('root')).render(Number.isInteger(printPage)&&printPage>0&&printPage<=7?<div className="render4"><Card page={printPage-1} see={()=>{}}/></div>:<App/>)
