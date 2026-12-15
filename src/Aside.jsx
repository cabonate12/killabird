import React from 'react'
import {byId} from './model'

const examples=[
 ['5376356763569130','12.15　11:53','原始记录复本','啥都是厉娜的锅嗯对！'],
 ['5376009101640187','12.14　12:51','微博原页截图','北京又冷了好几度'],
 ['5376170729671931','12.14　23:34','微博原页截图','今天还想熬，怪一下厉娜吧'],
]

export function Aside({image,detail}){
 return <section className="flight aside" id="aside" aria-labelledby="aside-title">
 <div className="aside-inner">
 <div className="aside-copy">
 <h2 id="aside-title">一类特殊的加害者</h2>
 <p className="aside-lead">许飞再次遭遇网暴时，除了发起攻击和配合扩散的人，还有一类网友。他们甚至不提那项政治指控。<strong>“这算不算构陷？谁该负责？”</strong>这两个问题还没来得及谈清楚，一句反讽就先把追问本身变成了笑话，也替始作俑者开脱了。</p>

 <p>合照当然是许飞自己发的。<button className="aside-source" onClick={()=>image(['5375991044379785-1.jpg','11:40 拼图中所附的许飞微博截图'])}>原配文聊的是烤串和彩排。</button>再看 14 日下午另外两个账号的原话。</p>
 <div className="aside-records">
 {[
  ['5376061141681893','五图帖下','飞飞支持港毒'],
  ['5376085955185294','凡士林微博下','记得以后把这张图铺平许飞评论区']
 ].map(([id,where,line])=><button key={id} className="aside-proof" onClick={()=>detail(byId.get(id))}><time>{byId.get(id).time.slice(0,5)}　{where} ↗</time><span>“{line}”</span></button>)}
 </div>
 <p><strong>许飞自己发了照片，能证明她支持港独吗？能证明没人号召铺图吗？两件事都证明不了。</strong></p>
 <p>把“谁拿合照攻击她”换成“谁逼她拍照”，再去嘲笑后一个说法，这叫“稻草人谬误”。</p>
 <p>天冷了、熬夜了，当然可以开玩笑说“都怪厉娜”。可上面两条白纸黑字的留言，也能这样一笑带过吗？</p>
 <p><strong>一边是可能让许飞万劫不复的政治指控，<br/>另一边是轻飘飘的一句“啥都是厉娜的锅”。</strong></p>
 <p>等许飞挺过了这场网暴，厉娜倒还能拿到一张“替人背锅”的受害者牌。</p>
 </div>
 <div className="aside-evidence">{examples.map(([id,time,type,quote])=>
 <button key={id} onClick={()=>image(['proofs/'+id+'.png',type+' · 微博 '+id])}>
 <time>{time}　{type} ↗</time>
 <span><img loading="lazy" alt={quote} src={'./proofs/'+id+'.png'}/></span>
 </button>)}</div>
 </div></section>
}
