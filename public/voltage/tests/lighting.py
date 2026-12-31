from playwright.sync_api import sync_playwright
from pathlib import Path
import os
pw=sync_playwright().start()
browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--disable-gpu','--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'])
p=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1,is_mobile=True,has_touch=True)
errors=[]
p.on('pageerror',lambda e: (errors.append(str(e)),print('ERR',e)))
p.on('console',lambda m: print(m.type,m.text[:350]) if m.type in ('warning','error') else None)
js=Path('js/game.js').read_text().replace('requestAnimationFrame(mo);\n\n})();','''window.volt={lt,H,Mt,kt,Dt,qt,d0,mo,ss,qe,os,getstate:()=>[O,nt?.score,nt?.combo,ct?.now,lt.director.power],
async load(i){
 const set=ss(Mt[i]);
 this.song=await S0(Y,set.mode,'track');
 this.game=new qe(set);
 this.replay=new cn(Qs(set,0,set.duration));
 this.state=new b0;
 this.frame=0;kt("game");F(I("modeLabel"),set.record.title);
},
draw(b){
 const game=this.game, t=b*game.set.beat;
 this.replay.animate(t,()=>{},game);
 const audio=this.song,idx=Math.max(0,Math.floor(t*audio.sampleRate)-2048);
 const input=this.state.follow(ko(audio.getChannelData(0).subarray(idx,idx+2048),audio.sampleRate),t,b);
 lt.draw(1000+(++this.frame)*60,game,t,hn,H.reduce,null,0,input);
 const g=lt.atmosphere.gl,c=lt.crowd?.gl;
 return [lt.director.phase,g?.getError(),c?.getError(),lt.atmosphere.count,game.dropped,lt.director.power]
}};
})();''')
assert 'window.volt' in js
p.route('**/js/game.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
p.goto(os.environ.get("VOLTAGE_URL","http://localhost:3000"))
ev=p.evaluate
# The test bridge only exists in intercepted script responses.
print('Playable charts:',ev("""()=>volt.Mt.map(r=>{
 const g=new volt.qe(volt.ss(r));
 for(const note of g.set.notes){
   g.hit(note.side,note.b*g.set.beat,note.id);
   if(note.len)g.release(note.id,(note.b+note.len)*g.set.beat);
 }
 if(g.livePrecision!==1||g.dropped!==3||g.combo!==g.set.notes.length)throw Error(r.id);
 return g.combo;
})"""))
cdp=p.context.new_cdp_session(p)
def heap():
 cdp.send('HeapProfiler.collectGarbage')
 print('heap',cdp.send('Runtime.getHeapUsage'))
heap()
for i in range(10):
 ev('volt.load('+str(i)+')')
 a=ev('''()=>{let {record:r,drop:d,duration:n}=volt.game.set;
 return [1,r.intro+3,r.breaks[0][0]+1,d-3,d+1.5,n-4].map(b=>volt.draw(b))}''')
 print(i,[r[0] for r in a]); assert [r[0] for r in a]==["intro","groove","breakdown","build","drop","final"]
 assert all(r[1:3]==[0,0] and r[3]>0 for r in a) and a[-1][4]==3
 if i==4:heap()
heap()
for q in range(4):
 ev('volt.kt("settings")')
 p.select_option('#lite',str(q))
 ev('volt.kt("game")')
 print('tier',q,ev('volt.draw(51)'),ev('[volt.lt.level,volt.lt.atmosphere.fw,volt.lt.low]'))
 assert ev('volt.lt.level')==q
for flash in [0,35,70,100]:
 ev('volt.kt("settings")')
 p.select_option('#flashes',str(flash))
 ev('volt.kt("game")')
 ev('volt.draw(48.2)')
 assert ev('volt.H.flashes')==flash
 if not flash:assert ev('volt.lt.director.burst===0 && volt.lt.director.kick===0')
p.set_viewport_size({'width':844,'height':390})
ev('volt.kt("settings")')
p.screenshot(path='/tmp/widesettings.png')
ev('volt.kt("game")')
ev('volt.draw(49.4)')
p.screenshot(path='/tmp/wide.png')
ev('volt.H.reduce=true;volt.Dt()')
ev('volt.draw(52)')
assert ev('document.querySelector("#atmosphere").hidden')
assert not errors,errors
print('OK')
browser.close()
