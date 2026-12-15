import React,{useId,useMemo,useRef,useState} from 'react'

const SIDES=[
  {key:'xu',color:'#79D8FF'},
  {key:'li',color:'#FF525F'},
  {key:'both',color:'#C5A9FF'},
  {key:'none',color:'#E2E8EF'},
  {key:'unknown',color:'#708093'},
]
const SIDE_INDEX=new Map(SIDES.map((s,i)=>[s.key,i]))
const W=1000
const H=56
const TOP=5
const BOTTOM=4
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
const number=v=>v==null||v===''?null:Number.isFinite(Number(v))?Math.round(Number(v)):null

function formatMinute(value){
  const day=Math.floor(value/1440)
  const inDay=((value%1440)+1440)%1440
  const hh=String(Math.floor(inDay/60)).padStart(2,'0')
  const mm=String(inDay%60).padStart(2,'0')
  const label=day===0?'12.14':day===1?'12.15':'12.'+(14+day)
  return label+' '+hh+':'+mm
}

function accountSide(accounts,account){
  let rec=null
  if(accounts){
    if(typeof accounts.get==='function') rec=accounts.get(account)
    else if(Object.prototype.hasOwnProperty.call(accounts,account)) rec=accounts[account]
  }
  const side=rec&&typeof rec==='object'?String(rec.side||'').toLowerCase():''
  return SIDE_INDEX.has(side)?side:'unknown'
}

function accountKey(row){
  // account codes are platform-local; do not merge the same code across platforms.
  return String(row.platform==null?'':row.platform)+'\u0000'+String(row.account)
}

function buildSeries(rows,accounts,startProp,endProp){
  const validRows=Array.isArray(rows)?rows:[]
  let minRow=null
  let maxRow=null
  for(const row of validRows){
    const minute=number(row&&row.minute)
    if(minute==null) continue
    if(minRow==null||minute<minRow) minRow=minute
    if(maxRow==null||minute>maxRow) maxRow=minute
  }
  let start=number(startProp)
  let end=number(endProp)
  if(start==null) start=minRow??0
  if(end==null) end=maxRow??start
  if(end<start){const t=start;start=end;end=t}
  const n=Math.max(0,end-start+1)
  const activeSets=Array.from({length:n},()=>new Set())
  const first=new Map()
  for(const row of validRows){
    if(!row) continue
    const minute=number(row.minute)
    if(minute==null) continue
    const key=accountKey(row)
    if(!first.has(key)) first.set(key,{minute,side:accountSide(accounts,row.account)})
    if(minute>=start&&minute<=end) activeSets[minute-start].add(key)
  }
  const zeros=()=>Array.from({length:n},()=>SIDES.map(()=>0))
  const added=zeros()
  const base=SIDES.map(()=>0)
  for(const info of first.values()){
    const i=SIDE_INDEX.get(info.side)
    if(info.minute<start) base[i]++
    else if(info.minute<=end) added[info.minute-start][i]++
  }
  const active=activeSets.map(set=>{
    const out=SIDES.map(()=>0)
    for(const key of set){
      const info=first.get(key)
      const i=SIDE_INDEX.get(info?info.side:'unknown')
      out[i]++
    }
    return out
  })
  const total=[]
  const running=base.slice()
  for(let i=0;i<n;i++){
    for(let j=0;j<SIDES.length;j++) running[j]+=added[i][j]
    total.push(running.slice())
  }
  return {start,end,n,added,active,total}
}

function sum(a){let s=0;for(const v of a)s+=v;return s}
function areaPath(values,index,x,n,scaleY){
  if(!values.length) return ''
  const low=[]
  const high=[]
  for(let i=0;i<values.length;i++){
    let below=0
    for(let j=0;j<index;j++) below+=values[i][j]
    low.push([x(i),scaleY(below)])
    high.push([x(i),scaleY(below+values[i][index])])
  }
  const p=p=>p.map(([a,b])=>a.toFixed(2)+','+b.toFixed(2)).join('L')
  if(n===1){
    const a=high[0][1],b=low[0][1]
    return `M0,${a.toFixed(2)}L${W},${a.toFixed(2)}L${W},${b.toFixed(2)}L0,${b.toFixed(2)}Z`
  }
  return `M${p(high)}L${p(low.slice().reverse())}Z`
}

