from playwright.sync_api import sync_playwright
from pathlib import Path
from collections import Counter
import hashlib,json,re
base=Path('dist').resolve()
data=json.loads(Path('src/data.json').read_text())
rows=data['rows']
lookup={x['id']:x for x in rows}
assert len(rows)==len(lookup)==4641 and len(data['accounts'])==2898
assert len(set(x['minute'] for x in rows))==1141
assert json.loads((base/'events.json').read_text())==rows
assert len([r for r in rows if r['lane']==5])==1851
assert min(r['sec'] for r in rows if r['lane']==5)==59899
assert lookup['7719055964800107323']['lane']==0 and lookup['7719055964800107323']['originalLane']==7
assert lookup['5376085955185294']['account']!=lookup['5376086973356561']['account']
assert lookup['5376087655974780']['account']==lookup['5376096333728170']['account']
# A reply can establish the order in this thread, not across the entire debate.
initial,reply=(lookup[i] for i in ('6b1fdeba0000000034016bc0','6b1fdfa6000000002c02412b'))
assert reply['parent']==initial['id'] and (initial['sec'],reply['sec'])==(73146,73383)
assert '惊喜同台' in initial['text'] and '严查厉娜及其经纪人' in reply['text']
gala=sorted((r for r in rows if r['root']=='6b14e0c1000000000901e9ca'),key=lambda r:r['sec'])
same=[r for r in gala if '飞飞和好朋友邱晨惊喜同台' in re.sub('[^一-龥]','',r['text'])]
before=[r for r in same if r['sec'] < reply['sec']]
assert (len(same),len({r['account'] for r in same}))==(72,36)
assert (len(before),len({r['account'] for r in before}))==(10,4)
assert before[-1]==initial and reply['sec']-before[0]['sec']==11196
assert next(r for r in gala if '经纪人' in r['text'])==reply
cohort=json.loads((base/'cohort-totals.json').read_text())['all']
assert (cohort['either'],cohort['total'])==(60,86)
assert lookup['5376087707617436']['role']=='clarify'
assert lookup['5376087707617436']['parent']=='5376087437872130'
assert all(r['id'] in data['calls'] for r in rows if r['role']=='call')
assert all(r['evidence'] in lookup[i]['text'] for i,r in data['calls'].items())
for r in data['relations']:
 if r['type']=='image':
  assert hashlib.sha256((base/r['file']).read_bytes()).hexdigest()==r['sha']
 if r.get('source'):
  assert lookup[r['target']]['parent']==r['source']
assert all(x['side']=='unknown' for x in data['accounts'].values() if x['platform']!=0)
analysis=data['analysis']
assert len(analysis['before'])==6 and len({lookup[i]['account'] for i in analysis['before']})==2
assert len(data['calls'])==24
assert [len(g['ids']) for g in analysis['groups']]==[70,100,117,138]
assert [g['authors'] for g in analysis['groups']]==[35,47,59,77]
assert [g['accounts'] for g in analysis['pairs']]==[7,0,0,0,1,7]
assert [g['within600'] for g in analysis['pairs']]==[4,0,0,0,0,4]
assert '攻击有时候是最好的防守' in lookup['5376096477647437']['text']
assert all('reading' in r for r in rows if '狒' in r['text'])
assert len([r for r in rows if r['role']=='call' and '狒狒' in r['text']])==1
assert all(lookup[k]['role']!='call' for k in ('6b200c23000000002c004a26','6b200c57000000002c025be0'))
for g in analysis['groups']:
 assert len({lookup[i]['account'] for i in g['ids']})==g['authors']
 assert all(lookup[i]['root']==analysis['root'] for i in g['ids'])
 assert len({lookup[i]['account'] for i in g['peak']['ids']})==g['peak']['accounts']
for f in (base/'cards').glob('*.png'):
 assert hashlib.sha256(f.read_bytes()).hexdigest()==json.loads((base/'cards/sources.json').read_text())[f.name]['sha256']
rev=data['review']
assert len(data['lanes'])==10 and len(rev['gallery'])==10
assert sum(r['id']=='5376350330554245' for r in rows)==1
assert rev['statement']['accounts']==109 and len(rev['statement']['matched'])==14
assert rev['sina']['attitudes_count']==207425
for g in rev['gallery']:
 assert hashlib.sha256((base/g['file']).read_bytes()).hexdigest()==g['sha']
