import React,{useState,useRef,useEffect} from 'react'
import {Pause,Play,RotateCcw,ChevronLeft,ChevronRight,Camera,Download,ArrowDown,ZoomIn,X} from 'lucide-react'
import {at,render,ready,loadThumb,scenes as fullScenes,cuts,length,position,evidenceFor} from './reels'
import {rows} from './model'
import './reel.css'

const previewEnd=new URLSearchParams(location.search).get('frame')==='end'
const format=t=>'0'+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
export function Reel({data=false,seek}){
 const [playing,run]=useState(!previewEnd),[shown,show]=useState(false),[speed,rate]=useState(1)

 const [seconds,duration]=useState(data?60:120)
 const [time,set]=useState(previewEnd?length:0),[wide,layout]=useState(false),[loaded,load]=useState(false)
 const canvas=useRef(),root=useRef(),touch=useRef(),moment=useRef(time)
 const short=seconds===30,scenes=short?cuts:fullScenes
 const s=at(data,time,short)
 const elapsed=time*seconds/length
 const proof=useRef()
 const files=evidenceFor(data,time,short)
 function showProof(){
  run(false)
  proof.current.showModal()
  proof.current.scrollTop=0
 }
 function move(x,pause=true){
  if(pause)run(false)
  moment.current=Math.max(0,Math.min(length,x));set(moment.current)
  if(moment.current===length)run(false)
 }
 const replay=()=>{move(0,false);run(true)}
 const toggle=()=>{if(time===length)replay();else run(!playing)}
 function skip(dir){
  if(data)move(time+dir)
  else if(time===length&&dir<0)move(scenes.at(-1).t)
  else move(dir>0?scenes.find(x=>x.t>time+.001)?.t??length:scenes.findLast(x=>x.t<at(false,time,short).t)?.t??0)
 }
 useEffect(()=>{
  const obs=new IntersectionObserver(([entry])=>{
   const available=Math.min(entry.rootBounds?.height||innerHeight,entry.boundingClientRect.height)
   show(entry.intersectionRect.height>=available*.65)
  },{threshold:Array.from({length:21},(_,i)=>i/20)})
  obs.observe(root.current)
  const resize=()=>layout(innerWidth>innerHeight&&(innerWidth>780||innerHeight<=570))
  resize();window.addEventListener('resize',resize)
  ready().catch(()=>{}).then(()=>load(true))
  return()=>{obs.disconnect();window.removeEventListener('resize',resize)}
 },[])
 useEffect(()=>{
  if(!shown)return
  const key=e=>{
   if(document.querySelector('dialog[open]')||e.altKey||e.target.matches('input,select,textarea'))return
   if(e.ctrlKey&&e.key==='End'){e.preventDefault();move(length);return}
   if(e.ctrlKey||e.metaKey)return
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();skip(e.key==='ArrowRight'?1:-1)}
   if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();toggle()}
  }
  window.addEventListener('keydown',key)
  return()=>window.removeEventListener('keydown',key)
 })
 useEffect(()=>{
  if(!shown||!loaded||!playing)return
  let id,last=performance.now()
  function step(now){
   if(now-last>=14){
    if(!document.hidden&&!document.querySelector('dialog[open]'))move(moment.current+Math.min(120,now-last)*speed*60/seconds/1000,false)
    last=now
   }
   id=requestAnimationFrame(step)
  }
  id=requestAnimationFrame(step)
  return()=>cancelAnimationFrame(id)
 },[seconds,speed,playing,shown,loaded])
 const [revision,repaint]=useState(0)
 const frameId=files[0]?.id??s.id
 useEffect(()=>{
  if(!shown)return
  let active=true
  loadThumb(frameId)?.then(()=>{if(active)repaint(n=>n+1)})
  const next=scenes[scenes.indexOf(s)+1]
  if(next)loadThumb(next.id)
  return ()=>{active=false}
 },[shown,frameId,scenes,s])
 // While a title card is stationary, only the transport needs to animate.
 const paintTime=['opening','findings','closing'].includes(s.id)?s.t:time
 useEffect(()=>{if(loaded)render(canvas.current,data,paintTime,wide,!playing,false,short)},[paintTime,loaded,wide,playing,short,revision])
 function save(){
  run(false)
  const pic=document.createElement('canvas'),a=document.createElement('a')
  render(pic,data,time,false,true,false,short)
  a.href=pic.toDataURL('image/png');a.download=(data?'发言时间线':'杀死一只歌唱的飞鸟')+'-'+time.toFixed(2)+'.png';a.click()
 }
 function flip(e){
  if(!touch.current)return
  const p=e.changedTouches[0],dx=p.clientX-touch.current[0],dy=p.clientY-touch.current[1]
  if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(dy)*1.5)skip(dx<0?1:-1)
  touch.current=null
 }
 return <section className={'reel9 '+(wide?'land9 ':'')+(data?'facts9':'tale9')} id={data?'playback':'chapters'} ref={root} aria-label={data?'十条时间线':'事件始末'}>
 <div className="reelBox9">
 <div className="reelPage12">
 <button className="painting9" onClick={toggle} aria-label={playing?'暂停画面':'播放画面'} onTouchStart={e=>touch.current=[e.touches[0].clientX,e.touches[0].clientY]} onTouchEnd={flip}>
 <canvas ref={canvas} width="1080" height="1920" aria-label={s.h+' '+s.p+' '+s.q+' '+s.n}/></button>
 {files.length>0&&<button className="proofOpen12" onClick={showProof} title="放大证据" aria-label="查看此帧证据"><ZoomIn size={16}/></button>}
 </div>
 <dialog className="proofDialog12" ref={proof} onClick={e=>{if(e.target===proof.current)proof.current.close()}}>
 <div><header><strong>本帧证据</strong><button aria-label="关闭证据" onClick={()=>proof.current.close()}><X size={22}/></button></header>
 {files.map(({id,file,type,url},i)=><figure key={file}>
 <figcaption><b>{type}</b><a href={'./'+file} download>保存图片 ↓</a></figcaption>
 <a href={'./'+file} target="_blank" rel="noreferrer"><img src={'./'+file} alt={type} loading="lazy"/></a>
 <footer>{id==='quietEnd'?'禁娱公告':id==='quake'?'地震通报':id}<a href={url} target="_blank" rel="noreferrer">{type==='原始记录复本'?'所属原帖':'来源'} ↗</a></footer>
 </figure>)}
 <a className="zip12" href={'./'+(short?'highlights':'conclusions')+'-frames.zip'} download>全部 {scenes.length} 张关键帧和来源 ↓</a>
 </div></dialog>
 <div className="transport9">

 <input className="seek9" type="range" aria-label="回放进度（秒）" min={0} max={seconds} value={elapsed} step="any" onChange={e=>move(+e.target.value*length/seconds)}
 onKeyDown={e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(time+(e.key==='ArrowRight'?1:-1)*length/seconds)}
 }} aria-valuetext={format(elapsed)+' / '+format(seconds)} style={{'--progress':time/length*100+'%'}}/>
 {!data&&<div className="stepName">
 <select aria-label="跳到关键画面" value={s.id} onChange={e=>move(scenes.find(v=>v.id===e.target.value).t)}>
 {scenes.map(({id,h})=><option key={id} value={id}>{h}</option>)}
 </select>
 <time><b>{format(elapsed)}.{Math.floor(elapsed*10)%10}</b> / {format(seconds)}</time>
 </div>}
 <div className="buttons9">
 <button onClick={toggle} aria-label={playing?'暂停':'播放'}>{playing?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</button>
 {data&&<time>{format(elapsed)}</time>}<button disabled={time===0} className="replay9" aria-label="从头重播" title="从头重播" onClick={replay}><RotateCcw/></button>
 <button onClick={()=>skip(-1)} aria-label={data?'前一秒':'上一条'} disabled={time===0}><ChevronLeft/></button>
 <button onClick={()=>skip(1)} aria-label={data?'后一秒':'下一条'} disabled={time===length}><ChevronRight/></button>
 {!data?<select aria-label="简版时长" value={seconds} onChange={e=>{duration(+e.target.value);replay()}}><option value={30}>30 秒</option><option value={120}>2 分钟</option></select>:<select aria-label="回放速度" value={speed} onChange={e=>rate(+e.target.value)}>{[.5,1,1.5,2].map(n=><option key={n} value={n}>{n}×</option>)}</select>}
 <button aria-label="保存竖屏截图" title="保存竖屏截图" onClick={save} disabled={!loaded}><Camera/></button>
 {data&&<a download href="./conclusions.mp4" aria-label="下载短片" title="下载短片"><Download/></a>}
 </div>
 {data&&<div className="under9">
 <button onClick={()=>{run(false);seek(rows[position(true,time).idx])}}>查看此刻的记录</button>
 <a href="#top">探索全部发言 <ArrowDown/></a>
 </div>}
 </div>
 </div>
 </section>
}