export function Stack({rows,accounts,start,end,m,pick,mode,reveal=false}){
  const data=useMemo(()=>buildSeries(rows,accounts,start,end),[rows,accounts,start,end])
  const activeMode=mode==='new'?'added':mode==='total'?'total':'active'
  const values=data[activeMode]
  const current=clamp(number(m)??data.start,data.start,data.end)
  const [hover,setHover]=useState(null)
  const [focused,setFocused]=useState(false)
  const rootRef=useRef(null)
  const dragging=useRef(false)
  const lastPick=useRef(null)
  const clipId='stack-clip-'+useId().replace(/[^a-zA-Z0-9_-]/g,'')
  const xValue=v=>data.n<=1?0:((clamp(v,data.start,data.end)-data.start)/(data.end-data.start))*W
  const revealWidth=data.n<=1?W:xValue(current)
  const {areas}=useMemo(()=>{
    let max=1
    for(const row of values){const total=sum(row);if(total>max)max=total}
    const plotH=H-TOP-BOTTOM
    const scaleY=v=>TOP+(1-v/max)*plotH
    const x=i=>data.n<=1?0:(i/(data.n-1))*W
    return {areas:SIDES.map((side,index)=>(
      <path key={side.key} d={areaPath(values,index,x,data.n,scaleY)} fill={side.color} opacity=".82"/>
    ))}
  },[data,activeMode])
  const hoverIndex=hover==null?null:hover-data.start
  const hoverCounts=hoverIndex==null||hoverIndex<0||hoverIndex>=data.n?null:{
    added:sum(data.added[hoverIndex]),
    active:sum(data.active[hoverIndex]),
    total:sum(data.total[hoverIndex]),
  }
  const tooltipLeft=hover==null?0:clamp(data.end===data.start?50:((hover-data.start)/(data.end-data.start))*100,6,94)
  const tooltipShift=tooltipLeft<25?'translateX(0)':tooltipLeft>75?'translateX(-100%)':'translateX(-50%)'
  const title=hover==null||!hoverCounts?'':`${formatMinute(hover)} 北京时间\n首次出现 ${hoverCounts.added}　活跃 ${hoverCounts.active}　累计 ${hoverCounts.total}`

  function minuteAt(event){
    const el=rootRef.current
    if(!el) return data.start
    const r=el.getBoundingClientRect()
    if(!r.width) return data.start
    const ratio=clamp((event.clientX-r.left)/r.width,0,1)
    return clamp(Math.round(data.start+ratio*(data.end-data.start)),data.start,data.end)
  }
  function emit(minute){
    if(minute===lastPick.current) return
    lastPick.current=minute
    if(typeof pick==='function') pick(minute)
  }
  function onPointerDown(event){
    event.preventDefault()
    dragging.current=true
    rootRef.current?.focus()
    if(event.currentTarget.setPointerCapture) event.currentTarget.setPointerCapture(event.pointerId)
    const minute=minuteAt(event)
    setHover(minute)
    lastPick.current=null
    emit(minute)
  }
  function onPointerMove(event){
    const minute=minuteAt(event)
    setHover(minute)
    if(dragging.current) emit(minute)
  }
  function onPointerUp(event){
    dragging.current=false
    if(event.currentTarget.hasPointerCapture&&event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }
  function onPointerLeave(){
    if(!dragging.current) setHover(null)
  }
  function onKeyDown(event){
    let next=null
    if(event.key==='ArrowLeft'||event.key==='ArrowDown') next=current-1
    else if(event.key==='ArrowRight'||event.key==='ArrowUp') next=current+1
    else if(event.key==='PageDown') next=current+10
    else if(event.key==='PageUp') next=current-10
    else if(event.key==='Home') next=data.start
    else if(event.key==='End') next=data.end
    if(next!=null){
      event.preventDefault()
      const target=clamp(next,data.start,data.end)
      lastPick.current=null
      emit(target)
    }
  }

  return <div
    ref={rootRef}
    role="slider"
    tabIndex={0}
    aria-label="按分钟浏览账号堆叠面积"
    aria-valuemin={data.start}
    aria-valuemax={data.end}
    aria-valuenow={current}
    aria-valuetext={formatMinute(current)+' 北京时间'}
    aria-orientation="horizontal"
    data-testid="stack"
    onKeyDown={onKeyDown}
    onFocus={()=>setFocused(true)}
    onBlur={()=>setFocused(false)}
    style={{position:'relative',width:'100%',height:56,background:'#102766',borderRadius:2,outline:focused?'2px solid #79D8FF':'none',outlineOffset:2,userSelect:'none',touchAction:'none'}}
  >
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height="56"
      preserveAspectRatio="none"
      focusable="false"
      style={{display:'block',width:'100%',height:56,overflow:'visible',cursor:'crosshair',touchAction:'none'}}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onLostPointerCapture={()=>{dragging.current=false}}
      onPointerLeave={onPointerLeave}
    >
      {reveal&&<defs><clipPath id={clipId}><rect x="0" y="0" width={revealWidth} height={H}/></clipPath></defs>}
      <rect x="0" y="0" width={W} height={H} fill="#102766"/>
      <g clipPath={reveal?`url(#${clipId})`:undefined}>{areas}</g>
      <line x1="0" y1={TOP+(H-TOP-BOTTOM)} x2={W} y2={TOP+(H-TOP-BOTTOM)} stroke="#f3f6fa" strokeOpacity=".16" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
      {data.n>0&&<line x1={xValue(current)} y1={TOP-2} x2={xValue(current)} y2={H-BOTTOM+2} stroke="#f3f6fa" strokeOpacity=".7" strokeWidth="1" vectorEffect="non-scaling-stroke"/>}
      <rect x="0" y="0" width={W} height={H} fill="transparent" style={{pointerEvents:'all'}}>
        <title>{title}</title>
      </rect>
    </svg>
    {hoverCounts&&<div style={{position:'absolute',left:tooltipLeft+'%',top:2,transform:tooltipShift,zIndex:2,pointerEvents:'none',whiteSpace:'nowrap',background:'#102766f2',border:'1px solid #2c3948',borderRadius:3,padding:'3px 7px',fontSize:11,lineHeight:1.45,color:'#f3f6fa',boxShadow:'0 3px 12px #0007'}}>
      <div style={{fontWeight:600}}>{formatMinute(hover)} <span style={{color:'#98aaba',fontWeight:400}}>北京时间</span></div>
      <div style={{color:'#c3cfda'}}>首次出现 {hoverCounts.added} · 活跃 {hoverCounts.active} · 累计 {hoverCounts.total}</div>
    </div>}
  </div>
}