assert len(rev['quake']['results'])==56 and len(rev['quake']['tags'])==24
print('Verified records, accounts, calls, relations and images')
with sync_playwright() as p:
 browser=next(Path.home().glob('.cache/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell'),None)
 b=p.chromium.launch(executable_path=str(browser) if browser else None)
 for w,h in [(1280,800),(390,844)]:
  pg=b.new_page(viewport={'width':w,'height':h})
  pg.set_default_timeout(4000)
  err=[]
  pg.on("pageerror",lambda e:err.append(str(e)))
  pg.on("requestfailed",lambda req:None if req.url.endswith(("/timeline.mp4","/killabird.mp4","/conclusions.mp4")) and req.failure=="net::ERR_ABORTED" else err.append((req.url,req.failure)))
  pg.goto((base/'index.html').as_uri())
  loc=pg.locator
  def click(q):loc(q).first.click()
  def js(q):return pg.evaluate(q)
  def has(q,t):assert t in loc(q).first.inner_text(),(q,t,loc(q).first.inner_text()[:100])
  def tab(t):click('[data-tab='+t+']')
  def chapter(t):loc('.chapters button').filter(has_text=t).click()
  def control(t):loc('.rail button').filter(has_text=t).first.click()
  def stamp(t):has('.stamp',t)
  has('.cover h1','杀死一只歌唱的飞鸟')
  has('#cover cite','第十章')
  has('#voice','观众开始用自己的眼睛来观赏许飞')
  assert '503,334' not in loc('#voice').inner_text()
  has('#voice','那个美好只是来自于眼睛的主人')
  assert loc('#voice img').count()==1
  assert loc('#playback').count()==0
  assert loc('#answer img').count()==2
  assert loc('.departure15 details a').first.get_attribute('href').endswith('/5376161149358436')
  assert js('document.querySelector("audio").paused')
  click('.sound5');pg.wait_for_function('document.querySelector("audio").currentTime>0');click('.sound5')
  assert loc('#findings article').count()==6
  has('#findings .eventTitle','厉娜方攻击许飞政治立场事件')
  has('#findings .credit10 h2','数据分析结论')
  has('#findings .credit10 small','Astra 6.3 High 辅助分析')
  has('#methods','3,046')
  has('#methods','我和 Astra 6.3')
  has('#why','雪山对谈')
  has('#why','可爱的吃货')
  assert '她为什么离开' not in loc('#why').inner_text()
  has('#questions','Astra 6.3 High')
  has('#skyline','鸿门宴')
  has('.prologue10','初心没有参与')
  has('.prologue10','借助 AI')
  has('.prologue10','商业利益')
  assert '万劫不复' in loc('.prologue10').inner_text()
  has('#findings article:nth-of-type(5)','4 个账号发了 10 条')
  has('#findings article:nth-of-type(5)','颠倒了先后')
  has('#findings .findingNote','先后可查')
  has('#findings article:nth-of-type(6)','约 70%')
  assert loc('.enter5 a[download]').count()==4
  for file,seconds in [('highlights',30),('conclusions',120)]:
   assert loc('.enter5 a[download][href="./'+file+'.mp4"]').count()==1
   assert (base/(file+'.mp4')).stat().st_size>100000
  click('.enter5 a:last-child')
  pg.wait_for_timeout(400)
  duration=loc('#chapters [aria-label="简版时长"]')
  scenes=loc('.stepName select')
  pg.evaluate("document.querySelector('#chapters').scrollIntoView({behavior:'instant'})")
  pg.wait_for_function("document.querySelector('.seek9').valueAsNumber > .2",timeout=8000)
  click('.painting9')
  paused=loc('.seek9').input_value()
  pg.wait_for_timeout(200)
  assert loc('.seek9').input_value()==paused
  assert loc('#chapters .under9').count()==0
  for seconds in ('30','120'):
   duration.select_option(seconds)
   options=scenes.locator('option').all_text_contents()
   assert len(options)==(36 if seconds=='120' else 12)
   introText=loc('#chapters canvas').get_attribute('aria-label')
   if seconds=='120':
    assert all(row in introText for row in loc('#findings article p').all_inner_texts())
    assert '数据分析结论' in introText and '6.3 High' in introText
    assert sum('垫背' in v for v in options)==1
   else:
    assert '政治构陷' in introText
    assert sum('否认造谣' in v for v in options)==1
   assert sum('合作有变' in v for v in options)==1
   scenes.select_option(index=1)
   assert float(loc('.seek9').input_value())==(3 if seconds=='120' else 2)
   if seconds=='30':
    scenes.select_option(index=2)
    assert float(loc('.seek9').input_value())==5
  assert js("document.querySelector('#chapters + #logic + #top')!==null")
  has('#top h1','详细数据浏览')
  has('#logic .folio','这些指控站得住脚吗？')
  has('#logic .folio','GPT Astra 6.3 High')
  assert loc('#logic nav button').all_inner_texts()==['合照','七一','关注','出国','经纪人']
  js("document.querySelector('#logic').scrollIntoView({behavior:'instant'})")
  pg.wait_for_timeout(180)
  positions=[]
  for n in (0,1,2,3,4,0):
   loc('#logic nav button').nth(n).click()
   pg.wait_for_timeout(120)
   positions.append(loc('#logic nav').bounding_box()['y'])
   assert max(positions)-min(positions)<1,positions
   for q in loc('#logic [data-quote]').all():
    assert q.locator('span').inner_text()[1:-1] in lookup[q.get_attribute('data-quote')]['text']
  loc('#logic nav button').first.click()
  click('#logic [data-quote]');has('#top dialog','飞飞支持港毒');click('#top .modalHead button')
  assert loc('#gallery .album-card').count()==6
  has('#gallery nav','网友截图')
  assert js("!!document.querySelector('#gallery + #aside + #questions')")
  assert loc('#aside .aside-evidence button').count()==3
  for f in json.loads((base/'proofs/replies.json').read_text()).values():
   assert hashlib.sha256((base/f['file']).read_bytes()).hexdigest()==f['sha256']
  for btn in loc('#aside .aside-evidence button').all():
   btn.click()
   assert loc('#top dialog .photo img').get_attribute('src')==btn.locator('img').get_attribute('src')
   click('#top .modalHead button')
  for btn in loc('.aside-proof').all():
   btn.click()
   has('#top dialog',btn.locator('span').inner_text().split('”')[0].strip('“'))
   click('#top .modalHead button')
  scenes.select_option(index=11)
  assert '合照' in loc('#chapters canvas').get_attribute('aria-label')
  click('#chapters .proofOpen12')
  assert loc('.proofDialog12[open] figure').count()==2
  click('.proofDialog12[open] header button')
  click('.archive9>summary')
  loc('#transcript article').first.wait_for(state='attached')
  assert loc('#transcript article').count()==11
  assert js('document.documentElement.scrollWidth<=innerWidth')
  for link in loc('#transcript article [data-line]').all():
   key=link.get_attribute('data-line')
   assert link.locator('strong').inner_text()[1:-1] in (lookup.get(key) or data['review']['backdrop'][key])['text']
  has('.ratio5','48.6%');has('.ratio5','10.0%')
  click('.ratio5');has('#exhibits','109 个账号中')
  click('#exhibits .rtabs4 button')
  for idx,count in [(1,8),(2,10),(3,35)]:
   loc('#gallery nav button').nth(idx).click()
   click('.album-card')
   for i in range(count):
    assert js('document.documentElement.scrollWidth<=innerWidth')
    if loc('.album-zoom img').count():
     loc('.album-zoom img').evaluate('el=>el.decode()')
    if idx==1:
     for el in loc('#gallery [data-id]').all():
      assert el.locator('strong').inner_text() in lookup[el.get_attribute('data-id')]['text']
    if i<count-1:loc('.album footer button').last.click()
   click('.album-info>button')
  loc('.album input').fill('路人留下印象')
  click('.album-card');has('.album-info','原始评论')
  click('.album-zoom');click('#top .modalHead button')
  loc('.album input').fill('')
  click('.data5 .fold5>summary')
  has('.intro4','40 分 50 秒')
  assert loc('.hit').count()==6
  assert js('document.documentElement.scrollWidth<=innerWidth')
  click('.verify4');has('.brief dialog','7 条');click('.brief .modalHead button')
  click('.quoted');has('#top dialog','惊喜同台');click('#top .modalHead button')
  for i in range(7):
   loc('.pager4 button').nth(i).click()
   assert js("document.querySelector('.brief-card').scrollHeight<=document.querySelector('.brief-card').clientHeight")
   assert loc('.br-nav a').first.get_attribute('href')=='./cards/0'+str(i+1)+'.png'
   if i==3:
    click('.say button');has('#top dialog','还回去');click('#top .modalHead button')
   if i==5:
    click('.density button');has('.brief dialog','70 条');click('.peak4 button');has('.brief dialog','9 条');click('.brief .modalHead button')
   if i==6:
    click('.overlap button');has('.brief dialog','2 条 / 1 个账号');click('.brief .modalHead button')
  click('.br-nav button')
  stamp('18:01');has('.words','可以铺qc')
  assert not loc('.over path').count()
  assert js('document.documentElement.scrollWidth<=innerWidth')
  assert js("document.querySelector('.rail .seg').scrollWidth <= document.querySelector('.rail .seg').clientWidth+1")
  assert js("document.querySelector('.plot canvas').width > 200")
  click('.major');tab('direct');has('.count','20 条');assert loc('.over path').count()>0
  loc('.item').filter(has_text='哪里？').first.click();stamp('18:03')
  tab('later');stamp('18:04');has('.count','2 条 · 1 个账号')
  assert loc('.over path[stroke-dasharray]').count()==1
  click('.reuse .thumb');assert loc('#top dialog img').evaluate('el=>el.naturalWidth>0')
  click('#top .modalHead button');loc('.reuse .item').last.click();stamp('18:38');tab('text');has('.words','高质量朋友圈')
  click('.actions button:last-child');has('.listHead','相同附件')
  click('.listHead button');tab('site');has('.bodylist','天猫');tab('direct');stamp('18:01')
  click('.callhead button:last-child');has('.listHead','所有号召')
  loc('.item').filter(has_text='铺平许飞').first.click();stamp('17:57')
  tab('direct');has('.bodylist','你是支持跟gd')
  chapter('超话号召');click('.atminute');assert loc('.bodylist .item').count()==5
  click('.bodylist .item');click('.by');has('.bodylist','账号路径')
  chapter('同图再现');click('.by');has('.bodylist','0683')
  assert loc('.over path').count()>=2
  click('.atminute');loc('.bodylist .item').last.click()
  chapter('春晚探班');stamp('16:38');has('.words','四年后')
  control('1 分');assert loc('.grid text').first.is_visible()
  click('.stamp');loc('input[type=time]').fill('17:24');click('form .play');stamp('17:24')
  click('.atminute');has('.bodylist','加拿大')
  click('.listHead button');control('全程')
  click('.legend button');assert loc('.legend button').first.get_attribute('aria-pressed')=='true'
  click('.rail .clear')
  loc('.rail select').select_option('call');assert loc('.ident .call').count()==1
  click('.rail .clear');click('.lane-labels button');click('.rail .clear')
  click('.legend button:last-child');has('#top dialog','30 天');click('#top .modalHead button')
  chapter('指定去处');click('.actions button');has('#top dialog','5376085955185294')
  click('#top .modalHead button');click('.playbar button:nth-child(3)');click('.playbar button:first-child');stamp('17:57')
  chapter('超话号召')
  chart=loc('[data-testid=stack]')
  chart.focus();pg.keyboard.press('ArrowRight');stamp('18:02')
  click('.stackbar .seg button:last-child');chart.click(position={'x':6,'y':18})
  assert loc('[aria-label=播放方式]').input_value()=='five'
  assert loc('[aria-label=播放速度]').input_value()=='8'
  click('.tour');pg.wait_for_timeout(1080);click('.go3')
  assert '09:2' in loc('.stamp').inner_text() or '09:3' in loc('.stamp').inner_text() or '09:4' in loc('.stamp').inner_text()
  assert not loc('.playbar input').is_checked()
  assert loc('[data-testid=stack] clipPath').count()==1
  loc('.playbar select').last.select_option('minutes')
  click('.tour');stamp('09:18')
  pg.wait_for_timeout(1000);stamp('09:18')
  pg.wait_for_timeout(1700);stamp('09:19')
  click('.go3')
  if w>=1000:
   click('.mast button:last-child');loc('.studio.wide').wait_for();click('.mast button:last-child')
   loc('.studio.wide').wait_for(state='detached')
  pg.get_by_text('评论串',exact=True).click();assert loc('.figure blockquote').count()==2
  loc('.query input').fill('5376085955185294');assert loc('.record').count()==1
  click('.record button:last-child');has('#top dialog','铺平')
  click('#top .modalHead button');click('.record button:first-child');has('.words','铺平')
  assert js('document.documentElement.scrollWidth<=innerWidth')
  def exhib(n):
   loc('#exhibits .rtabs4 button').nth(n).click()
   assert js('document.documentElement.scrollWidth<=innerWidth')
  exhib(0);has('#gallery','精选')
  exhib(1);loc('#exhibits .tree4 button').filter(has_text='催后援会反击').click()
  has('#exhibits blockquote','以后啥商务都没了')
  exhib(2);has('#exhibits blockquote','喷嚏')
  exhib(3);assert loc('.bins4 button').count()==183
  exhib(4);has('#exhibits','56 条微博')
  exhib(5);assert loc('[aria-label=重合账号] button').count()==14
  loc('[aria-label=重合账号] button').filter(has_text='1221').click()
  has('.pair4','为什么有港独');has('.pair4','泼脏水')
  exhib(6);assert loc('#exhibits video').count()==1
  pg.wait_for_function("document.querySelector('#exhibits video').readyState>=1")
  assert loc('#exhibits video').evaluate('v=>v.duration===120&&!v.error&&v.videoWidth===1080')
  exhib(8);has('#exhibits','158 条主评')
  exhib(7);has('#exhibits','207,425')
  chapter('超话号召');click('.stamps4');has('.album-info','重点')
  loc('[aria-label=播放方式]').select_option('five')
  assert loc('[aria-label=播放速度]').input_value()=='8'
  click('.caption4');has('.subtitles4','评论区')
  click('.tour');pg.wait_for_timeout(630);click('.go3')
  assert loc('.stamp').inner_text().strip()[-5:]>'09:19'
  assert not err,err
  print('PASS',w,h)
  pg.close()
 b.close()
