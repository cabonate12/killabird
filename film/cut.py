"""Export both 9:16 films from the same canvas and dataset as the two web players."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,zipfile,os,base64,subprocess,tempfile,sys,mimetypes,re
base=Path.cwd()
with sync_playwright() as p,tempfile.TemporaryDirectory(dir=base) as tmp:
 b=p.chromium.launch(executable_path=str(next(Path.home().glob('.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell'))))
 pg=b.new_page()
 pg.on('pageerror',lambda e:print(e,flush=True))
 pg.set_default_timeout(24000)
 js=subprocess.check_output(['./node_modules/.bin/esbuild','src/reels.js','--loader:.webp=dataurl','--loader:.png=dataurl','--bundle','--format=iife','--global-name=movie']).decode()
 doc=Path(tmp)/'movie.html'
 doc.write_text('<base href="../public/"><style>@font-face{font-family:SongBird;src:url(song.woff2);font-weight:200 900}</style><canvas></canvas>')
 pg.goto(doc.as_uri())
 names=set(re.findall(r"'[0-9a-f]{16,24}':'([^']+)'",Path('src/reels.js').read_text().split('const photos={')[1].split('}')[0]))
 names.add('flight.webp')
 names.update(x['file'] for x in json.loads(Path('src/frameProofs.json').read_text()).values())
 pg.evaluate('images=>window.birdImages=images',{name:'data:'+mimetypes.guess_type(name)[0]+';base64,'+base64.b64encode((base/'public'/name).read_bytes()).decode() for name in names})
 pg.add_script_tag(content=js)
 pg.evaluate('()=>movie.ready()')
 pg.evaluate("""host=>{window.draw=([data,t,still,short,png])=>{
  const c=document.querySelector('canvas')
  movie.render(c,data,t,false,still,false,short)
  if(!still){
   const ctx=c.getContext('2d')
   ctx.save();ctx.setTransform(1,0,0,1,0,0)
   ctx.fillStyle='#ffecc6';ctx.font='500 30px system-ui';ctx.textAlign='center'
   ctx.fillText(host,540,1890);ctx.restore()
  }
  return c.toDataURL(png?'image/png':'image/jpeg',still?.91:.95).split(',')[1]
 }}""",os.environ.get('BIRD_VIDEO_HOST','killabird.pages.dev'))
 def shot(data,t,still=False,short=False,png=False):return base64.b64decode(pg.evaluate('args=>draw(args)',[data,t,still,short,png]))
 editions=[('highlights','cuts',30),('conclusions','scenes',120)]
 if 'stills' in sys.argv or 'check' in sys.argv:
  for filename,t in [('findings',0),('overview',60)]:
   (base/'public'/(filename+'.png')).write_bytes(shot(False,t,True,png=True))
  for name,track,seconds in editions:
   short=track=='cuts'
   manifest=pg.evaluate("""short=>(short?movie.cuts:movie.scenes).map(x=>({id:x.id,t:x.t,title:x.h,evidence:movie.evidenceFor(false,x.t,short)}))""",short)
   pack=Path(tmp)/(name+'-frames.zip')
   with zipfile.ZipFile(pack,'w') as archive:
    for i,row in enumerate(manifest):
     img=shot(False,row['t'],True,short)
     archive.writestr(f"{i+1:02}_{row['id']}.jpg",img)
     Path(f'/tmp/{name}-{i:02}.jpg').write_bytes(img)
     assert row['id'] in ('opening','findings','closing') or row['evidence'],row['id']
    archive.writestr('index.json',json.dumps(manifest,ensure_ascii=False,indent=2))
    for file in sorted({ev['file'] for row in manifest for ev in row['evidence']}):
     archive.write(base/'public'/file,'sources/'+file)
   pack.replace(base/'public'/pack.name)
  sys.exit()
 for name,track,seconds in editions:
  data=False
  if len(sys.argv)>1 and name not in sys.argv:continue
  path=Path(tmp)/(name+'.mp4')
  fps=24
  proc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','-','-stream_loop','-1','-i','public/killabird.mp3','-vf','scale=in_range=full:out_range=limited,format=yuv420p','-c:v','libx264','-threads','4','-preset','veryfast','-crf','16','-maxrate','1400k','-bufsize','2200k','-c:a','aac','-b:a','160k','-af',f'afade=t=out:st={seconds-1.3}:d=1.3','-t',str(seconds),'-movflags','+faststart',str(path)],stdin=subprocess.PIPE)
  for t in range(fps*seconds):
   if t%240==0:print(name,t//fps,flush=True)
   img=shot(data,60*t/(fps*seconds),short=track=="cuts")
   proc.stdin.write(img)
  proc.stdin.close();assert proc.wait()==0
  path.replace(base/'public'/path.name)
 b.close()