// A trackpad gesture often ends before the native 50% threshold. Consume its
// momentum only between full-screen pages, never inside the research tools.
export function usePageSnap(){
 useEffect(()=>{
  
  let lock=0,previous=0,direction=0
  function wheel(e){
   if(!e.deltaY||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||document.querySelector('dialog[open],.wide'))return
   if(e.target.closest('input,select,textarea,.bodylist,.scroll4,.scrollable,[data-native-scroll]'))return
   const now=performance.now(),dir=Math.sign(e.deltaY)
   // Keep the inertia of one physical tick from advancing a second page.
   if(now<lock||(dir===direction&&now-previous<95)){
    e.preventDefault();previous=now;return
   }
   const targets=[...document.querySelectorAll('#root>.cover,#root>#findings,#root>.reel9,#root>#transcript,#root>#top,#root>#gallery,#root>#aside,#root>#logic,#root>#questions,#root>.extras5,#root>#methods,#root>#why,#root>#answer,#root>#voice,#root>#skyline,#root>#data')]
   const max=document.documentElement.scrollHeight-innerHeight
   const stops=[0]
   for(const el of targets){
    const box=el.getBoundingClientRect(),y=box.top+scrollY
    if(y>max+2)break
    if(y-stops.at(-1)>20)stops.push(y)
    const extra=Math.min(max,y+box.height-innerHeight)
    if(extra-y>32){
     for(let a=y+innerHeight*.86;a<extra-48;a+=innerHeight*.86)stops.push(a)
     stops.push(extra)
    }
   }
   if(max-stops.at(-1)>20)stops.push(max)
   const to=dir>0?stops.find(x=>x>scrollY+12):stops.findLast(x=>x<scrollY-12)
   if(to==null)return
   e.preventDefault()
   previous=now;direction=dir;lock=now+490
   window.scrollTo({top:to,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }
  window.addEventListener('wheel',wheel,{passive:false,capture:true})
  return()=>window.removeEventListener('wheel',wheel,true)
 },[])
}
