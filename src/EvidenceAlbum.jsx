import React,{useState,useRef} from 'react'
import {ArrowLeft,ArrowRight,ZoomIn} from 'lucide-react'
import {rows,byId,accounts,photos,review,num} from './model'
import {scenes,evidenceFor} from './reels'
import './album.css'

const portraits=[
 ['贴图','发图后，博主自己写下两个选项','11:12 发图。随后在自己帖下提问，又亲自写下两个相反的选项。',[
 ['5375984100708359','许飞和qc关系很好，引起争议'],['5375984253798200','你觉得许飞有问题吗？'],['5375984272670722','非常有问题'],['5375984284992580','没有问题']]],
 ['再发图','另一位博主发了五张图','11:40，另一位作者发了五张图。首图与 11:12 的帖子有相同画面，两帖没有直接转发关系。',[
 ['5375991044379785','许飞的高质量朋友圈']]],
 ['指定去处','要把哪张图发到哪里？','有人在凡士林微博下，号召把上面那条评论里的四人合照发到许飞评论区。',[
 ['5376085955185294','各位路过的记得以后把这张图铺平许飞评论区']]],
 ['找人扩散','有人问去哪儿发，博主答“天🐱”','厉娜超话的发帖人回复后，另外两个账号又写了“大家去天🐱”和“热搜直接铺”。',[
 ['5376086973356561','可以铺qc那条了水果们'],['5376087707617436','天🐱'],['5376089472892944','大家去天🐱'],['5376090190647107','热搜直接铺']]],
 ['反复转发','两分零五秒，转发四次','同一个账号把一段质疑许飞交友和履历的文字转到四条不同的微博下。',rows.filter(r=>r.account===1373&&r.kind==='转发').map(r=>[r.id,'立场问题绝不是小事'])],
 ['暗示','一句“加拿大宝妈”暗示了什么？','这条评论用称呼暗示许飞的家庭经历，没有给出能证明生育地点的证据。',[
 ['5376007494176399','你们怕加拿大宝妈啊？']]],
 ['反讽','谁在怪厉娜？','在邱晨话题下，发言人用反问为厉娜辩护。这句话没有号召别人去发帖。',[
 ['5376356763569130','啥都是厉娜的锅嗯对！']]],
 ['劝阻','有人劝大家别再谈许飞的立场','厉娜超话里，一位发帖者劝大家不要再讨论许飞的政治立场。',[
 ['5376170092660688','大家不要去讨论对面zzlc的问题哈']]]
]
const shotTitles=['截图里列了哪些话题？','有人问散粉怎么参与','有人建议去春晚视频下留言','“给路人留下印象就行了”','“也要拉许飞垫背”','“直到你身败名裂”','“进攻就是最好的防守”','有人要求把话题传出粉圈','“双输永远好过单赢”','这句话出自小说《恶意》']
const shots=review.gallery.map((g,i)=>({
 id:g.id,kind:'网友截图',focus:[50,37,59,40,97,89,55,49,91,50][i],title:shotTitles[i],time:'12/'+g.day+' '+g.time,quote:g.text,
 note:g.note.replace('图 7 是同一段内容','与“进攻就是最好的防守”那张截图来自同一段文字'),media:[{file:g.file,type:'转载配图',url:'https://m.weibo.cn/detail/'+g.id,imageSha:g.sha}]
}))
const frames=scenes.slice(1).map(s=>({
 id:s.id,kind:'时间线',title:s.h,time:'12/'+(14+Math.floor(s.r.sec/86400))+' '+s.r.time,
 note:s.p,media:evidenceFor(false,s.t),lines:byId.has(s.id)?[[s.id,byId.get(s.id).text]]:[]
}))
const people=portraits.map(([tag,title,note,lines])=>{
 const r=byId.get(lines[0][0]),photo=photos[r.id]
 const media=frames.find(f=>f.lines[0]?.[0]===r.id)?.media||[]
 return {kind:'人物特写',tag,title,note,lines,time:(r.minute>=1440?'12/15 ':'12/14 ')+r.time,
  media:photo&&!media.some(m=>m.file===photo[0])?[{file:photo[0],type:photo[1]},...media]:media}
})
// Spotlight a few complementary examples before the full chronological index.
const featured=[people[0],people[3],shots[2],shots[3],frames.find(f=>f.lines[0]?.[0]==='6b1fdfa6000000002c02412b'),people[7]]
const all=[...new Set([...featured,...people,...shots,...frames])]
const groups={'精选':featured,'人物特写':people,'网友截图':shots,'时间线':frames}
const pageSize=6
const caption=item=>item.kind==='网友截图'?'转载于 ':item.kind==='人物特写'?'首条 ':''

