import React,{useState} from 'react'
import {review,byId,rows,clock,date,textOf,distinct,localTime} from './model'
import cues from './cues.json'
import './exhibits.css'
const {gallery,backdrop,statement,quake,mentions}=review
const url=id=>'https://m.weibo.cn/detail/'+id
export const carriers=gallery.map((g,i)=>({...g,index:i})).filter((g,i)=>gallery.findIndex(z=>z.id===g.id)===i)
const before=[
 ['5375073546667220','担心维权影响今后合作','有人劝同好不要举报节目，担心平台认为粉丝不理智，对厉娜后续事业不利。'],
 ['5375227514586485','厉娜超话追问官宣','有人询问品牌官号为什么没发消息。能确认当时已有期待。'],
 ['5375402010478794','有人问抖音评论区是否控评','当事人自述看得难受。不能据此判断当时抖音评论的实际比例。'],
 ['5375644038859288','猜测品牌态度受舆论影响','作者把品牌尚未官宣与舆论并列提问。没有引述品牌内部决定。'],
 ['5375658852354876','合作内容哪里去了？','这是粉丝的提问。是否下架、何时下架，需要平台记录。'],
 ['5375733210025168','有人询问是否退货','这条微博提到抖音广告。发帖时间在天猫官宣许飞的前一天。'],
 ['5375984100708359','万粉账号发布两张图','微博快照显示 46,151 粉丝。作者提到邱晨，还在自己评论区写了问题和两个相反的选项。'],
 ['5375991044379785','另一账号发布五张图','微博快照显示 277,900 粉丝。首图与上一帖构图相近，相隔 27 分 36 秒。未见两帖直接转发。'],
 ['5375996041102577','天猫官宣许飞','天猫介绍许飞为双旦福利大使。此时两篇交友帖都已发布。'],
 ['5376034264580276','有人用“官宣延迟”解释争执','这是发言人的解释。还没找到品牌承诺具体发布日期的原帖。'],
 ['5376034996225557','担心合作取消，要求反击','同一条厉娜超话帖里同时出现了反击和凡士林合作的疑问。没有写明反击目标或方式。'],
 ['5376043382735882','要求品牌对直播间言论道歉','作者主张直播间代表品牌。这是维权一方的判断，单凭截图不能确定品牌政策。'],
 ['5376073814509632','请读者到品牌评论区维权','这条号召针对商务合作，提出道歉等要求，未提许飞政治立场。'],
 ['5376079239841887','催后援会反击','把“商务都被冲掉了”当作反击理由，未指名是哪项合作，也未指定对象。晚于上午两篇交友帖。'],
 ['5376091998651126','同一账号再次担心失去商务','和 17:30 发言使用相同的平台账号。'],
 ['5376116841251049','凡士林发布合作内容','品牌微博首发于 20:00:01，经两次编辑，末改 20:16:33。下方摘录为现版。'],
 ['5376157031861848','事后将两次合作联系起来','发帖人将争执归因于两次商务合作的反差。这个解释出现得比两篇交友帖都晚。']
]
const rhetoric=[
 ['5376008502904969','最早找到的天气梗','先有一条把打喷嚏归到厉娜身上的玩笑。'],
 ['5376009101640187','把天气梗改成蝴蝶效应','“透明人間的蒸气”改写了前面的玩笑。这句未提政治立场、邱晨或扩散计划。'],
 ['5376031063805875','接着把晚睡也放进来','转发新增了第一句。后半段引用前文。'],
 ['5376095629344808','另一条线谈到加拿大','这里的“啥事都怪厉娜”带有针对个人的嘲讽。没有可见转发关系把它接到天气梗上。'],
 ['5376189749528233','天气梗延伸到曼谷','转发引文中出现“陈咏开165”。这里的笑话说的是天气。'],
 ['5376356763569130','在邱晨话题中反问','这里直接讨论合影和谁应当担责。和天气梗措辞相似，所指事件不同。'],
 ['5376378725731094','“都赖厉娜”谈的是家务','同样的反讽结构也出现在别的话题中。']
]
function Sources({satire,seek}){
 const [index,set]=useState(0),lst=satire?rhetoric:before
 const [id,title,note]=lst[index],row=byId.get(id)
 const entry=k=>backdrop[k]||{...byId.get(k),time:date(byId.get(k).minute)+' '+byId.get(k).time}
 const active=entry(id)
 return <div className="split4"><div className="tree4">{lst.map(([k,v],j)=><button key={k} onClick={()=>set(j)} aria-pressed={j===index}><time>{entry(k).time}</time><span>{v}</span></button>)}</div>
 <div><h3>{title}</h3><p>{note}</p><div className="pointer4"><time>{active.time}　微博</time><blockquote>{active.text}</blockquote>
 <a href={url(id)} rel="noreferrer" target="_blank">原微博 ↗</a>　{row&&<button onClick={()=>seek(row)}>定位时间线 ↓</button>}<code>SHA-256　{active.sha}</code></div>
 {satire?<p>措辞相似无法证明彼此配合。</p>:<p>12 月 10 日品牌预告写的是快闪和到店日期。12 月 12 日前后出现的官宣预期来自用户留言。</p>}</div></div>
}
function Extract({id,seek}){
 const r=byId.get(id)
 return <button className="line4" onClick={()=>seek(r)}><time>{date(r.minute)}　{r.time}　{r.kind} ↗</time><p>{textOf(r)}</p></button>
}
function Statement({seek}){
 const [n,set]=useState(()=>statement.matched.findIndex(x=>x.prior.includes("5376104571602121"))),group=statement.matched,who=group[n]
 return <><div className="split4"><div>
 <h3>109 个账号中，53 个曾发过厉娜超话帖</h3>
 <button className="pointer4 statement4" onClick={()=>seek(byId.get(statement.root))}>“厉娜粉丝从未编造、传播不实言论。”<small>12.15　11:27:49　厉娜粉丝后援会 ↗</small></button>
 <p>收录 40 条评论、52 条回复、45 条转发。与最初的事件样本比对，14 个账号此前出现过。另取的 {statement.likes} 个点赞账号与最初样本重合 {statement.overlap} 个，未加入补查。</p>
 <p>补查 12 日零时至声明发布前的公开微博，109 个互动账号中至少 53 个发过带厉娜超话标记的原创帖，含签到。其中 38 个在 14 日前就出现过。</p>
 <p>14 日起，至少 8 个账号直接质疑过许飞的交友或政治立场，其中 4 个也发过厉娜超话帖。单看 40 个转发声明的账号，有 18 个曾发厉娜超话帖，4 个曾提出相关质疑。这两组有重合，不能相加。</p>
 <p>补查只取关键词检索首屏。互动不能等同赞同，超话发帖也不能等同参与攻击。<a href="./statement-totals.json" download>下载核对统计 ↓</a></p>
 </div><div><h3>原样本的 14 个重合账号，前后都说了什么？</h3>
 <div className="choices4" aria-label="重合账号">{group.map((a,j)=><button key={a.account} onClick={()=>set(j)} aria-pressed={j===n}>{String(a.account).padStart(4,'0')}</button>)}</div>
 <p>重合只说明两边都留有记录。有人谈品牌，有人声援许飞，也有人质疑交友。点击原文可读上下文。</p></div></div>
 <div className="split4 pair4">{['prior','after'].map((k,i)=><div key={k}><small>账号 {String(who.account).padStart(4,'0')}　/　{i?'声明下的互动':'声明前的发言'}　{who[k].length} 条</small>{who[k].map(id=><Extract key={id} {...{id,seek}}/>)}</div>)}</div></>
}

