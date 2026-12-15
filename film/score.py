"""Original piano miniature. uv run --no-project --with mido --with numpy --with scipy python film/score.py"""
from pathlib import Path
import mido as m, numpy as np, subprocess
from scipy import signal
from scipy.io import wavfile
from tempfile import TemporaryDirectory
out=Path(__file__).resolve().parents[1]/'public'
# Four slow beats per bar, 15 bars. Last phrase opens into F major.
bass=[(38,45,53,57),(34,41,50,57),(41,48,53,57),(36,43,52,55),(38,45,53,57),(34,41,50,53),(43,50,58,62),(33,40,52,58),(34,41,53,57),(36,43,52,55),(38,45,53,60),(34,41,53,57),(41,48,57,60),(36,43,52,58),(41,48,53,57)]
mel=[[(.45,69,1.4),(2,64,.75),(2.85,65,1.55)],[(1,62,2.3)],[(.55,69,1),(1.65,72,.8),(2.75,67,1.5)],[(.7,64,2.4)],[(0,65,1.4),(1.5,64,.78),(2.4,62,2.2)],[(1,60,1),(2.2,57,1.55)],[(.25,62,.95),(1.45,65,1.25),(2.9,69,.9)],[(0,68,.5),(.59,69,1.9),(3.05,64,.7)],[(.06,65,1.3),(1.6,69,1.1),(2.8,72,1.9)],[(1,74,1),(2.15,67,1.4)],[(0,69,1.3),(1.5,72,.8),(2.5,76,1.33)],[(0,77,1.58),(1.8,74,.89),(2.89,69,1.5)],[(.45,72,1.2),(1.9,67,.74),(2.8,69,1.3)],[(.2,67,1.5),(2,64,1.45)],[(.25,65,3.65),(.43,72,3.1)]]
rng=np.random.default_rng(429)
events=[]
for bar,(ch,phrase) in enumerate(zip(bass,mel)):
 lift=[0,1,1,0,1,0,2,3,4,6,10,13,10,5,2][bar]
 for j,key in enumerate(ch):
  events.append((bar*4+[0,.53,1.11,2.1][j],key,[3.4,2.8,2.1,1.54][j],34+lift-j*2))
 for j,(t,key,d) in enumerate(phrase):
  events.append((bar*4+t,key,d,54+lift-j*2))
  if bar in (10,11,12) and j==0:events.append((bar*4+t+.03,key-12,d,32))
mid=m.MidiFile(type=0,ticks_per_beat=480)
tr=mid.add_track('To Kill a Singing Bird')
tr.append(m.MetaMessage('set_tempo',tempo=1000000));tr.append(m.Message('program_change',program=0))
msgs=[];rate=32000; mix=np.zeros((rate*60,2))
for start,n,d,v in sorted(events):
 start=max(0,start+rng.normal(0,.011));v+=int(rng.normal(0,2))
 for t,on in [(start,True),(start+d,False)]:msgs.append((round(t*480),m.Message('note_on' if on else 'note_off',note=n,velocity=v if on else 0)))
 f=440*2**((n-69)/12)
 i=round(rate*start);t=np.arange(min(len(mix)-i,round((d+1.8)*rate)))/rate
 y=0
 for k,amp in enumerate([1,.51,.22,.15,.061,.034,.014,.008],1):
  w=t*(2*np.pi*f*k*(1+.000072*k*k))
  y+=amp*np.exp(-t*(.47+.0011*f)*k**.76)*(np.sin(w)+.41*np.sin(w*1.00088))
 y+=rng.normal(0,.028,len(t))*np.exp(-58*t)
 y*=(1-np.exp(-t*265))*np.exp(-np.maximum(t-d,0)*6.5)*(v/65)**1.55
 pan=.47+(n-60)*.008
 mix[i:i+len(y)]+=y[:,None]*np.sqrt([1-pan,pan])
last=0
for t,msg in sorted(msgs,key=lambda item:item[0]):
 msg.time=t-last;tr.append(msg);last=t
tr.append(m.MetaMessage('end_of_track',time=60*480-last))
mid.save(out/'killabird.mid')
for c in range(2):
 t=np.arange(rate*4)/rate
 ir=signal.sosfilt(signal.butter(2,2800,fs=rate,output='sos'),rng.normal(0,1,len(t)))*np.exp(-t*2.4)*np.minimum(1,t*14)
 mix[:,c]+=signal.fftconvolve(mix[:,c],ir*.38/np.linalg.norm(ir))[:len(mix)]
mix[-rate*3:]*=np.linspace(1,0,rate*3)[:,None]
with TemporaryDirectory() as tmp:
 path=Path(tmp)/'piano.wav'
 wavfile.write(path,rate,(mix/np.abs(mix).max()*23500).astype('int16'))
 subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(path),'-ar','44100','-b:a','192k','-metadata','title=To Kill a Singing Bird',str(out/'killabird.mp3')],check=True)
