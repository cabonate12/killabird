import {Aside} from './Aside'
import {Reasoning} from './Reasoning'
import {EvidenceAlbum} from './EvidenceAlbum'
import counts from './methodCounts.json'
import {Questions} from './Questions'
import {eventTitle,findingNote,findingsTitle,analysisCredit,thesis,findings,lanesOrder,debateCounts,shortLanes,sources,galaCount,businessCount,addedCount} from './reels'
import {Reel,usePageSnap} from "./Reel"
import React,{useState,useRef,useEffect} from 'react'
import {ArrowDown,ArrowRight,ArrowUpRight,ChevronLeft,Volume2,VolumeX,Download} from 'lucide-react'
import {rows,review,byId,accounts,num,date} from './model'
import './flight.css'
const {backdrop,gallery,statement}=review
const rec=i=>byId.get(i)
const singer=rec('5376127927322697')
const link=i=>'https://m.weibo.cn/detail/'+i
const ext={target:'_blank',rel:'noreferrer'}
export function Cover(){
 const [on,set]=useState(false),sound=useRef()
 useEffect(()=>{
   const pause=e=>{if(e.target.tagName==='VIDEO')sound.current.pause()}
   document.addEventListener('play',pause,true)
   return ()=>document.removeEventListener('play',pause,true)
 },[])
 async function toggle(){
   const a=sound.current
   if(!a.paused){a.pause();return}
   document.querySelectorAll('video').forEach(v=>v.pause())
   a.volume=.58
   try{await a.play()}catch{set(false)}
 }
 return <section className="flight cover" id="cover">
 <div className="sky" aria-hidden="true">
 <svg className="fable10" viewBox="0 0 1672 941" preserveAspectRatio="none">
 <g className="ink10" transform="translate(1054 704) rotate(-14) scale(-.57 .57)">
 <svg x="-415" y="-176" width="780" height="390" viewBox="0 0 780 390" overflow="hidden">
 <image href="./ivory-fable.png" width="780" height="390" clipPath="inset(0 0 0 50%)"/>
 </svg></g>
 <g transform="translate(1480 598) rotate(-14) scale(-.91 .91)">
 <image href="./ivory-fable.png" x="-63" y="-200" width="780" height="390" clipPath="inset(0 50% 0 0)"/>
 </g></svg></div>
 <div className="folio"><div><a href="#findings">结论</a><a href="#chapters">简版</a><a href="#top">详览</a><a href="#gallery">图集</a><a href="#questions">问答</a><a href="#why">后记</a><a href="#data">数据</a></div></div>
 <audio ref={sound} src="./killabird.mp3" preload="none" loop onPlay={()=>set(true)} onPause={()=>set(false)}/>
 <button className={'sound5'+(on?' live':'')} onClick={toggle} aria-label={on?'暂停配乐':'播放配乐'} aria-pressed={on}>{on?<Volume2/>:<VolumeX/>}<span>{on?'暂停':'配乐'}</span></button>
 <div className="title5"><div>To Kill a Singing Bird</div>
 <h1>杀死一只歌唱的飞鸟</h1>
 <div className="coverSubject">厉娜方对许飞的政治构陷 · 数据分析</div>
 <div className="prologue10">
 <p>“为什么你也要加入那场对我的围剿？”<br/>许飞在《后会友期》里问厉娜。厉娜起初没有正面回答。俞丰请她用一句话回应，她才说<a href="https://www.sina.cn/news/detail/5374554429194294.html" {...ext}>“初心没有参与‘围剿’”</a>。</p>
 <p>不幸的是，到了 AI 时代，在 2026 年 12 月 14 日，我们又见证了一场厉娜方为维护自身商业利益而针对许飞发起的网暴，而这一次，扣在许飞头上的“不爱国”三个字，可能让她万劫不复。</p>
 <p>庆幸的是，这一次，我们终于能把数千条留言按时间顺序一一记录下来，借助 AI 分析发言人的公开言论和转发记录，勾勒出她们的画像。</p>
 <p className="last10">让加害者无法再躲在谎言背后。</p>
 </div></div>
 <blockquote className="birdQuote" cite="https://tidenews.com.cn/tmh_news.html?id=6a581c234bb8de000110f3a1">“知更鸟只唱歌给我们听，<br/>什么坏事也不做。”<cite>—— 哈珀·李《杀死一只知更鸟》第十章</cite></blockquote>
 <div className="enter5">
 <a href="./conclusions.mp4" download="杀死一只歌唱的飞鸟-2分钟.mp4">2 分钟视频</a>
 <a href="./highlights.mp4" download="杀死一只歌唱的飞鸟-30秒.mp4">30 秒视频</a>
 <a href="./findings.png" download="数据结论.png">结论截图</a>
 <a href="./overview.png" download="数据一览.png">数据截图</a>
 <a href="#findings">继续看 <ArrowDown/></a>
 </div>
 </section>
}
const stories=[
 ['缘起','许飞为什么要说这句话？','12 月 14 日晚上，歌手许飞发了一条微博，特意说自己“永远爱着这片国土”。为什么一个歌手要专门说自己爱国？我往回翻，翻到两天前，厉娜的粉丝正在问一件看起来毫不相干的事。','许飞和厉娜都是 2006 年的超女。最近，两人又一起上了《后会友期》。',[
 ['5376127927322697','许飞','我身上流着中国人的血，永远爱着这片国土，永远守护这份完整。信念坚定，万古不分！'],
 ['5375227514586485','厉娜超话','为什么凡士林官方没有官宣娜娜']
 ]],
 ['合作','厉娜的广告，怎么不见了？','节目播出后，厉娜的表现引起了争议。粉丝已经在谈她和凡士林的合作，品牌官微却迟迟没有发消息。有人担心，网上的批评会不会影响这次合作。','第二天早上，一场关于粉丝该不该买代言产品的争吵，把许飞也牵了进来。',[
 ['5375644038859288','微博','是受到最近舆论影响了吗？'],
 ['5375733210025168','厉娜超话','娜娜抖音的凡士林广告删了，怎么回事啊？有人知道吗？我需要退货吗？'],
 ['5375955502629813','转发里引用的争执','车你买了吗，支持了吗？']
 ]],
 ['合照','刚才还在说买不买车，怎么就说到了邱晨？','14 日 00:03，许飞粉丝在超话预告天猫合作。当天上午 09:18，一个曾为厉娜辩护的账号转发时贴出许飞和邱晨的旧合照。中午前，两个万粉账号相隔 27 分 36 秒发出包含同一画面的拼图。','中午 12 点，天猫宣布许飞是“双旦福利大使”。这时，两篇谈她交友的微博都已经发出。',[
 ['5375955502629813','贴图的转发','顺便送你一张你蒸煮都和港d的美照'],
 ['5375984100708359','46,151 粉丝','许飞和qc关系很好，引起争议'],
 ['5375991044379785','277,900 粉丝','许飞的高质量朋友圈']
 ],[['0918.jpg','早上的合照'],['5375991044379785-1.jpg','后来的拼图']]],
 ['立场','厉娜粉丝拿着合照去问凡士林','下午 2 点半左右，两件事几乎同时发生。一位曾多次推荐厉娜的粉丝把另一张合照贴到凡士林微博下面，追问品牌支持谁。厉娜超话里，有人一边问合作是不是没了，一边问为什么还不反击。','“gd”指港独。16:18，一位此前写过“厉娜独美”的粉丝直接说许飞支持港独。一张合照能证明这一点吗？',[
 ['5376033643302024','凡士林评论区','你是支持跟gd一起玩的吗？'],
 ['5376034996225557','厉娜超话','人家骑到头上来作威作福了还不反击吗？ 凡士林的商务真的都没了吗？'],
 ['5376046312460043','厉娜超话','这不就是对面想得到的吗'],
 ['5376079239841887','厉娜超话','商务都被冲掉了，还不反击啊'],
 ['5376061141681893','微博','飞飞支持港毒']
 ],[['group.jpg','品牌评论区的合照']]],
 ['春晚','连八天前的春晚视频也被翻了出来','12 月 6 日，春晚在小红书发过一段探班许飞演唱会的视频。到了 14 日下午，有人在下面问她为什么还跟邱晨来往。接着，有人要求严查，有人说，有她就不看春晚。','17:16 到 17:50，两个账号各发了三次“惊喜同台”。截至次日，36 个账号的 72 条评论含“惊喜同台”。',[
 ['6b1faafa0000000034004665','春晚探班','为什么四年后还在和她玩？'],
 ['6b1fb676000000002c033aa1','春晚探班','请严查，立场面前无偶像'],
 ['6b1fbc3c0000000032000fce','春晚探班','有许飞的春晚我不看']
 ]],
 ['号召','“把这张图铺平许飞评论区”','傍晚，有人开始招呼别人一起发。一个人指着凡士林评论区那张四人照，叫大家去许飞那里发。四分钟后，另一个人在厉娜超话里喊大家把邱晨的事传出去。','有人追问去哪儿发。发帖人答“天🐱”，指的是天猫。春晚那几条留言出现得更早。',[
 ['5376085955185294','凡士林评论区','各位路过的记得以后把这张图铺平许飞评论区'],
 ['5376086973356561','厉娜超话','可以铺qc那条了水果们'],
 ['5376087437872130','有人追问','哪里？'],
 ['5376087707617436','超话发帖人回答','天🐱']
 ]],
 ['扩散','说完“天猫”，有人真的发了吗？','一个账号在号召帖下贴了图。半个多小时后，同一账号又发了一条带“许飞 天猫”话题的微博。点开第二张图，正是刚才贴过的那张。','我们比对了图片文件，内容完全相同。这条微博发在作者自己的主页。',[
 ['5376087655974780','号召下的配图评论','dd'],
 ['5376092891513899','同一账号另发一图','飞飞和好朋友邱晨惊喜同台'],
 ['5376096333728170','同一账号合发两图','这就是飞飞的高质量朋友圈吗？']
 ],[['same-fb28157143b4.jpg','18:04 评论图 → 新帖图二'],['same-7c6c73a1e855.jpg','18:24 配图 → 新帖图一']]],
 ['回击','从要求退货，到要求散发许飞的“黑料”','我最想请你看的是下面这两条评论。说要替厉娜维权的人，刚刚还在劝大家退货，过了 25 秒，就开始叫大家去传许飞的事。','这位作者用“狒狒”指许飞。晚上 8 点，凡士林发了微博，称厉娜为“修护大使”。',[
 ['5376096477647437','厉娜超话 · 原帖','别人怎么伤害我们的我们也要还回去！'],
 ['5376103238605086','作者跟评一','大家该退的退，该维权的维权！'],
 ['5376103344506869','作者跟评二','至于狒狒，大家积极铺设她自己做的亏心事！']
 ]],
 ['反向质疑','“严查厉娜及其经纪人”是在回谁？','14 日 17:16:27 至 20:19:06，4 个账号在小红书春晚探班帖下发了 10 条许飞与邱晨“惊喜同台”的留言。最后一条发出 3 分 57 秒后，有人直接回复“严查厉娜及其经纪人”。这条回复是回击，把它当成这串对话的起因，就是倒因为果。','14 日 23:04，有人在微博上先声援许飞，随后反问为什么不查厉娜两任经纪人的政治立场。早在 12 月 3 日，已有针对一位未具名经纪人的质疑。',[
 ['6b1fdeba0000000034016bc0','春晚探班 · 原评论','飞飞和好朋友邱晨惊喜同台'],
 ['6b1fdfa6000000002c02412b','春晚探班 · 直接回复','严查厉娜及其经纪人']
 ]],
 ['截图','“给路人留下印象就行了”','批评许飞在节目里说过的话，和拿一张合照去质疑她的政治立场，是两回事。有人号召把图发到她的评论区，有人去问品牌，还有人要求春晚严查。我认为，这已经是网暴。','三张截图按转载时间排列，未核到独立原评。图中极端措辞不能归给转载者或厉娜本人。',[]],
 ['声明','第二天，厉娜粉丝后援会发了声明','前一晚，有人反问“谁先开始冲商务的？”次日，后援会否认粉丝编造、传播不实言论。声明没有说许飞方先发起政治指控。','补查公开微博后，109 个互动账号中至少 53 个在厉娜超话发过帖，至少 8 个在声明前质疑过许飞的交友或立场，其中 4 个两项都符合。',[
 ['5376170092660688','厉娜超话 · 劝停','大家不要去讨论对面zzlc的问题哈'],
 ['5376350330554245','厉娜粉丝后援会','厉娜粉丝从未编造、传播不实言论。']
 ]]
]
function Excerpt({line:[key,from,quote],detail}){
 const row=rec(key),entry=row||sources[key]
 const props=row?{onClick:()=>detail(row)}:{href:link(entry.root||key),...ext},Tag=row?'button':'a'
 return <Tag data-line={key} className="excerpt5" {...props}>
 <span>{row?date(row.minute)+' '+row.time:entry.precision==='minute'?entry.time.slice(0,-3):entry.time}　{from} <ArrowUpRight/></span>
 <strong>“{quote}”</strong></Tag>
}
function Ratio({exhibit}){
 return <button className="ratio5" onClick={()=>exhibit(5)}>
 <span><b>48.6%</b>53 / 109<small>互动账号中曾发过厉娜超话帖</small></span>
 <span><b>10.0%</b>4 / 40<small>转发账号中曾质疑许飞交友或立场</small></span>
 <em>查看声明和前后发言 ↗</em></button>
}
export function Chapters({detail,image}){
 usePageSnap()
 return <><section id="findings" className="flight findings9"><div>
 <h2 className="eventTitle">{eventTitle}</h2><div className="credit10"><h2>{findingsTitle}</h2><small>（{analysisCredit}）</small></div><p className="summary14">{thesis.join('')}</p>
 {findings.map((text,i)=><article key={i}><span>0{i+1}</span><p>{text}</p></article>)}
 <p className="findingNote">{findingNote}</p></div></section><Reel/><Reasoning {...{detail,image}}/></>
}
function Archive(props){
 const [expanded,open]=useState(false)
 return <details name="more-evidence" className="fold5 archive9" open={expanded} onToggle={e=>open(e.currentTarget.open)}>
 <summary>逐条看证据</summary>
 {expanded&&<Transcript {...props} close={()=>{open(false);document.querySelector('.archive9').scrollIntoView()}}/>}
 </details>
}
function Transcript({detail,image,exhibit,close}){
 const last=stories.length-1
 return <section id="transcript" className="flight chapters5 full8">
 <div className="page5"><div className="folio"><span>12 月 14 日至 15 日</span><div><button onClick={close}>收起全文 ↑</button><a href="#top">详细数据浏览 ↑</a></div></div>
 <div className="packs12"><a href="./conclusions-frames.zip" download>2 分钟版 · 36 张关键帧与来源 ↓</a><a href="./highlights-frames.zip" download>30 秒版 · 12 张关键帧与来源 ↓</a></div>
 <details className="audit10"><summary>五条线怎么看？逐条看原话</summary>
 <p>简版左侧 16% 压缩展示 12、13 日。14 日零点至 15 日 15:06，横轴按实际时间等距绘制，播放速度随事件间隔变化。密集处按对数压缩高度，同格可含多条发言。微博公开讨论基线由原先的讨论记录和新检索合并。12 日零时起每三小时搜“许飞 厉娜”，取前两页，至 15 日 15:00。与旧档合并，去重后共选出 {shortLanes[4].length} 条，{debateCounts.攻击许飞} 条质疑许飞，{debateCounts.攻击厉娜} 条质疑厉娜。</p><p>首行括号只比较直接声援的 22 条发言，挺许飞 14 条，挺厉娜 8 条。按发言计数，百分比取整。批评一方不能推定支持另一方，这组选例也不能估计总体支持率。</p><p>凡士林一行从 12 日粉丝追问算起，收录催促官宣、要求品牌回应、道歉或退货的发言，到 14 日 20:00 品牌发文为止。前两天压缩显示在最左侧。</p><p>许飞 × 天猫的 {num(businessCount)} 条评论包括原来的 1,373 条及补采的 {addedCount} 条。另有春晚探班帖在 14、15 日的 {num(galaCount)} 条评论和回复。天猫和春晚共 4,073 条评论及回复，默认显示获赞的 2,080 条。完整记录含零赞评论，可下载核查。所有方向统一按点赞数标记。获赞至少 25 的评论占四格权重，圆点面积为普通评论的四倍，仍只计一条。重复快照取最高可见值，点赞数不参与发言计数。红点包括抵制合作、质疑交友以及向天猫施压。绿点包括明确支持许飞、祝贺或期待合作的评论。各线可重合。两条政治立场线也保留了交友争论、声援和回应，不能把整行都算成攻击。</p>
 <p>同一条发言既批评一方又支持另一方时，按批评对象上色。单纯支持才记为声援。借合照质疑许飞交友标红，替厉娜催官宣标紫。中线上是背景和指向不明的记录。中线上方为攻击许飞、声援厉娜，下方为攻击厉娜、声援许飞。V 表示红 V 或粉丝至少 1,000。下方两组“不爱国”选例只收针对歌手本人的立场质疑，单纯讨论交友或经纪人不计入。</p>
 <p><a href="./supplement.json" download>下载新增评论 ↓</a>　<a href="./decisions.json" download>下载分类依据 ↓</a></p>
 <details><summary>日常讨论中，对厉娜的质疑如何变化？</summary>
 <p>微博公开讨论样本里，12 月 12 日、13 日和 14 日分别收录了{[12,13,14].map(day=>shortLanes[4].filter(r=>14+Math.floor(r.sec/86400)===day&&r.tone==='攻击厉娜').length).join('、')} 条批评厉娜的发言。13 日是国家公祭日，厉娜后援会曾倡议暂停娱乐发帖。14 日的样本数量回升，无法据此判断节目播出期间全网口碑的长期变化。</p></details>
 <details><summary>文中的“厉娜方”指谁？</summary>
 <p>文中用“厉娜方”指这次争议中公开为厉娜的商务合作维权、号召扩散针对许飞的材料或参与转发的厉娜支持者。商业动机是作者依据维权与动员帖作出的判断。现有材料没有证明厉娜本人、工作室或后援会下令。</p></details>
 <details><summary>86 个微博账号中，多少发过厉娜超话帖或公开支持过她？</summary>
 <p>主样本中标为质疑许飞或号召扩散的 112 条微博、评论与转发，来自 86 个账号。这组包含对交友、合作和粉丝的批评，不包括单列的日常讨论，不跨平台认人。</p>
 <p>回查 12 月 1–13 日，42 个账号发过带厉娜超话标记的原创帖（含打卡），另外 12 个发过维护、推荐或应援她的原创微博（含活动文案），另有 6 个转发时加上了支持她的话。按账号去重，共 60/86（69.8%）。不能从中推断 60 人都参与了同一项动员。</p>
 <p>单看政治立场线精选的 22 条微博，17 个账号中有 10 个符合上述条件。查询使用本地档案和按账号搜索“厉娜”的首屏，排除有编辑标记的历史帖，未命中者不作身份判断。</p>
 <p>11:12 的作者曾质疑厉娜所说的经济损失，11:40 的作者曾替她辩护。此前已有 09:18 和 09:25 的转发提及交友，两帖显示争议被大号放大，无法由此认定共同策划。</p>
 <a href="./cohort-totals.json" download>下载核对统计 ↓</a></details>
 <details><summary>12/14 四个时间标记</summary>
 <p>00:00 是<a href="https://www.sina.cn/news/detail/5375353784896872.html" {...ext}>厉娜后援会禁娱公告</a>所指的 13 日结束。00:03，<a href={link("5375815718273340")} {...ext}>许飞超话公布天猫合作日程</a>。约 12:00 是厉娜粉丝预期凡士林官宣的时间。20:44:04，<a href={link("5376127927322697")} {...ext}>许飞发文</a>表明立场。</p></details>
 <details><summary>05:13 · 甘肃会宁地震</summary><p>12 月 14 日 05:13:19 是<a href="https://www.ahdzj.gov.cn/content/detail/6b1f0db39a0be8a5150e06f4.html" {...ext}>甘肃会宁地震</a>的发震时间。</p></details>
 <details><summary>淘宝、天猫是同一个合作吗？</summary><p>厉娜是<a href="https://www.sina.cn/news/detail/5373421577306618.html" {...ext}>淘宝双 12 生活大使</a>。许飞是<a href={link('5375996041102577')} {...ext}>天猫双旦福利大使</a>。两次活动档期相接，头衔和活动都不同。没有查到品牌换人的证据。</p></details>
 <details><summary>经纪人的争议和春晚帖下的回击，哪件在先？</summary>
 <p>12 月 3 日，<a href={link('5372006638029187')} {...ext}>有人质疑一位台湾经纪人的立场</a>。9 日已有<a href={link('5374238690383389')} {...ext}>针对厉娜经纪人的指控</a>，同日也有<a href={link('5374241190183334')} {...ext}>反驳</a>。这些早期质疑未同时点名两任经纪人。</p>
 <p>14 日 16:18，微博有人直接指控许飞的政治立场。19:28，另一条微博下出现针对厉娜经纪人的评论。20:23，春晚探班帖下有人直接回击提到许飞与邱晨“同台”的留言。</p>
 <p>14 日 <a href={link('5376163377840433')} {...ext}>23:04 的微博</a>先支持许飞维权，随后追问为什么不查厉娜的“两任经纪人”。15 日 <a href={link('5376376888363771')} {...ext}>13:13 的微博</a>用的是“两个台湾经纪人”。这些是发帖者的说法，原文没有逐一具名。</p>
 </details>
 <details><summary>“惊喜同台”有多少重复留言？</summary><p>春晚探班帖下，87 条评论及回复提到邱晨。其中 72 条出现“飞飞和好朋友邱晨惊喜同台”，占 82.8%，来自 36 个账号。按评论 ID 去重、忽略表情和标点，包含零赞。单凭这句话无法判断作者身份。</p>
 <p>这 72 条分布在 14 日 17:16:27 至 15 日 01:51:17。14 日 20:23:03 首次出现点名要求严查厉娜及其经纪人的回复。此前 3 小时 6 分 36 秒，有 4 个账号发了 10 条上述留言。下面是其中第 10 条和 3 分 57 秒后直接回复它的评论。</p>
 {['6b1fdeba0000000034016bc0','6b1fdfa6000000002c02412b'].map(id=><Excerpt key={id} detail={detail} line={[id,rec(id).kind,rec(id).text]}/>)} </details>
 <details><summary>凡士林原定什么时候官宣？</summary>
 <p>12 日 09:06 已有超话帖追问。13 日 18:35 有人称广告消失，担心需要退货。这是发帖人的观察，品牌未确认撤回合作。</p>
 {['5375227514586485','5375400017923392','5375733210025168','5375790419280834'].map(id=><Excerpt key={id} detail={detail} line={[id,'微博',sources[id].text]}/>)}<p>14 日 14:49，<a href={link('5376038797577450')} {...ext}>有人在厉娜超话追问</a>“不是说今天中午官宣怎么也没见到”。图中第三条虚线只表示粉丝期待的午间时段。未找到品牌承诺具体时间的预告。<a href={link("5376116841251049")} {...ext}>凡士林官微于 20:00:01 发布合作帖</a>，现文称厉娜为“修护大使”。记录显示编辑过两次，未核到首版措辞。</p></details>
 <details><summary>天猫要官宣许飞，大家什么时候就能知道？</summary><p>12 月 14 日凌晨就能知道。小红书上的粉丝日程发布于 00:00:30，最后更新于 00:02:37。00:03:27，许飞超话也写明天猫中午 12 点官宣。</p>
 <p>左图是凌晨微博的原配图。具体时间写在正文里，右图是上午 9 点流传的正文截图。</p>
 <div style={{display:'flex',alignItems:'flex-start',gap:12}}>
 <button style={{width:'45%'}} onClick={()=>image(["tmall-fan.jpg","00:03 许飞超话原配图"])}><img loading="lazy" decoding="async" src="./tmall-fan.jpg" alt="许飞商务官宣原配图" style={{width:"100%"}}/></button>
 <button style={{width:'45%'}} onClick={()=>image(["tmall-schedule.jpg","上午 9 点微博配图中的凌晨日程"])}><img loading="lazy" decoding="async" src="./tmall-schedule.jpg" alt="点开看上午 9 点微博转贴的超话日程截图" style={{maxWidth:"100%",maxHeight:320}}/></button></div>
 <p><a href={link("5375950747074960")} {...ext}>09:00 有人把这份日程截图发到微博 ↗</a>。10:09 抖音也有人预告。11:12 和 11:40，两个万粉账号先后发出包含许飞与邱晨合照的拼图。12:00 天猫正式官宣，13:01 猫天天才发布预热视频。</p><p>预告在两篇拼图帖之前已经公开流传。仅凭时间先后，无法确定两位作者何时知情、为何发帖。</p>
 <p><a href="https://www.xiaohongshu.com/explore/6b1ec11e000000002a004d33" {...ext}>小红书日程 ↗</a>　<a href={link('5375815718273340')} {...ext}>微博日程 ↗</a>　<a href="https://www.douyin.com/video/7718976097140759258" {...ext}>抖音预告 ↗</a>　<a href={link('5375996041102577')} {...ext}>天猫官宣 ↗</a></p></details>
 <details><summary>春晚探班帖下的高赞评论</summary>
 <p>春晚评论的点赞数来自采集时的快照。12 月 14 日 16:38 的“我全家都想看许飞上春晚”有 335 赞，23:12 的“惊喜同台”有 320 赞。另两条“严格审查合作艺人”分别有 224 和 121 赞，均未点名。点赞数无法还原当时热评顺序。</p>
 {['6b1fab1b000000002f02f57c','6b200761000000002d0031cc','6b1ff184000000002c025853','6b1ff49c000000002c024335'].map((id,i)=><Excerpt key={id} detail={detail} line={[id,[335,320,224,121][i]+' 赞',rec(id).text]}/>)}
 <a href="./gala-likes.json" download>下载春晚评论点赞快照 ↓</a>　<a href="./comment-likes.json" download>两处评论点赞快照 ↓</a></details>
 <details><summary>天猫微博下，哪些评论来自厉娜粉丝？</summary>
 <p>12:06 这条抵制留言的作者此前为厉娜投过推荐票。16:56 这条反讽的作者在 12 月 11 日写过“支持厉娜”。点赞数取采集时的最高可见值。</p>
 {['5375997600073479','5376070616615828'].map((id,i)=><Excerpt key={id} detail={detail} line={[id,['5,628 赞','1,157 赞'][i],rec(id).text]}/>)}
 <a href="./comment-likes.json" download>核对点赞记录 ↓</a></details>
 <details><summary>天猫评论区 · 两条带图质疑</summary>
 {['6b1fb3530000000030002f6f','6b1fd8e6000000003401969d'].map(id=><div key={id}><Excerpt detail={detail} line={[id,'小红书',rec(id).text]}/><button onClick={()=>image([id+'.webp','天猫评论配图'])}><img loading="lazy" decoding="async" style={{maxWidth:'100%',maxHeight:180}} src={'./'+id+'.webp'} alt="查看该条评论的原始配图"/></button></div>)}</details>
 {lanesOrder.map(k=><details key={k}><summary>{['厉娜凡士林商务催官宣','质疑许飞不爱国','许飞 × 天猫 · 合作质疑','质疑厉娜不爱国','微博公开讨论基线'][k]} · {shortLanes[k].length} 条</summary>
 {shortLanes[k].map(({id})=>{const r=k===4?sources[id]:rec(id)||sources[id];return <Excerpt key={id} detail={detail} line={[id,k===4?r.kind+' · '+r.tone+(r.followers>=1000?' · V '+num(r.followers)+' 粉丝':''):sources[id]?.kind||r.kind||'微博',r.text.split('//@')[0].trim()||r.text]}/>})}</details>)}</details>
 {stories.map(([k,title,intro,note,lines,media],i)=> <article key={k} className="story5">
 <div><div className="chapter5">{k}</div><h2>{title}</h2><p>{k==="截图"&&<b className="view5">我的判断　</b>}{intro}</p>
 {i===0&&<button className="letter8" onClick={()=>{image(["singer.png","许飞本人回应"])}}><img loading="lazy" decoding="async" src="./singer.png" alt="许飞回应原帖"/></button>}
 {media&&<div className="prints5">{media.map(([f,t])=><button key={f} onClick={()=>image([f,t])}><img loading="lazy" decoding="async" src={'./'+f} alt={t}/>{t} ↗</button>)}</div>}
 </div>
 <div className="sources5">{lines.map(l=><Excerpt key={l[0]} line={l} detail={detail}/>)}
 {k==="截图"&&[2,3,5].map(j=><button key={j} className="excerpt5 clipping5" onClick={()=>image([gallery[j].file,gallery[j].title])}><img loading="lazy" decoding="async" src={'./'+gallery[j].file} alt={gallery[j].title}/><span>载图微博　{gallery[j].time}　↗</span><strong>{gallery[j].text}</strong></button>)}
 {k==="反向质疑"&&<a className="excerpt5" href={link("5376163377840433")} {...ext}><span>12/14 23:04　微博 ↗</span><strong>“厉娜两任经纪人发表过多次zzlc不正常的话怎么没人查查啊”</strong></a>}
 {i===last&&<><a className="excerpt5" href={link("5376164350659664")} {...ext}><span>12/14 23:08　个人微博 ↗</span><strong>“谁先开始的粉圈互撕 谁先开始冲商务的？”</strong></a><Ratio exhibit={exhibit}/></>}
 <p className="note5">{note}</p></div></article>)}
 <div className="turn5"><button onClick={close}>收起全文 ↑</button><a href="#top">详细数据浏览 ↑</a></div></div>
 </section>
}
function Methods(){
 return <section className="flight methods14" id="methods"><div className="page5">
 <div className="folio"><span>收集与分析方法</span><a href="#why">关于作者 ↓</a></div>
 <div className="methodBody14"><h2>这 {num(counts.records)} 条发言是怎么来的？</h2>
 <p>这个网页是我和 Astra 6.3 一起做的。文中说的“我们”，就是我和 AI。我提出问题，补充节目背景和粉圈用语，Astra 6.3 帮我写程序、核对原帖和分析数据。</p>
 <p>程序通过 TikHub API 检索公开帖文，逐页读取转发、评论和楼中楼。按请求编号去重，本次归档中有 {num(counts.requests)} 次可核对的调用，其中 {num(counts.codes[200])} 次成功。一次调用可能返回几十条留言，也可能没有新记录。</p>
 <p>主时间线覆盖 12 月 14 日 09:18 至 15 日 15:06。按平台和记录编号去重后，{Object.entries(counts.platforms).map(([k,v])=>k+' '+num(v)+' 条').join('、')}，共 {num(counts.accounts)} 个平台账号。前情检索与补充样本单列，同名账号不跨平台合并。</p>
 <p>程序按时间排列发言，用原帖和回复编号还原对话。AI 辅助识别黑话、反讽和转述，再对照上下文核查。号召别人发、自己发、转述和劝阻分开统计。对直接附图，我们还比较文件的 SHA-256，核对是否为同一份图片。</p>
 <p>原始响应在本地留档，重复查询优先读缓存。只找到网友截图时，标明转载时间。能查到原帖时，另列原帖时间。这里的先后顺序只覆盖可核对的公开记录。</p>
 </div></div></section>
}
function Finale({image}){
 const sky=useRef(null)
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return
   entry.target.dataset.visible=''
   observer.disconnect()
  },{rootMargin:'1400px 0px'})
  observer.observe(sky.current)
  return ()=>observer.disconnect()
 },[])
 return <>
 <section className="flight why5" id="why"><div className="page5">
 <div className="folio"><span>关于本网页的作者</span><a href="#answer">写在最后 ↓</a></div>
 <div className="letter7"><div>
 <p>我是一个普通观众。看《后会友期》之前，我既没听说过厉娜，也没听说过许飞。我只听过李健唱的《父亲写的散文诗》，一直以为那就是李健的作品。</p>
 <p>一开始我也跟大家一样嗑飞雪。我当时觉得，许飞说话有点拿腔拿调的。厉娜呢，是个可爱的吃货，人挺真诚，跟许飞也玩得到一块儿，有时候我甚至觉得她挺大度的。</p>
 <p>看她们一起逛古城，我们当时嗑的就是那句“不负少年不负卿”。直到雪山对谈，我才开始改变对厉娜的看法。后来还发生了很多事，这里就不赘述了。</p></div>
 <div>
 <p>我也不是许飞说什么、做什么都要维护她。就说当年她在台上问尚雯婕那件事，我到现在都觉得没必要。她完全可以说得缓和一点，确实有点让人家下不来台。</p>
 <p>可是，从觉得她说话不好听，到拿一张合照说她不爱国，再跑去质问品牌、质问春晚，这中间隔着大海一样深的恶意。</p>
 <p>大家都知道，政治立场是个多么敏感的问题。我很难理解，为什么有人会拿一个虚假的指控，恨不得让另一个人粉身碎骨？就因为她是所谓粉圈的“对家”吗？</p>
 <p>我做这个网页，只是想说明，事情有对错，真相是可以相信的，说话是要负责的。</p>
 <p>我在乎的是，许飞这样的人，不能、也不会再被人这么欺负了。路人也不是好惹的。</p></div></div>
 </div></section>
 <section className="flight end5" id="answer" aria-label="写在最后">
 <div className="page5">
 <div className="lastPair">
 <article>
 <p>2020 年，厉娜回忆《王牌》重聚那天的事。她像蜂鸟一样疯狂地扇动翅膀，许飞就这样被钉在了“搞事情”的耻辱柱上。<br/>当时有 20 万人点赞。</p>
 <button onClick={()=>image(['entertainment-2020.png','新浪娱乐 · 2020 年 5 月 7 日原帖'])}><img loading="lazy" decoding="async" src="./entertainment-2020.png" alt="新浪娱乐转述厉娜回忆《王牌》重聚，微博显示 20.7 万赞"/></button>
 <a href={link(review.sina.id)} {...ext}>2020.05.07　新浪娱乐原帖 ↗</a>
 </article>
 </div>
 <aside className="departure15">
 <p>六年后，许飞<a href="https://www.sina.cn/news/detail/5375254374385968.html" {...ext}>在节目里说</a>，遭遇网暴后，工作停了。她卖掉房子和车，解散团队，买了张机票离开。</p>
 <p>到了今天，竟还有人拿她当年因网暴而离开的事，倒打一耙。</p>
 <blockquote>“疫情来了，许飞润到加拿大求自由。”</blockquote>
 <details><summary>12 月 14 日 22:56:05　<span>原文截图</span></summary>
 <img loading="lazy" decoding="async" src="./proofs/5376161149358436.png" alt={rec('5376161149358436').text}/>
 <div><a href={link('5376161149358436')} {...ext}>微博原帖 ↗</a><a href="https://www.sina.cn/news/detail/5376161149358436.html" {...ext}>新浪页面 ↗</a><a href="./proofs/5376161149358436.png" download>保存截图 ↓</a></div>
 </details>
 <p className="repeat16">更让人脊背发凉的是，她们又想重演当年的故事。<br/>她们甚至想让许飞再也回不来。</p></aside>
 </div></section>
 <section id="voice" className="flight voice16" aria-label="许飞的微博与作者后记">
 <div className="page5">
 <h2>但这一次，不一样了。</h2>
 <p className="audience16" title="作者以微博点赞数作比喻，未统计独立观众人数">50 万个观众站在了许飞身前。</p>
 <figure>
 <button onClick={()=>image(['singer-evening.png','许飞 · 12 月 14 日 20:44 微博原帖'])}><img loading="lazy" decoding="async" src="./singer-evening.png" alt={singer.text}/></button>
 <figcaption><a href={link(singer.id)} {...ext}>12 月 14 日 20:44　许飞微博 ↗</a></figcaption>
 </figure>
 <div className="author16">
 <p>刚看《后会友期》时，我们透过许飞的眼睛，看见了一个美好的厉娜。后来才明白，那个美好只是来自于眼睛的主人。</p>
 <p>节目一集集看下去，旧采访一段段翻出来。<br/>这一次，观众开始用自己的眼睛来观赏许飞。</p>
 <p>在遮天蔽日的谣言和谎言中，<br/>越来越多的人看清了这个<br/>拧巴而细腻，莽撞却至诚，<br/>从内向外发光的许飞。</p>
 </div></div></section>
 <section id="skyline" ref={sky} className="flight flight12" aria-label="写给许飞">
 <div><p>这场鸿门宴，许飞躲过去了。</p><p>她凭自己的才华越飞越高。<br/>越来越多的人在看她，听她唱歌。</p>
 <h2 className="endline5">这回，你们再也别想轻易地<span>杀死这只歌唱的飞鸟。</span></h2></div>
 </section></>
}
export function Appendix({exhibit,detail,image,children,album}){
 return <><EvidenceAlbum key={album.key} initial={album.index} {...{image,detail}}/>
 <Aside {...{image,detail}}/>
 <Questions detail={detail}/>
 <div className="extras5"><Archive {...{detail,image,exhibit}}/>{children}</div>
 <Methods/>
 <Finale {...{exhibit,image,detail}}/></>
}
export function DataEnd({children}){
 return <section className="flight data5" id="data"><div className="page5">
 {children}
 <div className="folio"><a href="./datasets.html" target="_blank" rel="noreferrer">数据下载与原始档案 ↗</a><a href="#cover">回到封面 ↑</a></div>
 </div></section>
}