const buckets=Array.from({length:61},(_,i)=>540+30*i)
const sets=[['xu','许飞','#8bd9ff'],['li','厉娜','#ff8e9f'],['agent','经纪人','#d7b4ff']]
const bins=sets.map(([k])=>buckets.map(t=>mentions.hits[k].filter(id=>{const m=byId.get(id).minute;return m>=t&&m<t+30})))
const peak=Math.max(...bins.flat().map(a=>a.length))
function Density({seek}){
 const [[k,i],set]=useState([0,bins[0].findIndex(a=>a.length===Math.max(...bins[0].map(z=>z.length)))])
 const chosen=bins[k][i]
 return <div><h3>同一句话里，谁和立场词一起出现？</h3><p>每格 30 分钟，三行共用尺度。包括质疑、反驳和声援。一条记录可以含多个对象。点柱子读原文。</p>
 <div className="bins4">{sets.map(([key,name,color],j)=><div key={key} style={{'--series':color}}><strong>{name}<small>{mentions.hits[key].length} 条</small></strong>
 {bins[j].map((ids,h)=><button key={h} onClick={()=>set([j,h])} title={localTime(buckets[h])+'　'+ids.length+' 条'} aria-label={name+' '+localTime(buckets[h])+' '+ids.length+'条'} aria-pressed={j===k&&i===h}><i style={{height:100*ids.length/peak+'%'}}/>{h%12===0&&h<60&&<time>{h===0?'12.14 ':h===36?'12.15 ':''}{clock(buckets[h])}</time>}</button>)}</div>)}</div>
 <div className="split4"><div><h3>{sets[k][1]}　{localTime(buckets[i])} – {clock(buckets[i]+29)}</h3>
 <p>{chosen.length} 条　{distinct(chosen.map(id=>byId.get(id)))} 个账号</p>
 <p>“经纪人”按字面匹配，可能指不同的人。“先后核对”另收了 12 月 3 日和 9 日的材料。</p>
 <details><summary>查看同句检索规则</summary><p>去除话题标签、链接与 //@ 后的转引。按句末标点、换行和分号断句，再查对象和同一组词。首尾半小时为部分覆盖。</p><code>{JSON.stringify(mentions.patterns)}<br/>{mentions.stance}</code></details></div>
 <div className="scroll4">{chosen.map(id=><Extract key={id} {...{id,seek}}/>)}{!chosen.length&&<p>这半小时没有匹配记录。</p>}</div></div>
 </div>
}
const tags=Object.entries(quake.tags).sort((a,b)=>b[1]-a[1])
const periods=[5,8,11,14,17,20]
function Quake({seek}){
 const [pos,set]=useState(4),h=periods[pos]
 const day=Object.values(quake.results),when=x=>Number(x.time.split(' ')[1].slice(0,2))
 const count=t=>day.filter(x=>when(x)>=t&&when(x)<t+3).length
 const concurrent=rows.filter(r=>r.minute>=h*60&&r.minute<(h+3)*60&&Object.values(mentions.hits).some(arr=>arr.includes(r.id)))
 return <div className="split4"><div><h3>12.14　05:13　甘肃会宁地震</h3>
 <p><a href={quake.source} target="_blank" rel="noreferrer">地震台网通报 ↗</a>　<a href="https://apnews.com/article/17c515ea2df9f7b137cbeb358d00471f" target="_blank" rel="noreferrer">美联社报道 ↗</a></p>
 <p>微博分六段检索“会宁地震”，每段只取首屏。去重后 {day.length} 条微博，含 {tags.length} 种同时写出会宁和地震的话题标签。首屏受排序限制，不能推算热度。</p>
 <div className="choices4">{periods.map((t,j)=><button key={t} aria-pressed={j===pos} onClick={()=>set(j)}>{t}–{t+3} 时</button>)}</div>
 <p>所选时段地震样本 {count(h)} 条。另列同期主样本的同句检索结果。两种采集方法不同，不能直接比较条数。</p>
 <details><summary>话题标签与出现帖数</summary>{tags.map(([t,n])=><p key={t}>{t}　{n}</p>)}</details>
 <p>当天晚间厉娜超话也有<a target="_blank" rel="noreferrer" href={url('5376164900110540')}>赈灾捐款帖 ↗</a>。时间重合不能推断个人知情或动机。</p>
 </div><div><h3>{clock(h*60)} – {clock((h+3)*60)}　同时段发言</h3>
 <div className="scroll4">{concurrent.map(x=><Extract key={x.id} id={x.id} seek={seek}/>)}{!concurrent.length&&<p>此时段未命中。主时间线从 09:18 开始。</p>}</div>
 </div></div>
}
function Prior(){
 const [term,set]=useState('全部')
 const {rows:comments,terms}=review.prePanel
 const chosen=comments.filter(x=>term==='全部'||x.labels.includes(term))
 return <div className="split4"><div>
 <h3>争议前，厉娜抖音里有哪些留言？</h3>
 <p>12 月 12 日零时至 14 日 09:18:54 前，两个视频下取到 158 条主评，来自 153 个账号。12 条没有文字。这里按原句匹配，标签可以重叠。</p>
 <div className="choices4">{['全部',...Object.keys(terms)].map(k=><button key={k} aria-pressed={term===k} onClick={()=>set(k)}>{k} {comments.filter(x=>k==='全部'||x.labels.includes(k)).length}</button>)}</div>
 <p>有观众模仿节目用语，也有人要求道歉、表示不续费，另有一条影射税务。未命中所列立场词，无法代表所有评论。</p>
 <p>12 日 23:19，同一账号在两个视频下间隔 16 秒发出相同的反讽。次日 16:44 另一个账号也发了这段文字。</p>
 <details><summary>关键词与采样</summary><p>三个视频共取回 601 条不同主评。先按视频与时间筛选，窗口内只剩两条视频。账号编号仅用于本页。页面次序不连续，无法与春晚视频比较全量比例。</p>{Object.entries(terms).map(([k,v])=><p key={k}>{k}　<code>{v}</code></p>)}</details>
 <a href="./douyin-before.json" download>记录与原档摘要 ↓</a>
 </div><div className="scroll4" key={term}>{chosen.map(x=><div key={x.id} className="line4">
 <time>{x.at.slice(5,19).replace('T',' ')}　账号 D{x.speaker}</time>
 <p>{x.text||'无文字返回'}</p>
 <a href={'https://www.douyin.com/video/'+x.video} target="_blank" rel="noreferrer"><small>{x.video.startsWith('77169')?'淘宝双十二':'红秀'} ↗　{x.id}</small></a>
 </div>)}{!chosen.length&&<p>此窗口没有匹配文本。<code>{terms[term]}</code></p>}</div></div>
}
function Archive({image}){
 const source=review.sina
 return <div className="split4"><div><h3>被截在“搞点什么事情”的转述</h3>
 <p>新浪娱乐　2020.05.07　12:20:03　<a href={url(source.id)} target="_blank" rel="noreferrer">原微博 ↗</a></p>
 <div className="pointer4"><b className="number4">{source.attitudes_count.toLocaleString('en-US')} <small>赞</small></b><br/>2026 年 12 月 15 日取回的微博详情</div>
 <p>微博正文写到“搞点什么事情”就结束了。第一张配图里的采访稿紧接着说，当时以为这是玩笑。微博正文、采访整理稿和电话录音需要分开核对。</p>
 <p>12 月 10 日的转帖截图显示约 21.6 万赞。截图的拍摄时刻和数字差异的原因待核。点赞不透露读者认同的是哪句话。</p>
 <details><summary>原帖数据与校验</summary><p>{source.text_raw}</p><code>{source.sha256}</code><a download href="./sina-2020.json">下载索引 ↓</a></details>
 </div><div className="origin4">{[['5374713933076324-1.jpg','转帖中的截图'],['4501921559450690-1.jpg','新浪娱乐首张配图']].map(([file,t])=><button key={file} onClick={()=>image([file,t])}><img loading="lazy" decoding="async" alt={t} src={'./'+file}/>{t} ↗</button>)}</div></div>
}
function Film({seek}){
 return <div className="film4"><video controls playsInline preload="metadata" src="./conclusions.mp4" aria-label="两分钟事件回放"/>
 <div><h3>两分钟回看关键节点</h3><p>竖屏 · 2 分钟 · 五条时间线</p>
 <p><a download href="./conclusions.mp4">下载 2 分钟版 ↓</a>　<a download href="./highlights.mp4">下载 30 秒版 ↓</a></p>
 <div className="scroll4">{cues.map(([m,t])=><button key={m} className="line4" onClick={()=>seek(rows.find(x=>x.minute>=m))}><time>{localTime(m)}</time>　{t} ↗</button>)}</div></div></div>
}
export function Exhibits({seek,image,tab,setTab}){
 const views=['证据图集 ↗','商务前情','归责与反讽','立场词','会宁地震','声明前后','短片','王牌旧帖','厉娜抖音']
 return <section id="exhibits" className="research4 exhibits4">
 <div className="rhead4"><h2>把原话放回时间线</h2><a download href="./review.json">索引 ↓</a></div>
 <div className="rtabs4"><div className="choices4">{views.map((v,i)=><button key={v} onClick={()=>setTab(i)} aria-pressed={tab===i}>{v}</button>)}</div></div>
 {tab===1||tab===2?<Sources key={tab} satire={tab===2} seek={seek}/>:tab===3?<Density seek={seek}/>:tab===4?<Quake seek={seek}/>:tab===5?<Statement seek={seek}/>:tab===6?<Film seek={seek}/>:tab===7?<Archive image={image}/>:<Prior/>}
 <div className="rfoot4">截图按转载时间另列，不增加发言人数。<a href="#top">回到分钟回放 ↑</a></div>
 </section>
}