export function EvidenceAlbum({initial,image,detail}){
 const [filter,change]=useState(initial==null?'精选':'网友截图')
 const [index,select]=useState(initial??null),[page,paginate]=useState(0),[query,search]=useState('')
 const root=useRef(null)
 const term=query.trim().toLowerCase()
 const list=term?all.filter(x=>[x.id,x.title,x.note,x.quote,x.tag,x.time,...(x.lines||[]).flatMap(([id])=>[id,String(byId.get(id).account).padStart(4,'0'),byId.get(id).text])].join(' ').toLowerCase().includes(term)):groups[filter]
 const item=index===null?null:list[index],pages=Math.ceil(list.length/pageSize)
 function reset(k,q=''){select(null);paginate(0);change(k);search(q)}
 function show(i){
  select(i)
  if(i!==null)paginate(Math.floor(i/pageSize))
  if(root.current.getBoundingClientRect().top < -20)requestAnimationFrame(()=>root.current?.scrollIntoView({block:'start',behavior:'instant'}))
 }
 const pos=item?index:page,last=item?list.length:pages
 function turn(i){
  if(item)show(i)
  else {paginate(i);show(null)}
 }
 const record=item?.lines?.length?byId.get(item.lines[0][0]):null
 return <section id="gallery" className="flight album" ref={root}>
 <div className="album-inner">
 <header><div><h2>证据图集</h2><a href="#records" onClick={()=>{document.querySelector("#data details").open=true}}>查全部发言 ↗</a></div><input type="search" value={query} placeholder="搜原话、时间或编号" aria-label="搜索图集" onChange={e=>reset(filter,e.target.value)}/></header>
 <nav aria-label="证据分类">{Object.entries(groups).map(([k,v])=><button key={k} aria-pressed={!term&&filter===k} onClick={()=>reset(k)}>{k} <small>{v.length}</small></button>)}</nav>
 {term&&<div className="album-count">找到 {list.length} 项　<button onClick={()=>reset(filter)}>清空搜索</button></div>}
 {!item?<div className="album-grid">{list.slice(page*pageSize,page*pageSize+pageSize).map((entry,i)=>
 <button className="album-card" key={entry.kind+entry.title} onClick={()=>show(page*pageSize+i)}>
 <div className="album-print" style={{'--focus':(entry.focus??8)+'%'}}>{entry.media.length?<img loading="lazy" src={'./'+entry.media[0].file} alt=""/>:<q>{entry.lines[0][1]}</q>}</div>
 <small>{entry.kind}　{entry.time.slice(0,11)}</small><strong>{entry.title}</strong>
 </button>)}</div>:
 <article className="album-reader" key={item.title} aria-live="polite">
 <div className="album-info"><button onClick={()=>show(null)}>← 返回列表</button>
 <small>{item.kind}　{caption(item)}{item.time}</small>
 <h3>{item.title}</h3>
 {item.quote&&<blockquote>{item.quote}</blockquote>}
 <p>{item.note}</p>
 {item.kind==='网友截图'&&<p>日期取自转载微博，图中原话的发表时间和作者身份需另行核实。</p>}
 {record&&item.kind==='人物特写'&&<p>微博账号 {String(record.account).padStart(4,'0')}{accounts[record.account].followers!=null?' · 存档时 '+num(accounts[record.account].followers)+' 粉丝':''}</p>}
 {item.lines?.map(([id,quote])=>{
 const r=byId.get(id)
 return <button className="album-row" key={id} data-id={id} onClick={()=>detail(r)}>
 <time>{r.time}　{r.account!==record.account?'其他评论者':r.kind}{item.tag==='反复转发'?' · 原帖尾号 '+r.root.slice(-6):''} ↗</time><strong>{quote}</strong></button>
 })}
 </div>
 {!!item.media.length&&<AlbumMedia item={item} image={image}/>}
 </article>}
 {last>1&&<footer><button disabled={!pos} onClick={()=>turn(pos-1)}><ArrowLeft size={17}/> {item?'上一项':'上一页'}</button>
 <span>{pos+1} / {last}</span><button disabled={pos===last-1} onClick={()=>turn(pos+1)}>{item?'下一项':'下一页'} <ArrowRight size={17}/></button></footer>}
 </div></section>
}
function AlbumMedia({item,image}){
 const [i,set]=useState(0),m=item.media[i]
 return <figure>
 <button className="album-zoom" onClick={()=>image([m.file,m.type])}><img src={'./'+m.file} alt={m.type}/><ZoomIn size={20}/></button>
 <figcaption>{item.media.map((f,j)=><button key={f.file} aria-pressed={j===i} onClick={()=>set(j)}>{f.type}</button>)}</figcaption>
 <div className="album-links">{m.url&&<a href={m.url} target="_blank" rel="noreferrer">{item.kind==='网友截图'?'转载微博':'来源页'} ↗</a>}<a download href={'./'+m.file}>保存图片 ↓</a></div>
 {m.imageSha&&<details><summary>图片校验值</summary><code>SHA-256　{m.imageSha}</code></details>}
 </figure>
}
