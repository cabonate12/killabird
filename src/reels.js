import proofs from './frameProofs.json'
import likeCounts from './likeCounts.json'
import labels from './labels.json'
import extra from './brandExtra.json'
import selected from './selected.json'
import {rows,byId,review,accounts,analysis,platforms,big} from './model'

// Seconds in the film, source record, headline, context, verbatim excerpt, reading.
import brandFollowup from './brandFollowup.json'
import publicDebate from './publicDebate.json'
import earlyBrand from './earlyBrand.json'
export const sources={...review.backdrop,...brandFollowup,...publicDebate,...earlyBrand,...Object.fromEntries(extra.map(r=>[r.id,r])),
 '5375815718273340':{time:'12.14 00:03:27',text:'许飞×天猫｜商务官宣节奏'},
 '5375950747074960':{time:'12.14 09:00:00',text:'许飞新商务 天猫官宣预热'},
 '5375980941345825':{time:'12.14 11:00:00',text:'【天猫双旦礼遇季】空瓶文案'}
}
function record(id){
 if(byId.has(id)&&!publicDebate[id])return byId.get(id)
 const r=sources[id];if(r.sec!=null)return r;const [date,time]=r.time.split(' '),[h,m,v]=time.split(':').map(Number)
 return {...r,id,time,sec:(Number(date.slice(-2))-14)*86400+h*3600+m*60+(v||0)}
}
const quietEnd=0,quakeTime=5*3600+13*60+19
sources.quietEnd={id:'quietEnd',sec:quietEnd,time:'00:00',text:'厉娜后援会号召在 13 日国家公祭日禁娱。'}
sources.quake={id:'quake',sec:quakeTime,time:'05:13',text:'甘肃省白银市会宁县发生 5.8 级地震。'}
// These are times of public reposts, never inferred times of the comments in the images.
const clippingFrames=[2,4].map(i=>review.gallery[i])
for(const g of clippingFrames)sources[g.id]={time:'12.'+g.day+' '+g.time,text:g.text}
const story=[
 ['争论',[
 ['5375104176359726',4,'节目播出后，双方早有争论','12 日凌晨，有人批评厉娜在节目里攻击性太强。'],
 ['5375197328181308',4,'许飞也被翻出旧事','有人批评她当年在节目上质问尚雯婕。']]],
 ['催问',[
 ['5375227514586485',0,'厉娜超话开始催凡士林官宣','“为什么凡士林官方没有官宣娜娜”'],
 ['5375400017923392',0,'当晚，有人抱怨品牌沉默','“厉娜官宣了商务，品牌却在装s”'],
 ['5375733210025168',0,'厉娜粉丝担心凡士林合作有变','“怎么回事啊？有人知道吗？我需要退货吗？”'],
 ['5375790419280834',0,'有人给自己定了退款期限','“十二点后凡士林没有动作的话我会拿着退款买五谷磨房”']]],
 ['预告',[
 ['quietEnd',-1,'12 月 13 日禁娱倡议期结束','厉娜后援会此前要求，公祭日暂停娱乐发帖。'],
 ['5375815718273340',-1,'粉丝预告许飞与天猫合作','超话正文写明，天猫中午 12 点官宣。'],
 ['quake',-1,'甘肃会宁发生 5.8 级地震','当天上午，许飞的旧合照开始在微博传播。'],
 ['5375950747074960',-1,'有人晒出凌晨的预告截图','日程写明，天猫中午 12 点官宣。']]],
 ['合照',[
 ['5375955502629813',1,'上午，旧合照被用来质疑许飞','天猫合作预告后，样本中首次出现所谓的“争议照”。'],
 ['5375984100708359',1,'“许飞和qc关系很好”','4.6 万粉丝的红 V 发了两张图。'],
 ['5375991044379785',1,'“许飞的高质量朋友圈”','相隔 27 分 36 秒，另一位红 V 也发了这张合照。']]],
 ['天猫',[
 ['5375996041102577',-1,'中午，天猫宣布与许飞合作','两篇谈许飞交友的微博，此时都已发出。'],
 ['5375997600073479',2,'天猫官宣六分钟后，厉娜粉丝抵制','“抵制人品差的许飞”获 5,628 赞，未提立场。'],
 ['5376012592350908',0,'“还不官宣吗？我要退款”','一个多小时后，凡士林微博下仍有人催问。']]],
 ['质疑',[
 ['5376033643302024',1,'合照被贴到凡士林微博下','厉娜粉丝拿四人合照追问品牌支持谁。'],
 ['5376034996225557',0,'“还不反击吗？”','同一条厉娜超话帖又问“凡士林的商务真的都没了吗？”'],
 ['5376038797577450',0,'“不是说今天中午官宣”','14:49，厉娜超话里有人追问为什么还没看到。'],
 ['5376061141681893',1,'“飞飞支持港毒”','厉娜粉丝直接指控许飞。合照能证明这一点吗？']]],
 ['施压',[
 ['6b1fb3530000000030002f6f',2,'“天猫难道你的立场也？”','有人在天猫预热视频下贴出合照。'],
 ['5376076194777142',2,'厉娜粉丝在天猫微博下讽刺许飞','16:56 的评论获 1,157 赞。17:18 另一条回复质问天猫。'],
 ['6b1fbc3c0000000032000fce',2,'“有许飞的春晚我不看”','同一条春晚视频下，有人直接点名许飞。']]],
 ['号召',[
 ['5376085955185294',1,'“把这张图铺平许飞评论区”','这条回复指向凡士林评论区的合照。'],
 ['5376086973356561',1,'“可以铺qc那条了水果们”','厉娜超话里，有人追问去哪儿发。发帖人答天猫。'],
 ['5376089979356749',-1,'“还有春晚发了飞飞的视频”','网友晒图时间，图内留言建议去春晚视频。'],
 ['5376096333728170',1,'同一张图，转到天猫话题','同一账号再发 18:04 的评论配图。']]],
 ['回击',[
 ['5376103344506869',1,'同一账号，前后只隔了 25 秒','先让大家退货，接着号召传播许飞的“亏心事”。'],
 ['5376116841251049',0,'凡士林当晚发布合作帖','20:00 发帖，现文称厉娜为“修护大使”。'],
 ['6b1fdfa6000000002c02412b',3,'“严查厉娜及其经纪人”','这句回复针对 20:19 那条许飞与邱晨“同台”的留言。']]],
 ['回应',[
 ['5376127927322697',1,'“永远爱着这片国土”','许飞发微博表明立场，没有点名任何人。'],
 ['5376143155794362',-1,'“也要拉许飞垫背”','网友晒图时间，图中可见厉娜超话。'],
 ['6b200761000000002d0031cc',2,'春晚评论区，一条反讽获 320 赞','36 个账号留下 72 条含“飞飞和好朋友邱晨惊喜同台”的评论。'],
 ['5376350330554245',3,'次日，厉娜粉丝后援会发声','“厉娜粉丝从未编造、传播不实言论。”'],
 ['5376384782303526',3,'“自己的立场还得粉丝代为证明”','有人追问厉娜为什么没有亲自表态。']]]
]
const script=story.flatMap(([chapter,lines])=>lines.map(([id,lane,h,p])=>({chapter,id,lane,h,p,r:record(id)})))
const details=[
 ['5375955502629813','交友争论','顺便送你一张你蒸煮都和港d的美照'],
 ['5375984100708359','4.6 万粉丝的账号发图','许飞和qc关系很好，引起争议'],
 ['5375991044379785','27.8 万粉丝的账号发图','许飞的高质量朋友圈'],
 ['5375997600073479','天猫官宣后出现抵制留言','抵制人品差的许飞'],
 ['5376033643302024','凡士林评论区出现四人合照','你是支持跟gd一起玩的吗？'],
 ['5376061141681893','从交友转到政治指控','飞飞支持港毒'],
 ['6b1faafa0000000034004665','春晚探班视频下的追问','为什么四年后还在和她玩？'],
 ['6b1fb676000000002c033aa1','春晚评论区有人要求审查','请严查，立场面前无偶像'],
 ['6b1fbc3c0000000032000fce','有人点名许飞，表示拒看','有许飞的春晚我不看'],
 ['5376085955185294','凡士林评论区有人号召发图','各位路过的记得以后把这张图铺平许飞评论区'],
 ['5376086973356561','厉娜超话出现扩散号召','可以铺qc那条了水果们'],
 ['5376096333728170','18:04 的评论图在天猫话题重现','这就是飞飞的高质量朋友圈吗？'],
 ['5376097774731284','许飞超话号召支援','商务和春晚评论区支援一下吧！'],
 ['5376103344506869','号召退货 25 秒后，同一作者写道','至于狒狒，大家积极铺设她自己做的亏心事！'],
 ['6b1fdfa6000000002c02412b','同一条春晚视频，出现反向质疑','严查厉娜及其经纪人'],
 ['5376127927322697','许飞公开回应','我身上流着中国人的血，永远爱着这片国土'],
 ['6b1fe8e50000000032000db2','同文留言','恳请严格审查合作艺人'],
 ['5376170092660688','厉娜超话有人劝停','大家不要去讨论对面zzlc的问题哈'],
 ['5376350330554245','厉娜粉丝后援会发声明','厉娜粉丝从未编造、传播不实言论。']
]
export const length=60
export const sections=story.map(([name])=>[name,script.findIndex(x=>x.chapter===name)*length/script.length])
const make=([t,id,h,p,q="",n=""])=>{
 const r=byId.get(id)||review.backdrop[id]
 if(!r.text.includes(q))throw Error('查不到摘录 '+id)
 return {t,id,h,p,q,n,r}
}
export const analysisCredit='Astra 6.3 High 辅助分析'
export const thesis=['《后会友期》播出末期，厉娜引发争议，','粉丝担心凡士林合作告吹之际，','天猫宣布与许飞合作，','厉娜超话里有人号召扩散政治指控，','试图狙击许飞的商务和春晚机会。']
export const findings=[
 '此前双方观众互有批评。这次，厉娜粉丝拿许飞与邱晨的合照质疑她的政治立场，向品牌施压。',
 '12 日起，厉娜粉丝就催凡士林官宣。14 日中午仍没等到消息，超话里开始喊“反击”。当晚 20:00，凡士林发布合作帖。',
 '14 日 00:03，许飞粉丝预告天猫合作。09:18，样本中首次出现拿合照质疑许飞的转发。11:12、11:40，两个万粉账号发图。12:00，天猫官宣。',
 '16:56，厉娜粉丝在天猫微博下讽刺许飞的“高质量朋友圈”，获 1,157 赞。17:57，有人号召把图“铺平许飞评论区”。18:01，厉娜超话再现号召，发帖人随后指明去天猫。',
 '春晚探班帖下，17:16 起，4 个账号发了 10 条许飞与邱晨“惊喜同台”的留言。20:23，“严查厉娜及其经纪人”直接回复了第 10 条。把这条回击说成起因，颠倒了先后。',
 '次日，厉娜粉丝后援会否认粉丝造谣。质疑许飞或号召扩散的 86 个微博账号中，60 个（约 70%）此前在厉娜超话发过帖或公开支持过她。'
]
export const eventTitle='厉娜方攻击许飞政治立场事件'
export const findingsTitle='数据分析结论'
export const findingNote='数据呈现行为模式。先后可查，因果另论。'
const introDuration=3*length/120
const intro={id:'findings',lane:-1,t:0,h:findingsTitle,p:eventTitle+'（'+analysisCredit+'）'+thesis.join('')+findings.join('')+findingNote,q:'',n:'',r:script[0].r}
export const scenes=[intro,...script.map((s,i)=>({...s,t:introDuration+i*(length-introDuration)/script.length,q:'',n:''}))],frames=details.map(([id,h,q],i)=>make([i*length/details.length,id,h,'',q,'']))
// The short film has two title cards, one takeaway and nine evenly timed records.
const highlights=[
 ['5375733210025168','厉娜粉丝担心凡士林合作有变','“我需要退货吗？”'],
 ['5375815718273340','许飞粉丝预告天猫合作','14 日中午 12 点官宣。'],
 ['5375991044379785','两个万粉账号发出同一张合照','11:12、11:40，许飞与邱晨同框。'],
 ['5376033643302024','厉娜粉丝拿合照质问凡士林','“你是支持跟gd一起玩的吗？”'],
 ['5376085955185294','“铺平许飞评论区”','有人号召大家去发这张合照。'],
 ['5376086973356561','厉娜超话里也有人号召','有人问“哪里？”，作者答“天🐱”。'],
 ['6b1fdfa6000000002c02412b','春晚帖下出现回击','“严查厉娜及其经纪人”'],
 ['5376127927322697','许飞发文澄清','“永远爱着这片国土”'],
 ['5376350330554245','次日，厉娜粉丝后援会否认造谣','“厉娜粉丝从未编造、传播不实言论。”']
]
const titleCard={id:'opening',h:'针对许飞的政治构陷与网暴',p:'厉娜超话里的公开动员',q:'',n:'',t:0,r:script[0].r}
export const cuts=[titleCard,
 { ...intro,t:4,h:'数据结论',p:'有人号召把合照发到许飞评论区，又有人指明去天猫。次日，后援会否认粉丝造谣。' },
 ...highlights.map(([id,h,p],i)=>{
  const source=scenes.find(s=>s.id===id)
  if(!source)throw Error(id)
  return {...source,t:10+i*46/highlights.length,h,p}
 }),
 {...titleCard,id:'closing',t:56,r:script.at(-1).r}]
