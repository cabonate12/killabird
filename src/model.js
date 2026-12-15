import data from './data.json'
export const {rows,lanes,titles,platforms,accounts,calls,relations,coverage,analysis,review}=data
export const clock=m=>String(Math.floor(m%1440/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
export const date=m=>m<1440?'12.14':'12.15'
export const num=n=>n.toLocaleString('en-US')
export const label=x=>x.name||'账号 '+String(x.account).padStart(4,'0')
export const getTitle=x=>titles[x.root]||titles[x.id]||lanes[x.lane]+' · '+platforms[x.platform]
export const toneNames={criticXu:'质疑许方',urgeXu:'动员针对许方',defendXu:'声援许方',criticLi:'质疑厉方',urgeLi:'动员针对厉方',defendLi:'声援厉方',unclear:'其他或未判'}
export const toneColors={criticXu:'#ff7069',urgeXu:'#ff443f',defendXu:'#49edb2',criticLi:'#ffda85',urgeLi:'#ffb645',defendLi:'#d6b4ff',unclear:'#72869b'}
export const big=(a,limit)=>a.followers!=null&&a.followers>=limit
export const photos={
 '5375955502629813':['0918.jpg','09:18 转发短链原图'],
 '5376051858378567':['1541.jpg','15:41 评论所附报道截图'],
 '5376096477647437':['reply-source.png','18:39 原帖与跟评'],
 '5375957252702964':['versions/5375957252702964.png','初版与修改记录'],
 '5375984100708359':['music.png','11:12 微博原页'],
 '5375991044379785':['article.png','五图帖原页'],
 '5376033643302024':['group.jpg','14:29 主评原图'],
 '5376085955185294':['group.jpg','回复所指的主评配图'],
 '5376052639827185':['repost.png','微博转发原页'],
 '5376086932197264':['5376086932197264-2.jpg','18:01:10 附图二'],
 '5376086973356561':['call.png','超话原帖'],
 '5376087707617436':['call.png','查看所回复的超话帖'],
 '5376091856570015':['online.jpg','当晚晒图'],
 '5376101209868920':['task.png','支援帖后续页面'],
 '5376127927322697':['singer.png','许飞回应原帖'],
 '5376168402617864':['5376168402617864.png','主持人劝阻帖'],
 '5376350330554245':['declaration.png','后援会声明原帖']
}
export const moments=[
 ['5375955502629813','夜景合照','凌晨许飞粉丝预告天猫合作。上午，一个曾为厉娜辩护的账号贴出四人合照，质疑许飞的交友。同一账号约七分钟后在另一帖点名邱晨。'],
 ['5375957252702964','交友质疑','一次转发里出现了邱晨的名字。编辑史可以核对，初版已有这一指称。'],
 ['5375984100708359','双图出现','第一张图里嵌着一张四人合照。此时讨论集中在许飞和谁来往。'],
 ['5375991044379785','五图传播','另一账号独立发布五张图。两帖有相同画面，未发现直接转发关系。'],
 ['5375997600073479','抵制留言','天猫官宣后约六分钟，评论里有人抵制许飞，使用的是人品措辞。'],
 ['5376033643302024','追问品牌','有人把合照单独贴进凡士林的评论区，质问品牌。'],
 ['7719055964800107323','抖音旧片','一条第三方发布的央视旧素材视频下出现了带图的交友指控。'],
 ['5376046913552805','并列两图','同一评论串出现七一微博和聊天截屏。两张图后来被拼在一起。'],
 ['6b1faafa0000000034004665','春晚探班','12 月 6 日的春晚探班视频下，已有评论追问许飞为何还与对方来往。'],
 ['5376073068972785','反对牵连','同一串回复里，也有人反对把其他人卷入争论。'],
 ['6b1fb3530000000030002f6f','质疑天猫','小红书已有对天猫立场的质问。该句没有点名艺人，早于微博的扩散号召。'],
 ['6b1fb3ea000000002c0246d0','同文出现','春晚探班评论区出现同台文案。'],
 ['6b1fb5da000000002c011832','质疑身份','春晚探班视频下，一条评论将加拿大与军人身份联系起来。此时距离凡士林评论区的号召还有约 33 分钟。'],
 ['6b1fb676000000002c033aa1','要求严查','春晚视频下，一条留言提到立场，要求严查。该句没有点名。'],
 ['5376079571190878','邀请看合照','同一秒，同一账号在交友讨论帖下留下同文评论和转发，邀请大家看合照。'],
 ['6b1fbc3c0000000032000fce','拒看春晚','在凡士林评论区出现铺图号召之前，已有评论直接点名许飞并表示拒看。'],
 ['5376085955185294','指定去处','这条回复指向下午的四人合照，并明确提出把图发到许飞评论区。'],
 ['5376086973356561','超话号召','距凡士林评论区的号召 4 分 03 秒，另一个账号在厉娜超话发帖。原帖无配图。'],
 ['5376087655974780','评论附图','有人在这条号召下贴图。同一个账号随后在天猫话题帖里再次使用了它。'],
 ['5376087707617436','回复地点','有人问“哪里？”上条号召的发帖者回复“天🐱”。'],
 ['5376092891513899','同台文案','同一账号在微博使用与春晚评论区相同的文案。'],
 ['5376096333728170','同图再现','这条微博的第二张图与 18:04 评论附图逐字节相同。两条记录来自同一账号。'],
 ['5376096477647437','号召回击','原帖全文与作者跟评。'],
 ['5376097774731284','支援评论区','许飞超话号召支援商务与春晚评论区。'],
 ['5376101209868920','支援任务','许飞一方也发布支援任务。这里展示编辑史中可查的初版。'],
 ['5376101608063128','召集好评','厉娜超话发出评论区倡议。'],
 ['5376103238605086','要求退货','作者号召退货。'],
 ['5376103344506869','转向艺人','同一作者另发一条跟评。'],
 ['5376105643247340','模板提议','原作者补充。'],
 ['6b1fdfa6000000002c02412b','另一方向','同一条春晚视频下，也有留言要求严查厉娜及其经纪人。'],
 ['5376127927322697','本人回应','许飞公开表态，没有点名争议由谁发起。'],
 ['6b1fe8e50000000032000db2','审查留言','春晚视频下出现要求审查合作艺人的相同措辞，句中没有指名对象。'],
 ['5376136527741810','希望停战','有人劝双方停手，同时主张“一致对外”。'],
 ['5376170092660688','明确劝阻','厉娜超话出现劝阻讨论对方政治立场的帖子。'],
 ['6b207d79000000002d003a3f','追问对象','这条回复明确提到厉娜和经纪人。上层评论没有点名。'],
 ['5376350330554245','后援会声明','厉娜后援会否认编造、传播不实言论。声明不能代替逐条核对个人发言。']
]
export const byId=new Map(rows.map(x=>[x.id,x]))
export const groupBy=(a,key)=>{const map=new Map();for(const x of a){const k=key(x);if(k==null)continue;if(!map.has(k))map.set(k,[]);map.get(k).push(x)}return map}
export const byActor=groupBy(rows,x=>x.account),children=groupBy(rows,x=>x.parent)
export const start=rows[0].minute,end=rows.at(-1).minute
export const stops=moments.map(([id,title,note],i)=>({x:byId.get(id),title,note,i}))
export const chapters=stops.filter(s=>['夜景合照','追问品牌','春晚探班','指定去处','超话号召','同图再现','本人回应','后援会声明'].includes(s.title))
export const primary=byId.get('5376086973356561')
export const distinct=a=>new Set(a.map(x=>x.account)).size
export const minuteMap=groupBy(rows,x=>x.minute)
export const bins=Array.from({length:end+1},(_,m)=>({list:minuteMap.get(m)||[]}))
export const localTime=m=>date(m)+' '+clock(m)
export const textOf=x=>x.text.replace(/http[s]?:\/\/t.cn\/\S+/g,'〔短链〕').replaceAll('','')||'〔未取得文字，可能含配图〕'

export const sideName={li:'支持厉娜',xu:'支持许飞',both:'均有支持',none:'有记录待判',unknown:'资料不足'}
export const sideColors={li:['#ffa1a6','#ff727d','#ff525f'],xu:['#c7efff','#9ee4ff','#79d8ff'],both:['#c5a9ff'],none:['#e2e8ef'],unknown:['#8295ab']}
export const roleName={normal:'普通发言',call:'号召',done:'自述行动',quote:'转述',stop:'劝阻',ask:'提问',clarify:'补充说明'}
export const symbols={normal:'●',call:'◆',done:'◎',quote:'◇',stop:'▽',ask:'●',clarify:'●'}
export const ordinal=['normal','ask','clarify','quote','stop','done','call']
export const colorOf=a=>{
 const [x,y]=a.days,palette=sideColors[a.side],d=Math.max(x,y)
 return palette[d>=5?2:d>=2?1:0]||palette[0]
}
export const radius=a=>a.followers?Math.min(10,2.5+Math.max(0,Math.log10(a.followers)-2)*1.4):2.5
export const groups=new Map(),direct=new Map()
for(const r of relations){
 if(!r.ids){direct.set(r.target,r);continue}
 for(const id of r.ids){
   if(!groups.has(id))groups.set(id,[])
   groups.get(id).push(r)
   if(r.file&&!photos[id])photos[id]=[r.file,'同一附件 · '+r.sha.slice(0,10)]
 }
}
export const related=(list,kind)=>[...new Set(list.flatMap(x=>groups.get(x.id)||[]))].filter(q=>!kind||q.type===kind)
export const order=[0,1,2,5,3,9,7,4,6,8]
export const callList=rows.filter(r=>calls[r.id])
export const directRows=x=>{
 const seen=new Set([x.id]),arr=[x]
 for(const a of arr)for(const b of children.get(a.id)||[]){
   if(!seen.has(b.id)&&direct.has(b.id)){seen.add(b.id);arr.push(b)}
 }
 return arr.sort((a,b)=>a.sec-b.sec)
}
export function sample(source){
 const known=new Set(),per=groupBy(source,x=>x.minute),times=[...per.keys()]
 const timeline=Array.from({length:end+1},(_,i)=>{
   const list=per.get(i)||[],before=known.size
   for(const a of list)known.add(a.account)
   return {list,added:known.size-before,cum:known.size,n:distinct(list)}
 })
 return {timeline,times,total:known.size}
}
