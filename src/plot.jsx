import React,{useLayoutEffect,useRef,useState,useMemo} from 'react'
import {accounts,order,start,end,lanes,clock,date,colorOf,radius,ordinal,coverage,roleName,label,textOf,sideName,toneColors,toneNames,big} from './model'

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const pad=16
const axis=28
export function layout(rows,width,height,lo,hi,tones=false,limit=1000){
 const band=(height-axis)/order.length
 const yAt=lane=>axis+(order.indexOf(lane)+.5)*band
 const step=(width-pad*2)/(hi-lo+1)
 const xAt=t=>pad+(t-lo)*step
 const rank=r=>(r.role==='call'?30:0)+(tones&&r.signal!=='unclear'?10:0)+ordinal.indexOf(r.role)
 const grouped=new Map()
 for(const r of rows){
   if(r.minute<lo||r.minute>hi)continue
   const k=r.minute+'-'+r.lane+'-'+r.account,p=grouped.get(k)
   if(!p)grouped.set(k,{r,list:[r],a:accounts[r.account]})
   else{p.list.push(r);if(rank(r)>rank(p.r))p.r=r}
 }
 const points=Array.from(grouped.values()),lookup=new Map()
 const scale=clamp(step/3,.7,1.13)
 for(const p of points){
   const {r,a}=p
   p.x=xAt(hi===lo?(r.precision==='秒'?r.sec/60:r.minute+.5):r.minute+.5)
   p.color=tones?toneColors[r.signal]:colorOf(a)
   p.hollow=tones?r.signal==='unclear':a.side==='unknown'
   p.big=big(a,limit)||a.verified==='red'
   p.rad=Math.min(band*.30,Math.max(r.role==='call'?5.5:r.role==='normal'?2.3:3.25,radius(a),p.big?8:0)*scale)
   p.priority=(r.role==='call'?100:0)+(p.big?60:a.verified==='red'?40:0)+(p.hollow?0:8)+(ordinal.indexOf(r.role))+p.rad
   for(const item of p.list)lookup.set(item.id,p)
 }
 // Pack vertically only. A point never moves into a neighbouring minute.
 const tails=order.map(()=>[]),places=[0]
 for(let i=1;i<=Math.floor((band/2-3)/5);i++)places.push(-i*5,i*5)
 points.sort((a,b)=>a.x-b.x||b.priority-a.priority)
 for(const p of points){
   const last=tails[p.r.lane]
   while(last.length&&p.x-last[0].x>24)last.shift()
   const y=yAt(p.r.lane)
   const options=places.filter(v=>Math.abs(v)<=band/2-p.rad-1)
   const offset=options.find(v=>!last.some(q=>Math.abs(q.y-y-v)<p.rad+q.rad+1&&p.x-q.x<p.rad+q.rad+1))
   p.y=y+(offset??options[(p.r.account*17+p.r.minute)%options.length]??0)
   p.crowded=offset==null
   if(!p.crowded)last.push(p)
 }
 points.sort((a,b)=>a.priority-b.priority)
 return {points,lookup,xAt,yAt,band,step}
}
function mark(ctx,p,alpha=1,focus=false){
 const {x,y,rad:r,a,color,r:row}=p,role=row.role
 ctx.globalAlpha=alpha
 ctx.strokeStyle=color
 ctx.lineWidth=focus?1.8:1.25
 ctx.fillStyle=p.hollow?'#0e245e':color
 ctx.beginPath()
 if(role==='call'||role==='quote'){
   const d=r+1
   ctx.moveTo(x,y-d);ctx.lineTo(x+d,y);ctx.lineTo(x,y+d);ctx.lineTo(x-d,y);ctx.closePath()
   if(role==='call'){
     ctx.strokeStyle='#ffc86c';ctx.lineWidth=2
     if(p.hollow)ctx.fillStyle='#3e3022'
   }else ctx.fillStyle='#101923'
 }else if(role==='stop'){
   ctx.moveTo(x-r-1,y-r*.75);ctx.lineTo(x+r+1,y-r*.75);ctx.lineTo(x,y+r+1);ctx.closePath();ctx.fillStyle='#0e245e'
 }else ctx.arc(x,y,r,0,Math.PI*2)
 ctx.fill();ctx.stroke()
 if(role==='done'||p.list.length>1){
   ctx.beginPath();ctx.arc(x,y,r+2.4,0,Math.PI*2)
   if(role!=='done'){ctx.globalAlpha*=.5;ctx.setLineDash([1,2])}
   ctx.stroke();ctx.setLineDash([])
 }
 if(p.big){
   const bx=x+r*.86,by=y-r*.87
   ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(bx,by,6.4,0,Math.PI*2)
   ctx.fillStyle='#ffdf90';ctx.fill()
   ctx.font='bold 10px sans-serif';ctx.textAlign='center';ctx.fillStyle='#15202c'
   ctx.fillText('V',bx,by+3.5)

 }
}
const spring=coverage['6b14e0c1000000000901e9ca'].first/60
export function Field({evidence,showSource,tones,limit,source,m,x,zoom,go,pick,edges,emphasis,reveal,lane,setLane}){
 const el=useRef(null),canvas=useRef(null),[size,set]=useState([800,440]),[hover,show]=useState(null)
 useLayoutEffect(()=>{
   const observer=new ResizeObserver(([{contentRect:r}])=>set([Math.round(r.width),Math.round(r.height)]))
   observer.observe(el.current);return ()=>observer.disconnect()
 },[])
 const [w,h]=size
 const span=zoom||end-start+1,lo=clamp(m-Math.floor(span/2),start,end-span+1),hi=lo+span-1
 const {points,lookup,xAt,yAt,band,step}=useMemo(()=>layout(source,w,h,lo,hi,tones,limit),[source,w,h,lo,hi,tones,limit])
 const selected=lookup.get(x?.id)
 const pos=selected?.x??xAt(m+.5)
 const cutoff=xAt(m+1),compact=w<530
 const spacing=zoom===1?(compact?15:10):zoom===60?(compact?15:5):zoom===180?(compact?60:20):(compact?480:240)
 const ticks=[]
 for(let i=Math.ceil((zoom===1?0:lo)/spacing)*spacing;i<=(zoom===1?59:hi);i+=spacing){
   const v=zoom===1?lo+i/60:i
   const x1=xAt(v)
   if(x1>w-22)continue
   ticks.push(<g key={i}><path d={'M'+x1+' '+axis+' V'+h} className="gridline"/>
    {Math.abs(x1-pos)>55&&<text x={x1} y="18" textAnchor={x1<27?'start':'middle'}>{zoom===1?'+'+i+'s':i===1440?'12.15':clock(i)}</text>}</g>)
 }
 const highlighted=useMemo(()=>new Set([...emphasis].map(i=>lookup.get(i)).filter(Boolean)),[lookup,emphasis])
 const current=useMemo(()=>points.filter(p=>p.r.minute===m),[points,m])
 const focus=emphasis.size>0
 // Cache the full field, clip it at the playhead and redraw only the few selected dots.
 const surface=useMemo(()=>{
   const dpr=Math.min(devicePixelRatio||1,2)
   const buf=document.createElement('canvas');buf.width=w*dpr;buf.height=h*dpr
   const ctx=buf.getContext('2d');ctx.scale(dpr,dpr)
   for(const p of points)mark(ctx,p,p.crowded?.48:p.hollow?.82:1)
   return buf
 },[points,w,h])
 useLayoutEffect(()=>{
   const ctx=canvas.current.getContext('2d')
   ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,surface.width,surface.height)
   ctx.scale(surface.width/w,surface.height/h)
   ctx.globalAlpha=focus?.18:1
   if(reveal){ctx.save();ctx.beginPath();ctx.rect(0,0,cutoff,h);ctx.clip()}
   ctx.drawImage(surface,0,0,w,h)
   if(reveal)ctx.restore()
   if(!focus&&reveal){ctx.fillStyle='#09121b45';ctx.fillRect(0,0,cutoff,h)}
   for(const p of highlighted)if(!reveal||p.r.minute<=m)mark(ctx,p,1,true)
   if(!focus)for(const p of current)mark(ctx,p,1,true)
   if(selected)mark(ctx,selected,1,true)
 },[surface,selected,highlighted,reveal,m,focus,cutoff,current])
 function hit(e){
   const r=el.current.getBoundingClientRect(),u=e.clientX-r.left,v=e.clientY-r.top
   let near=null,min=Infinity
   for(const p of points){
     if(Math.abs(p.x-u)>17||(reveal&&p.r.minute>m))continue
     const d=Math.hypot(u-p.x,v-p.y)-(highlighted.has(p)?3:0)
     if(d<=Math.max(p.rad+4,8)&&d<=min){min=d;near=p}
   }
   return {near,time:clamp(Math.floor((u-pad)/step)+lo,lo,hi)}
 }
 const info=hover&&lookup.get(hover.r.id)
 const head=clamp(pos,39,w-39)
 return <div className="field">
 <div className="lane-labels">{order.map(l=><button key={l} className={lane===l?'filterOn':x?.lane===l?'lit':''} onClick={()=>setLane(lane===l?null:l)} title={'只看'+lanes[l]}>{lanes[l]}{l===7&&<small>微博独立帖</small>}{l===5&&<small>12.06 旧帖</small>}{l===1&&<small>厉娜合作</small>}</button>)}</div>
 <div className="plot" ref={el}>
 <svg width={w} height={h} className="grid">
 <defs><pattern id="shade" patternUnits="userSpaceOnUse" width="7" height="7"><path d="M0 7L7 0" stroke="#728499" opacity=".19"/></pattern></defs>
 {ticks}
 {order.map(l=><g key={l}><rect x={0} y={yAt(l)-band/2} width={w} height={band} fill={l===x?.lane?'#a1cfff0c':'none'}/><path d={'M0 '+yAt(l)+'H'+w} stroke={l===x?.lane?'#486078':'#354c83'}/></g>)}
 {spring>lo&&<g><rect y={yAt(5)-band/2+2} width={Math.min(w,xAt(Math.floor(spring)))} height={band-4} fill="url(#shade)"/>{xAt(spring)>84&&<text x={8} y={yAt(5)-4}>未收录</text>}</g>}
 <path d={'M'+pos+' 22V'+h} stroke="#94efd6" strokeOpacity=".7" strokeWidth="1.2"/>
 <rect x={head-35} y={0} width={70} height={22} rx="4" fill="#a2f6dc"/>
 <text x={head} y={15} textAnchor="middle" style={{fill:'#09241d',fontWeight:700}}>{zoom===1&&x?x.time:clock(m)}</text>
 </svg>
 <canvas aria-label="发言时间线，点击记录查看原文" width={surface.width} height={surface.height} ref={canvas}
 onPointerLeave={()=>show(null)} onPointerMove={e=>{if(e.pointerType==='mouse')show(hit(e).near)}} onClick={e=>{const {near,time}=hit(e);show(null);near?go(near.r):pick(time)}}/>
 <svg width={w} height={h} className="over">
 {edges.map(([from,to,kind],i)=>{
   const a=lookup.get(from),b=lookup.get(to)
   if(!a||!b||a===b||(reveal&&b.r.minute>m))return null
   const arc=Math.min(band*.48,Math.abs(b.x-a.x)*.3+6)
   const path=a.r.lane===b.r.lane?'M'+a.x+' '+a.y+' Q'+(a.x+b.x)/2+' '+(Math.min(a.y,b.y)-arc)+' '+b.x+' '+b.y:'M'+a.x+' '+a.y+' L'+b.x+' '+b.y
   return <path key={i} d={path} fill="none" stroke={kind==='account'?'#9ae3ff':kind==='direct'?'#90f5d3':'#ffc070'} strokeWidth={kind==='account'?1.15:1.5} strokeDasharray={kind==='shared'?'4 4':undefined} opacity=".82"/>
 })}
 {current.filter(p=>p.r.role==='call'||p===selected).map(p=><circle className="wave" key={p.r.id} cx={p.x} cy={p.y} r={p.rad+5} stroke={p.r.role==='call'?'#ffc86c':'#90f5d3'}/>)}
 {[...new Set([info,selected])].filter(Boolean).map(p=><circle key={p.r.id} cx={p.x} cy={p.y} r={p.rad+5} fill="none" stroke={p===selected?'#a2f6dc':'white'} strokeWidth={1.5}/>)}
 </svg>
 {evidence.filter(g=>g.minute>=lo&&g.minute<=hi&&(!reveal||g.minute<=m)).map(g=><button type="button" className="stamps4" key={g.id} title={date(g.minute)+' '+g.time+'　查看转载配图'} aria-label={'截图 '+g.time} onClick={()=>showSource(g.index)} style={{left:clamp(xAt(g.minute+.5),12,w-12)}}>▧</button>)}
 {info&&<div className="tip" style={{left:clamp(info.x-110,0,Math.max(0,w-240)),top:info.y>h-145?'auto':info.y+17,bottom:info.y>h-145?h-info.y+14:'auto'}}><b>{date(info.r.minute)}　{info.r.time}　{roleName[info.r.role]}</b><br/>{label(info.r)} · {tones?toneNames[info.r.signal]:sideName[info.a.side]} {info.a.followers!=null?info.a.followers.toLocaleString()+' 粉丝':''}{info.list.length>1?' · '+info.list.length+' 条':''}<p>{textOf(info.r).slice(0,56)}</p></div>}
 </div></div>
}