export const at=(data,t,short=false)=>(data?frames:short?cuts:scenes).findLast(s=>s.t<=t)
const art=new Image()
art.src=globalThis.birdImages?.['flight.webp']||'./flight.webp'
const photos={
 '5376089979356749':'5376089979356749-3.jpg',
 '5376143155794362':'5376143155794362-2.jpg',
 '5375815718273340':'tmall-fan.jpg',
 '5375950747074960':'tmall-schedule.jpg',
 '5375955502629813':'0918.jpg',
 '5375984100708359':'5375984100708359-1.jpg',
 '5375991044379785':'5375991044379785-1.jpg',
 '5376033643302024':'group.jpg',
 '6b1fb3530000000030002f6f':'6b1fb3530000000030002f6f.webp',
 '5376085955185294':'group.jpg',
 '5376096333728170':'same-fb28157143b4.jpg',
 '5376127927322697':'singer-evening.png'
}
export function evidenceFor(data,t,short=false){
 const id=!data&&t>=length&&!short?'5376085955185294':at(data,t,short).id
 const page=proofs[id]
 if(!page)return []
 const media=photos[id]
 const list=[{id,...page}]
 if(page.followup)list.push({id:'5376087707617436',...page.followup})
 if(media&&media!==page.file){
  const type=clippingFrames.some(g=>g.id===id)||id==='5375950747074960'?'网友转载截图':id==='5376085955185294'?'父评论配图':id.startsWith('6b')||id==='5376033643302024'?'评论配图':'原帖配图'
  list.unshift({id,file:media,type,url:page.url})
 }
 return list
}
const images={...Object.fromEntries(Object.entries(proofs).map(([id,p])=>[id,p.file])),...photos}
const thumbs=new Map(),pending=new Map()
export function loadThumb(id){
 const file=images[id]
 if(!file||thumbs.has(id))return
 if(!pending.has(id)){
  const img=new Image()
  img.src=globalThis.birdImages?.[file]||'./'+file
  pending.set(id,img.decode().then(()=>{thumbs.set(id,img)})
   .catch(()=>{}).finally(()=>pending.delete(id)))
 }
 return pending.get(id)
}
// Only the offline film export needs every frame before it starts.
export const ready=()=>Promise.all([
 art.decode(),document.fonts.load('650 34px SongBird'),
 ...(globalThis.birdImages?Object.keys(images).map(loadThumb):[])
])
const ink='#fff1cf',light='#dce8ff',rose='#ff9281',gold='#ffda85',aqua='#6de5ff'
const sans='system-ui,"PingFang SC",sans-serif',song='SongBird,serif',numbers='Georgia,serif'
const dates=s=>s>=86400?'12 月 15 日':'12 月 14 日'
const clock=t=>[Math.floor(t/3600)%24,Math.floor(t/60)%60,Math.floor(t)%60].map(i=>String(i).padStart(2,'0')).join(':')
const names=['合照转传','凡士林','天猫合作','动员劝阻','许飞回应','春晚探班','归责反讽','厉娜一方','后援会','七一争议']
const order=[0,1,2,5,3,9,7,4,6,8]
const lo=rows[0].sec,hi=rows.at(-1).sec
// The lead-in has its own compact scale. From midnight on, equal hours
// occupy equal widths, independently of how many story cards they contain.
const prelude=.16
export function storyFraction(sec){
 return sec<0?prelude*Math.max(0,1+sec/172800):prelude+(1-prelude)*Math.min(1,sec/hi)
}
const same=new Set(analysis.groups[1].ids)
const stats=[],actors=new Set(),lanes=Array(10).fill(0)
let repeat=0
const influential=a=>a?.verified==='red'||(a&&big(a,1000))
const marks=rows.map(r=>{
 actors.add(r.account);lanes[r.lane]++
 if(same.has(r.id))repeat++
 stats.push({actors:actors.size,counts:lanes.slice(),repeat})
 const tone={criticXu:0,urgeXu:0,defendXu:1,criticLi:2,urgeLi:2,defendLi:3}[r.signal]
 return {t:r.sec,k:order.indexOf(r.lane),id:r.id,tone,star:influential(accounts[r.account])}
})
function lastIndex(time){
 let a=0,b=marks.length
 while(a<b){let m=(a+b)>>1;if(marks[m].t<=time)a=m+1;else b=m}
 return a-1
}
export function position(data,t,short=false){
 const list=data?frames:short?cuts:scenes,s=at(data,t,short),i=list.indexOf(s),next=list[i+1]
 const u=Math.max(0,Math.min(1,(t-s.t)/((next?.t??60)-s.t)))
 const start=s.r.sec??lo,end=next?.id==='closing'?hi:next?.r.sec??hi
 let time=start+Math.max(0,end-start)*u
 if(short&&s.id==='closing')time=hi
 return {s,i,time,idx:lastIndex(time)}
}
const lead=['5375227514586485','5375400017923392','5375644038859288','5375658852354876','5375733210025168','5375790419280834']
const brandRoots=new Set(['6b1f780e000000002a007a63','7719020344019019761','7719361194738550374','5375996041102577'])
const curated=selected.map(ids=>ids.map(record))
const gala=rows.filter(r=>r.root==='6b14e0c1000000000901e9ca'&&['评论','回复'].includes(r.kind)&&r.sec>=0&&r.sec<172800)
export const galaCount=gala.length
const business=[...extra,...rows].filter(r=>brandRoots.has(r.root)&&['评论','回复'].includes(r.kind))
const pressures=new Set(labels['合作质疑'])
export const businessCount=business.length
export const addedCount=extra.length
const xuSupport=new Set(labels['声援许飞'])
const liSupport=new Set(labels['声援厉娜'])
const tones=new Map(['质疑许飞','声援许飞','质疑厉娜','声援厉娜'].flatMap((label,i)=>labels['色·'+label].map(id=>[id,i])))
tones.set('5375733210025168',3)
const debate=[null,[...xuSupport],[...business,...gala].map(r=>r.id),[...liSupport]]
const allBusiness=new Map([...business,...gala].map(r=>[r.id,r]))

export const shortLanes=[[...lead.map(record),...curated[0],...Object.keys(brandFollowup).map(record)].sort((a,b)=>a.sec-b.sec),curated[1],business.filter(r=>pressures.has(r.id)),curated[2].sort((a,b)=>a.sec-b.sec),Object.keys(publicDebate).map(record)].map(list=>list.map(r=>({...r,star:influential(accounts[r.account])||publicDebate[r.id]?.followers>=1000})))
// These mention the brand’s position or the manager alone, not Li’s own views.
const otherTargets=new Set(['5376055745446063','5376108902223019','5376175086243484','5376327681312266'])
export const surrounding=[null,'xu',null,'li',null].map((key,k)=>{
 const omit=new Set(shortLanes[k].map(r=>r.id))
 return [...new Set([...(review.mentions.hits[key]||[]),...(debate[k]||[]),...scenes.filter(s=>s.lane===k).map(s=>s.id)])].filter(id=>!omit.has(id)&&!(k===3&&otherTargets.has(id))).map(id=>allBusiness.get(id)||record(id))
})
// Precompute stable stacks. A point never jumps when another comment arrives.
export const lanesOrder=[4,0,1,2,3]
export const debateCounts=Object.fromEntries(['声援许飞','声援厉娜','攻击许飞','攻击厉娜'].map(tone=>[tone,Object.values(publicDebate).filter(r=>r.tone===tone).length]))
const supporters=debateCounts.声援许飞+debateCounts.声援厉娜
const percent=n=>supporters?Math.round(100*n/supporters)+'%':'—'
const baselines=[436,535,684,816,323]
const heads=[378,467,616,766,282]
export const minLikes=25
const eligible=r=>likeCounts[r.id]>=minLikes
export const popularComments=[...allBusiness.values()].filter(eligible)
const stackCache=new Map()
function stackLayout(width,includeZero){
 const cacheKey=width+':'+includeZero
 if(stackCache.has(cacheKey))return stackCache.get(cacheKey)
 const layout=shortLanes.map((entries,k)=>{
  const pitch=k===2?6:8,bins=new Map(),result=[]
  for(const r of [...entries,...surrounding[k]].sort((a,b)=>a.sec-b.sec)){
   
   if(k===2&&!includeZero&&likeCounts[r.id]===0)continue
   const px=width*storyFraction(r.sec),tone=tones.get(r.id)
   const direction=tone===undefined?0:tone===1||tone===2?1:-1
   const col=Math.round(px/pitch),ix=col+','+direction
   if(!bins.has(ix))bins.set(ix,[])
   bins.get(ix).push({r,px:col*pitch,direction})
  }
  const room=[23,42,43,15,20][k],unit=k===2?6:8
  const weight=r=>k===2&&eligible(r)?4:1
  const peak=Math.max(1,...Array.from(bins.values(),group=>group[0].direction?group.reduce((sum,{r})=>sum+weight(r),0):0))
  for(const group of bins.values()){
   let used=0
   group.forEach(({r,px,direction})=>{
    const size=weight(r),j=used+(size-1)/2
    used+=size
    const cells=Math.floor(room/unit)
    const tier=Math.min(j,Math.round(cells*Math.log1p(j)/Math.log1p(peak)))
    result.push({r,px,py:baselines[k]+direction*((k===2?5:8)+tier*unit)})
   })
  }
  return result.sort((a,b)=>a.r.sec-b.r.sec)
 })
 stackCache.set(cacheKey,layout)
 return layout
}
// Measure only once per format. The web page, both players and saved stills
// use the same six entries. Keep timestamps and closing punctuation intact.
const introLayouts=new Map()
function findingsLayout(c,wide,width){
 if(introLayouts.has(wide))return introLayouts.get(wide)
 const start=wide?279:310, bottom=861, gap=wide?16:13
 const parts=findings.map(text=>text.match(/(?:[“（《]?(?:[0-9]+(?::[0-9]+|%)?|.)[，。！？、”）》]*)/gu))
 for(let size=wide?25:21;size>=10;size-=.5){
  c.font='500 '+size+'px '+sans
  const blocks=parts.map(tokens=>{
   function wrap(limit){
   const lines=[]
   let row=''
   for(const token of tokens){
    if(row&&c.measureText(row+token).width>limit){
     lines.push(row.trimEnd())
     row=''
    }
    row+=(row?token:token.trimStart())
   }
   if(row)lines.push(row)
   return lines
   }
   const lines=wrap(width)
   if(lines.length<2||c.measureText(lines.at(-1)).width>width*.48)return lines
   for(let limit=width*.8;limit<width;limit+=size*.5){
    const balanced=wrap(limit)
    if(balanced.length===lines.length)return balanced
   }
   return lines
  })
  const lineHeight=size*1.43
  const free=bottom-start-(blocks.flat().length-1)*lineHeight
  if(free>=gap*(blocks.length-1)){
   const plan={blocks,start,size,lineHeight,gap:free/(blocks.length-1)}
   introLayouts.set(wide,plan)
   return plan
  }
 }
 throw Error('结论超出画布')
}
export function render(canvas,data,t,wide=false,still=false,includeZero=false,short=false){
 const W=wide?1000:540,H=960,c=canvas.getContext('2d',{alpha:false})
 if(canvas.width!==W*2||canvas.height!==1920){canvas.width=W*2;canvas.height=1920}
 const {s,i,time,idx}=position(data,t,short),a=stats[idx],rel=t-s.t
 const pad=wide?76:35,R=W-pad,span=R-pad
 c.setTransform(2,0,0,2,0,0);c.fillStyle='#072b99';c.fillRect(0,0,W,H)
 if(art.naturalWidth)c.drawImage(art,0,0,797,941,0,0,W,H)
 function line(text,x,y,size,col=ink,weight=590,font=song,width=span,gap=1.48,align='left'){
  c.textAlign=align;c.font=weight+' '+size+'px '+font;c.fillStyle=col
  let l=''
  for(const z of text){
   if(z==='\n'||(c.measureText(l+z).width>width&&!'，。！？’”'.includes(z))){c.fillText(l,x,y);y+=gap*size;l=''}
   if(z!=='\n')l+=z
  }
  c.fillText(l,x,y);return y
 }
 function star(x,y,r,color,four=false){
  c.beginPath()
  const n=four?8:10
  for(let j=0;j<n;j++){
   const k=j*2*Math.PI/n,d=j%2?r*(four?.23:.48):r
   c.lineTo(x+Math.sin(k)*d,y-Math.cos(k)*d)
  }
  c.closePath();c.fillStyle=color;c.fill()
 }
 function landscape(y){
  const h=H-y,w=h*1.025
  if(art.naturalWidth)c.drawImage(art,732,20,940,921,W-w,y,w,h)
 }
 const palette=['#ff7069','#49edb2',gold,'#d6b4ff']
 const evidence=evidenceFor(data,t,short)[0]
 function graph(){
  const left=pad+91,right=R-51,x=v=>left+(right-left)*(v-lo)/(hi-lo)
  const first=178,step=48,last=first+step*9,front=x(time)
  c.fillStyle='#091a693d'
  for(let i=0;i<10;i++){
   const y=first+i*step
   if(i%2===0)c.fillRect(pad-6,y-23,span+12,46)
  }
  for(const [v,label] of [[43200,'12:00'],[64800,'18:00'],[86400,'12/15'],[108000,'06:00'],[129600,'12:00']]){
   c.fillStyle=v===86400?'#fff1cf75':'#c5dbff30'
   c.fillRect(x(v),151,1,last-128)
   line(label,x(v),655,16,light,540,sans,68,1,'center')
  }
  order.forEach((lane,i)=>{
   const y=first+i*step
   line(names[lane],pad,y+6,19,ink,620,song,90)
   line(String(a.counts[lane]),R,y+7,21,ink,600,numbers,61,1,'right')
   c.fillStyle='#ccddff50';c.fillRect(left,y,right-left,1)
  })
  const vs=[],positions=new Map()
  let focus
  for(let j=0;j<=idx;j++){
   const p=marks[j],k=p.k,px=x(p.t),base=first+k*step
   const tone=tones.get(p.id)??p.tone
   if(tone==null){c.fillStyle='#84b4ff96';c.fillRect(px-1,base-1.6,2,3.2);if(p.id===s.id)focus=[px,base];continue}
   const up=tone===0||tone===3,key=(k*2+Number(up))*10000+Math.floor(px/6)
   const n=positions.get(key)||0;positions.set(key,n+1)
   const py=base+(up?-1:1)*(5+5.8*(n%3))
   if(p.id===s.id)focus=[px,py]
   if(p.star)vs.push([px,py,palette[tone]])
   c.beginPath();c.arc(px,py,eligible(rows[j])?4.6:2.8,0,7);c.fillStyle=palette[tone];c.fill()
  }
  const seen=[]
  for(const [px,py,color] of vs){
   if(seen.some(([u,v])=>Math.hypot(u-px,v-py)<14))continue
   seen.push([px,py]);c.beginPath();c.arc(px,py,7,0,7);c.fillStyle=color;c.fill()
   line('V',px,py+4,11,'#0b2368',850,sans,16,1,'center')
  }
  c.fillStyle='#fff2ccbb';c.fillRect(front,151,1.6,last-128)
  if(focus){c.strokeStyle=ink;c.lineWidth=2.2;c.beginPath();c.arc(...focus,10,0,7);c.stroke()}
  ;['↑攻击许飞','↑声援厉娜','↓攻击厉娜','↓声援许飞'].forEach((txt,j)=>{
   const xx=pad+span*j/4
   c.fillStyle=palette[[0,3,2,1][j]];c.beginPath();c.arc(xx+6,685,5,0,7);c.fill()
   line(txt,xx+17,691,17,ink,530,sans)
  })
 }
 function photoAt(id,cy){
  const photo=thumbs.get(id)
  if(!photo)return
  const w=span*.29
  const [a,b]=id==='5376143155794362'?[.81,1]:id==='5376089979356749'?[.52,.66]:[0,1]
  const srcH=photo.naturalHeight*(b-a),scale=Math.min(w/photo.naturalWidth,122/srcH)
  const pw=photo.naturalWidth*scale,ph=srcH*scale
  c.drawImage(photo,0,a*photo.naturalHeight,photo.naturalWidth,srcH,R-w/2-pw/2,cy-ph/2,pw,ph)
  if(evidence)line(evidence.type,R-w/2,cy+80,15,light,530,sans,w,1,'center')
 }
 if(short&&!data&&['opening','closing','findings'].includes(s.id)){
  const takeaway=s.id==='findings'
  if(art.naturalWidth)c.drawImage(art,732,20,940,921,W-(wide?630:530),H-(wide?616:520),wide?630:530,wide?616:520)
  const block=takeaway?['有人号召把合照发到许飞评论区，','又有人指明去天猫。','次日，后援会否认粉丝造谣。']:['厉娜超话里的公开动员','针对许飞的政治构陷与网暴']
  line(takeaway?'数据结论':'2026 / 12 / 14 — 15',pad,190,wide?27:22,gold,620,sans)
  for(const [index,str] of block.entries()){
    c.font='700 36px '+song
    const max=takeaway?(wide?41:32):(wide?55:41)
    const size=Math.min(max,36*span/c.measureText(str).width)
    line(str,pad,277+index*(wide?74:58),size,ink,700,song,span+4)
  }
  return s
 }
 if(!data&&s.id==='findings'){
  line(eventTitle,pad,56,wide?38:30,'#ffffff',740,song)
  line(findingsTitle,pad,99,wide?35:28,'#ffffff',740,song)
  line('（'+analysisCredit+'）',pad+(wide?224:182),98,wide?19:15,light,520,sans,span-182)
  const headlines=wide?[thesis.slice(0,2).join(''),thesis.slice(2,4).join(''),thesis[4]]:thesis
  c.font='650 30px '+song
  const size=Math.min(wide?30:23,30*span/Math.max(...headlines.map(str=>c.measureText(str).width)))
  headlines.forEach((str,j)=>line(str,pad,(wide?145:143)+j*(wide?41:28),size,ink,650,song))
  line(findingNote,pad,919,wide?23:16,gold,570,sans,span)
  const offset=wide?49:36
  const plan=findingsLayout(c,wide,span-offset)
  let y=plan.start
  plan.blocks.forEach((block,j)=>{
   line(String(j+1).padStart(2,'0'),pad,y,plan.size+1,gold,600,numbers)
   c.font='500 '+plan.size+'px '+sans
   c.fillStyle=light
   for(const row of block){
    c.fillText(row,pad+offset,y)
    y+=plan.lineHeight
   }
   y+=plan.gap
  })
  return s
 }
 if(data){
  line(dates(time),pad,59,22,ink,620)
  line('累计发言',W*.56,59,18,light,470,sans,110,1,'center')
  line('涉及账号',R,59,18,light,470,sans,110,1,'right')
  line(clock(time),pad,119,49,ink,550,numbers)
  line((idx+1).toLocaleString('en-US'),W*.56,117,39,ink,550,numbers,135,1,'center')
  line(a.actors.toLocaleString('en-US'),R,117,39,ink,550,numbers,135,1,'right')
  graph()
  const h=s.id==='6b1fe8e50000000032000db2'?'春晚评论区，同一句话已出现 '+a.repeat+' 次':s.h
  const fit=(str,y,size,col,weight,font)=>{
   c.font=weight+' '+size+'px '+font
   const w=span*.68
   line(str,pad,y,Math.min(size,size*w/c.measureText(str).width),col,weight,font,w+3)
  }
  fit(h,750,wide?30:24,ink,660,song)
  line('“'+s.q+'”',pad,797,wide?25:21,gold,560,song,span*.67,1.34)
  fit('12/'+(14+Math.floor(s.r.sec/86400))+'  '+s.r.time+'   '+platforms[s.r.platform]+' · '+s.r.kind,905,18,light,450,sans)
  photoAt(s.id,810)
 }else{
  const final=t>=length
  const photo=thumbs.get(final?'5376085955185294':s.id)
  const titleWidth=photo?span*.67:span
  const title=(str,y,size,color,weight,font)=>{
   c.font=weight+' '+size+'px '+font
   line(str,pad,y,size*Math.min(1,titleWidth/c.measureText(str).width),color,weight,font,titleWidth+5)
  }
  c.save()
  photoAt(final?'5376085955185294':s.id,87)
  title(final?'12/14 — 12/15 15:06':((s.r.sec<0?'前情 · ':'')+'12/'+(14+Math.floor(s.r.sec/86400))+'    '+(s.r.precision==='minute'?s.r.time.slice(0,5):s.r.time)),54,wide?23:20,gold,550,sans)
  title(final?'有人号召去许飞评论区发图':s.h,111,wide?52:40,ink,730,song)
  title(final?'17:57，留言指向许飞与邱晨的合照。':s.p,160,wide?32:26,light,510,sans)
  c.restore()
  const current=time,x0=pad+10,x1=R-9,dx=x1-x0
  const x=v=>x0+dx*storyFraction(v)
  function badge(px,py,col){
   c.beginPath();c.arc(px,py,7.8,0,7);c.fillStyle=col;c.fill()
   line('V',px,py+4,12,'#0b2368',850,sans,27,1,'center')
  }
  const purple=palette[3]
  const tint=(r,k)=>{
   const tone=tones.get(r.id)
   if(k===3&&tone<2||k===1&&tone>=2)return null
   return palette[tone]
  }
  const front=x(current)
  const labs=['厉娜凡士林商务催官宣','攻击许飞政治立场','许飞 × 天猫、春晚评论区','攻击厉娜政治立场','微博公开讨论基线']
  if(!final){
   const glow=c.createLinearGradient(front-27,0,front,0)
   glow.addColorStop(0,'#fff4d000');glow.addColorStop(1,'#fff4d02c')
   c.fillStyle=glow;c.fillRect(front-16,294,16,552)
   c.fillStyle='#ffe19fc9';c.fillRect(front,294,1.6,552)
  }
  // Identical horizontal anchors for the header, guides and time labels.
  const milestones=[
   [quietEnd,'禁娱结束','12/14 00:00','right','right'],
   [record('5375815718273340').sec,'天猫预告','00:03','left','left'],
   [43200,'凡士林预期官宣','≈12:00','center','center'],
   [record('5376127927322697').sec,'许飞发文澄清','12/14 20:44','left','center']
  ]
  for(const [v,label,stamp,align,bottom] of milestones){
   const px=x(v)
   const at=(side)=>px+(side==='right'?-4:side==='left'?4:0)
   line(label,at(align)+(align==='center'&&!wide?8:0),225,wide?22:15,gold,620,sans,span*.28,1,align)
   line(stamp,at(bottom),880,wide?21:14.5,light,570,sans,span*.28,1,bottom)
   c.fillStyle=gold
   c.fillRect(px-.75,850,1.5,9)
   c.save();c.strokeStyle=current>=v?'#ffda85b0':'#ffda855e'
   c.lineWidth=1.4
   c.setLineDash([4,5]);c.beginPath();c.moveTo(px,234);c.lineTo(px,257)
   for(const k of lanesOrder){c.moveTo(px,heads[k]+7);c.lineTo(px,k===lanesOrder.at(-1)?842:heads[lanesOrder[lanesOrder.indexOf(k)+1]]-27)}
   c.stroke();c.restore()
  }
  const layout=stackLayout(dx,includeZero)
  for(const k of lanesOrder){
   const y=baselines[k]
   if(k===4){
    const segments=[['微博公开讨论基线（',ink],['挺许飞约 '+percent(debateCounts.声援许飞),aqua],[' · ',light],['挺厉娜约 '+percent(debateCounts.声援厉娜),purple],['）',ink]]
    let tx=pad
    const fs=wide?25:18
    for(const [label,color] of segments){
     line(label,tx,heads[k],fs,color,620,sans)
     tx+=c.measureText(label).width
    }
   }else line(labs[k],pad,heads[k],wide?25:21,ink,620,song)
   c.fillStyle='#e2eaff55';c.fillRect(x0,y,dx,1)
   c.fillStyle=light+'99';c.fillRect(x0,y,front-x0,1)
   let hit=null
   const stars=[],popular=[]
   for(const {r,px:offset,py} of layout[k]){
    if(r.sec>current)break
    const px=x0+offset,fill=tint(r,k),v=r.star||influential(accounts[r.account])
    if(r.id===s.id)hit=[px,py,fill,v]
    const high=k===2&&eligible(r)
    if(!fill){
     c.fillStyle='#508be3'
     if(high){c.beginPath();c.arc(px,py,6,0,7);c.fill()}
     else c.fillRect(px-1,py-2,2,4)
     continue
    }
    if(v)stars.push([px,py,fill,accounts[r.account]?.verified==='red'||r.id===s.id])
    if(high){popular.push([px,py,fill]);continue}
    c.fillStyle=fill;c.beginPath();c.arc(px,py,3,0,7);c.fill()
   }
   for(const [px,py,fill] of popular){
    c.beginPath();c.arc(px,py,6,0,7)
    c.strokeStyle='#08257e';c.lineWidth=1.6;c.stroke();c.fillStyle=fill;c.fill()
   }
   const placed=[]
   for(const args of stars.sort((a,b)=>Number(b[3])-Number(a[3]))){
    if(!args[3]&&placed.some(([u,v])=>Math.hypot(args[0]-u,args[1]-v)<18))continue
    placed.push(args);badge(...args)
   }
   if(hit&&!final&&s.lane===k){
    const [hx,hy,color,v]=hit
    c.save();c.translate(hx,hy);c.lineWidth=3;c.strokeStyle=gold;c.lineCap='round'
    c.fillStyle='#08257e';c.beginPath();c.arc(0,0,13,0,7);c.fill()
    if(v&&color)badge(0,0,color)
    else {c.fillStyle=color||gold;c.beginPath();c.arc(0,0,6,0,7);c.fill()}
    for(let j=0;j<4;j++){
     c.beginPath();c.moveTo(-6,-16);c.lineTo(-16,-16);c.lineTo(-16,-6);c.stroke();c.rotate(Math.PI/2)
    }
    c.restore()
   }
  }
  line('12/15 15:06',x1,880,wide?21:14.5,light,570,sans,span*.28,1,'right')
  c.fillStyle=gold;c.fillRect(x1-.75,850,1.5,9)
  ;[['攻击许飞',palette[0]],['声援厉娜',purple],['攻击厉娜',gold],['声援许飞',palette[1]]].forEach(([txt,color],j)=>{
    const xx=pad+j*span/4,yy=922
    c.beginPath();c.arc(xx+7,yy-6,6,0,7);c.fillStyle=color;c.fill()
    line((j<2?'↑':'↓')+txt,xx+19,yy,wide?23:18,ink,570,sans)
  })

 }
 return s
}
