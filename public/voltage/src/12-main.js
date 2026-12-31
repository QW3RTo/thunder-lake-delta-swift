var I=t=>document.getElementById(t),so="voltage.four.v6",H={volume:94,muted:!1,music:!0,offset:0,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches,lite:!1,graphics:-1,flashes:70,grain:2,pixelLook:55,oldPixelLasers:!1,fxNoteGlow:100,fxLaserAmount:100,fxLaserIntensity:100,fxFlames:100,fxCrowdLights:100,fxSmoke:100,fxCameraFlashes:100,fxBloom:100,fxScreenShake:100,fxHitEffects:100,musicVolume:100,showHitWindow:!1,difficultyAssist:0,hudAccuracy:!0,hudCombo:!0,hudProgress:!0,hudPopups:!0,showKeyLabels:!0,padOpacity:100,highContrastNotes:!1,colorblind:"none",resScale:100,fpsCap:0,difficulty:"Normal",tutorialSeen:!1,track:Mt[0].id,playable:Mt[0].id,sfx:94,noteSpeed:1,padSize:"comfort",hitFlash:2,autoPause:!0,haptics:!0,...Object.fromEntries(Mt.map(t=>[t.id,0]))};
try{
  let t=JSON.parse(localStorage.getItem(so))||JSON.parse(localStorage.getItem("voltage.basement.v4"))||{};
  for(let e of Object.keys(H))typeof t[e]==typeof H[e]&&(H[e]=t[e])
}catch{}
if(H.lite)H.graphics=0;
if(![-1,0,1,2,3].includes(H.graphics))H.graphics=-1;
if(![0,35,70,100].includes(H.flashes))H.flashes=70;
if(![0,1,2,3].includes(H.grain))H.grain=2;
H.pixelLook=Math.max(0,Math.min(100,Math.round(Number(H.pixelLook??55)||0)));
var s0=()=>{
  try{
    localStorage.setItem(so,JSON.stringify(H))
  }catch{}
},Xe=new Un,lt=new On,mt=Mt,Se=()=>mt.find(t=>t.id===H.track)??mt[0],Nt=()=>Se().id,oo=()=>Xe.owns(H.playable)&&mt.some(t=>t.id===H.playable)?H.playable:mt[0].id,Q0=Vs(I("crate"),I("readNews"),ke),ao=t=>"0:"+String(Math.round(t)).padStart(2,"0");
function F0(){
  let t=I("crate"),e=t.children[mt.indexOf(Se())],n=t.getBoundingClientRect(),s=e.getBoundingClientRect();
  s.top<n.top?t.scrollTop+=s.top-n.top-10:s.bottom>n.bottom&&(t.scrollTop+=s.bottom-n.bottom+10)
}
function io(){
  let t=mt.indexOf(Se());
  Q0.forEach((e,n)=>{
    for(let s of e.getAnimations?.()??[])s.updatePlaybackRate?.(n===t?21/8:1)
  })
}
function ke(t){
  if(bt)return;
  let e=(t+mt.length)%mt.length,n=mt[e];
  if(Ct&&Se()===n)return;
  let s=Ct,a=e-mt.indexOf(Se());
  St(),H.track=n.id,Xe.owns(n.id)&&(H.playable=n.id),lt.bpm=n.bpm,lt.disc=Q0[e],F(I("trackTitle"),n.title),F(I("trackInfo"),n.genre.toUpperCase()),F(I("trackBpm"),n.bpm+" BPM"),F(I("trackDuration"),ao(n.duration*60/n.bpm)),F(I("trackLevel"),n.difficulty.toUpperCase()),F(I("pauseTitle"),n.title);
  for(let[o,i]of Array.from(I("crate").children).entries())i.setAttribute("aria-pressed",String(e===o));
  O==="home"&&io(),r0(),s0(),O==="home"&&(F0(),e0.selected(e,a)),s&&d0()
}
var o0=t=>ke(mt.indexOf(Se())+t);
I("previousTrack").onclick=()=>o0(-1);
I("nextTrack").onclick=()=>o0(1);
for(let t of I("selection").querySelectorAll(".titleRow, .facts"))xe(t,o0);
var un=t=>String(t).padStart(6,"0").replace(/^(...)/,"$1 "),gt=null,t0=null,Ct=!1,ge=!1,ht,be=!1,Y,yt,dn,Wt,O="menu",a0="menu",bt=!1,ct,nt,Fe=0,Xt=Nt(),et,_n,to,ro,Wn,zt=0,Qe=0,Yt=0,zn=0,Be=!1,hn=Array(z).fill(!1),pn=new Map,F=(t,e)=>{
  t.textContent!==String(e)&&(t.textContent=e)
},fe=(t,e=2800)=>{
  clearTimeout(to),F(I("toast"),t),I("toast").hidden=!1,to=setTimeout(()=>I("toast").hidden=!0,e)
},Me=[...I("hands").querySelectorAll("button")],Z0=["KICK","BASS","CLAP","KEYS"];
function Fa(){
  Me.forEach((t,e)=>{
    t.classList.remove("hold"),F(t.querySelector("span"),""),t.setAttribute("aria-label","Play "+Z0[e])
  })
}
var Xa=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0;
new ResizeObserver(()=>{
  O==="home"&&F0()
}).observe(I("crate"));
var i0=new Cn(I("menuLights"),I("musicMeter")),e0=z0(H,t=>{
  !H.muted&&H.music&&H.volume&&!Ct&&!bt&&O!=="game"&&ts(Y,Wt,t)
},()=>{
  i0.changed=!0
}),J0=new En(I("failCrt"),I("failTitle"));
function kt(t){
  O==="gameOver"&&t!==O&&J0.leave(),O=t,I("hands").hidden=t!=="game",I("hands").inert=!!gt&&t==="game",t==="game"&&(I("liveAccuracy").hidden=!!gt,Fa()),I("stage").toggleAttribute("data-menu-overlay",a0==="menu"&&(t==="settings"||t==="calibration")),I("stage").dataset.screen=t;
  for(let e of document.querySelectorAll(".screen"))e.hidden=e.id!==t;
  if(t==="game"?lt.resize():t==="gameOver"?J0.enter(H.reduce,H.lite||Be):t!=="calibration"&&i0.attach(I(t)),Bt(),t==="home"&&(r0(),F0(),io()),I("toast").hidden=!0,document.activeElement instanceof HTMLElement&&document.activeElement.blur(),t==="gameOver"&&I("gameOver").focus({preventScroll:!0}),t==="menu"){
    let e=mt.find(n=>n.id===oo());
    F(I("cueTitle"),e.title),F(I("cueBpm"),e.bpm+" BPM")
  }
  t==="lounge"?queueMicrotask(()=>{
    O===t&&e0.enter(t,I("lounge").dataset.tab)
  }):e0.enter(t)
}
function r0(){
  ys(Xe,Nt());
  let t=H[Nt()];
  I("record").hidden=!t,F(I("record").querySelector("span"),"BEST "+un(t))
}
function Dt(){
  I("sound").querySelector("use").setAttribute("href",H.muted?"#silent":"#speaker"),I("sound").setAttribute("aria-label",H.muted?"Unmute":"Mute"),I("volume").value=H.muted?0:H.volume,I("volume").style.setProperty("--value",I("volume").value+"%"),F(I("volValue"),I("volume").value+"%"),I("offset").value=H.offset,I("offset").style.setProperty("--value",(H.offset+150)/5.5+"%"),F(I("offValue"),(H.offset>0?"+":"")+H.offset+" ms"),I("musicEnabled").checked=H.music,I("reduce").checked=H.reduce,I("lite").value=H.graphics,I("flashes").value=H.flashes,I("grainLevel")&&(I("grainLevel").value=H.grain),I("sfx").value=H.sfx,I("sfx").style.setProperty("--value",H.sfx+"%"),F(I("sfxValue"),H.sfx+"%"),I("noteSpeed").value=H.noteSpeed,I("padSize").value=H.padSize,I("hitFlash").value=H.hitFlash,I("autoPause").checked=H.autoPause,I("haptics").checked=H.haptics,lt.level=H.graphics<0?lt.auto:H.graphics,I("stage").toggleAttribute("data-reduce",H.reduce),I("stage").toggleAttribute("data-no-flash",H.flashes===0),(function(){const pct=(id,v,suf="%")=>{let el=I(id);if(!el)return;el.value=v;let mn=+el.min||0,mx=+el.max||100;el.style.setProperty("--value",((v-mn)/(mx-mn||1)*100)+"%");let o=I(id+"Val");if(o)F(o,suf==="×"?Number(v).toFixed(2)+"×":Math.round(v)+suf)};pct("fxNoteGlow",H.fxNoteGlow);pct("fxLaserAmount",H.fxLaserAmount);pct("fxLaserIntensity",H.fxLaserIntensity);pct("fxFlames",H.fxFlames);pct("fxCrowdLights",H.fxCrowdLights);pct("fxSmoke",H.fxSmoke);pct("fxCameraFlashes",H.fxCameraFlashes);pct("fxBloom",H.fxBloom);pct("fxScreenShake",H.fxScreenShake);pct("fxHitEffects",H.fxHitEffects);pct("pixelLook",H.pixelLook);pct("musicVolume",H.musicVolume);pct("padOpacity",H.padOpacity);pct("resScale",H.resScale);pct("noteSpeed",H.noteSpeed,"×");const chk=(id,v)=>{let el=I(id);if(el)el.checked=!!v};chk("oldPixelLasers",H.oldPixelLasers);chk("showHitWindow",H.showHitWindow);chk("hudAccuracy",H.hudAccuracy);chk("hudCombo",H.hudCombo);chk("hudProgress",H.hudProgress);chk("hudPopups",H.hudPopups);chk("showKeyLabels",H.showKeyLabels);chk("highContrastNotes",H.highContrastNotes);chk("noFlashesToggle",H.flashes===0);const sel=(id,v)=>{let el=I(id);if(el)el.value=String(v)};sel("difficultyAssist",H.difficultyAssist);sel("colorblind",H.colorblind);sel("fpsCap",H.fpsCap);if(I("liveAccuracy"))I("liveAccuracy").style.display=H.hudAccuracy?"":"none";if(I("judge"))I("judge").style.display=H.hudCombo?"":"none";if(I("progress"))I("progress").style.display=H.hudProgress?"":"none";let handsEl=I("hands");if(handsEl){handsEl.style.opacity=(Math.max(40,Math.min(100,H.padOpacity||100))/100).toFixed(2);handsEl.classList.toggle("hide-keys",!H.showKeyLabels);}if(Wt?.level)Wt.level.gain.value=H.muted?0:(H.volume/100)*((H.musicVolume??100)/100);})(),(function(px){let d=document.documentElement;d.dataset.pixel=px<=0?"off":px>=70?"high":px>=30?"mid":"low";d.style.setProperty("--pixel-amt",(px/100).toFixed(2));lt.setPixelLook?.(px)})(Math.max(0,Math.min(100,Number(H.pixelLook??55)))),I("stage").toggleAttribute("data-lite",H.lite||Be),I("stage").dataset.padSize=H.padSize,H.reduce&&e0.stopMotion(),lt.quality(H.lite||Be),Wt&&Wt.level.gain.setTargetAtTime(H.muted?0:H.volume/100,Y.currentTime,.012),Bt(),s0()
  document.querySelectorAll("[data-difficulty]").forEach(t=>{
    t.setAttribute("aria-pressed",String(t.dataset.difficulty===H.difficulty))
  })
}
function lo(){
  return H.music&&H.volume>0&&!H.muted&&!be&&!document.hidden&&O!=="game"&&O!=="calibration"&&!Ct&&!bt
}
function mn(){
  let t=I("menuSound"),e=!!ht?.source,n=H.muted||!H.music||!H.volume,s=e?"SUBSHIFT":n?"MUSIC OFF":ht?.failed?"RETRY MUSIC":Y?.state==="running"&&ht?.loading?"LOADING\u2026":"TAP FOR SOUND";
  t.setAttribute("aria-label",e?"Mute menu music":"Play menu music"),t.setAttribute("aria-pressed",String(e)),t.querySelector("use").setAttribute("href",e?"#speaker":"#silent"),F(I("menuTrack"),s)
}
function Bt(){
  ht?.sync(lo()&&Y?.state==="running"),(H.reduce||!ht?.source&&!Ct||be||document.hidden)&&(i0.hide(),I("cover").style.transform="",I("menuLights").style.transform=""),mn()
}
function X0(){
  (!Y||Y.state==="closed")&&(Y=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Wt=cs(Y),Wt.level.gain.value=H.muted?0:H.volume/100,ht=new xn(Y,Wt.input,mn),Y.onstatechange=()=>{
    Y.state!=="running"&&go(),Bt()
  },yt=null,dn=null)
}
function l0(){
  if(lo())try{
    X0(),Y.state!=="running"&&Y.resume().then(Bt).catch(mn),Bt()
  }catch{
    mn()
  }
}
async function c0(t){
  X0();
  let e=Y.resume(),n=Y.createBufferSource();
  if(n.buffer=Y.createBuffer(1,8,Y.sampleRate),n.connect(Y.destination),n.start(),dn||(dn=ls(Y).catch(s=>{
    throw dn=null,s
  })),[yt]=await Promise.all([dn,e]),Y.state!=="running"||t&&yt.song?.id!==t.mode&&(yt.song=null,yt.song=await fs(Y,t),Y.state!=="running"))throw Error("Audio is paused")
}
function q0(t=.17){
  if(!Y||!yt||Y.state!=="running")return;
  let e=Y.createBufferSource(),n=Y.createGain();
  e.buffer=yt.snap,n.gain.value=t*(H.sfx/100),e.connect(n),n.connect(Wt.input),e.start()
}
async function co(){
  try{
    let t=zt,e=await navigator.wakeLock?.request("screen");
    O==="game"&&t===zt?Wn=e:e?.release()
  }catch{}
}
function qa(){
  pn.clear(),hn.fill(!1),Me.forEach(t=>t.classList.remove("pressed","hold")),lt.reset()
}
function St(){
  zt++,I("playhead").style.transform="scaleX(0)",I("timeline").hidden=!0,delete I("selection").dataset.preview,gt=null,Ct=!1,ge=!1,I("sample").setAttribute("aria-pressed","false"),I("sample").setAttribute("aria-label","Listen to track"),F(I("previewText"),"LISTEN"),I("game").classList.remove("playback"),I("pause").setAttribute("aria-label","Pause"),I("pause").querySelector("use").setAttribute("href","#pausePic"),Wn&&Wn.release().catch(()=>{}),Wn=null,qa(),clearInterval(ro),ct?.stop(),ct=null,queueMicrotask(Bt)
}
function Y0(){
  St(),gn.close()
}
function f0(t){
  let e=Y.currentTime-ct.t0-H.offset*.001,n=t?performance.now()-t.timeStamp:0;
  return e-(n>0&&n<100?n/1e3:0)
}
function Ya(t,e){
  if(t==="strike"){
    ct.strike(e),lt.strike(e.side,!0,e.n||0);
    if(e.n==null&&e.side!=null)lt.shatter(e.side,1);
    return
  }
  ct.grade(e),e.tail&&e.n&&lt.strike(e.side,!0,e.n);
  if(e.n&&e.side!=null)lt.shatter(e.side,e.n);
  if(e.side!=null&&e.n!=null)lt.popup(e.side,e.n,$n[e.n]||0);
  if(e.side!=null&&e.n!=null)lt.popup(e.side,e.n,$n[e.n]||0);
}
function V0(){
  ct&&gt&&gt.pump(ct)
}
function spawnPadEffect(side,quality="touch"){
  if(O!=="game")return;
  lt.pressEffect?.(side,quality);
}
async function d0(t="listen"){
  if(bt)return;
  if(Ct){
    St();
    return
  }
  bt=!0,I("stage").setAttribute("aria-busy","true"),Bt(),St();
  let e=zt;
  try{
    (H.muted||!H.volume)&&(H.muted=!1,H.volume=H.volume||94,Dt());
    let n=t==="replay",s=n?t0.set:g0(Nt(),!1,H.difficulty);
    if(yt?.song?.id!==s.mode&&fe("Loading "+s.record.title+"\u2026",2e4),await c0(s),e!==zt||document.hidden)return;
    I("toast").hidden=!0,ge=t==="showcase",Ct=t==="listen",Ct&&(yt.song.levels??=Bn(yt.song.master),es(yt.song.master));
    let a=s.beat;
    Yt=0,gt=n?new cn(t0.events):ge?new cn(Qs(s,0,s.duration)):null,ct=new Ne(Y,yt,Wt.input,s,0,!n);
    let o=n?4*a:0;
    ct.begin(Y.currentTime+.085+o),n||ge?(nt=new qe(s),I("game").classList.add("playback"),F(I("score"),un(0)),I("pause").setAttribute("aria-label",ge?"Stop demo":"Stop replay"),I("pause").querySelector("use").setAttribute("href","#x"),F(I("modeLabel"),ge?s.record.title+"  /  DEMO":"MY SET"),I("hud").querySelector("#progress i").style.left=100*s.drop/s.duration+"%",kt("game"),co()):(I("sample").setAttribute("aria-pressed","true"),I("sample").setAttribute("aria-label","Stop preview"),F(I("previewText"),"STOP")),gt&&(V0(),ro=setInterval(V0,80))
  }catch(n){
    St(),fe("Couldn\u2019t start playback. Try again."),console.warn(n)
  }finally{
    bt=!1,I("stage").removeAttribute("aria-busy"),Bt()
  }
}
function fo(){
  let t=ge?"home":"result";
  St(),kt(t)
}
function Na(t){
  lt.grain?.draw(t,H.grain,H.reduce,lt.level);
  if(O==="lounge"&&!document.hidden&&!be&&gn.frame(t,H.reduce),O==="gameOver"){
    if(!document.hidden&&!be){
      let n=ht?.source?Mn(ht.track.levels,ht.position()):null;
      J0.draw(t,n)
    }
    return
  }
  if(Ct){
    let n=ct.now/(ct.set.duration*ct.set.beat);
    if(I("playhead").style.transform="scaleX("+R(n)+")",I("timeline").style.setProperty("--position",R(n)*100+"%"),F(I("elapsed"),ao(Math.floor(Math.max(0,ct.now)))),n>=1){
      St();
      return
    }
  }
  if(H.reduce||be||document.hidden||!Ct&&!ht?.source)return;
  let e=Ct?Mn(yt.song.levels,Math.max(0,ct.now),ct.set.bpm,ct.set.drop):Mn(ht.track.levels,ht.position());
  if(O==="menu"){
    let n=e.beat*60/128,s=vn({low:e.bass,pulse:e.pulse,punch:e.pulse*e.bass,age:e.beat%1*60/128},n,e.drop);
    I("cover").style.transform=I("menuLights").style.transform=Ye(s,.55)
  }else I("cover").style.transform=I("menuLights").style.transform="";
  i0.paint(e,H.lite||Be)
}
I("sample").onclick=()=>d0();
I("listen").onclick=()=>d0("replay");
function uo(t){
  bt||(t&&ke(mt.findIndex(e=>e.id===t)),kt("home"))
}
async function qt(t,e=!1,n=!1){
  if(bt)return;
  if(gn.sync(),!Xe.owns(t)){
    St(),uo(t),fe("Finish sets to earn fame and buy this track.");
    return
  }
  bt=!0,I("stage").setAttribute("aria-busy","true"),Bt(),St();
  let s=zt;
  try{
    let a=e?nt.set:g0(t,n,H.difficulty);
    if(yt?.song?.id!==a.mode&&fe("Loading "+a.record.title+"\u2026",2e4),await c0(a),s!==zt||document.hidden)return;
    Xt=t,e?nt.restart(Fe):(nt=new qe(a,Ya),nt.shields=!a.practice&&gn.hasShield()?1:0,Fe=0);(()=>{let hb=I("hudBoosters");if(hb){let tags=a.practice?[]:gn.activeBoosters();hb.hidden=!tags.length;hb.innerHTML=tags.map(x=>'<span class="hudBoostPill" style="--tone:'+x.color+'">'+x.label+'</span>').join("");}})();
    let o=nt.set.beat;
    Yt=Fe,ct=new Ne(Y,yt,Wt.input,nt.set,Yt),ct.begin(Y.currentTime+(.055+4*o)-Yt*o),kt("game"),F(I("modeLabel"),a.record.title+" / "+(a.practice?"PRACTICE":a.bpm+" BPM")),I("hud").querySelector("#progress i").style.left=100*nt.set.drop/nt.set.duration+"%",co(),Qe=0,zn=0,po(performance.now())
  }catch(a){
    console.warn(a.message),St(),kt("home"),fe("Couldn\u2019t start audio. Tap Play again.",5200)
  }finally{
    bt=!1,I("stage").removeAttribute("aria-busy"),Bt()
  }
}
function n0(){
  if(O!=="game"||!ct)return;
  if(!gt&&nt.failed)return ho();
  if(gt){
    fo();
    return
  }
  let t=f0()/nt.set.beat;
  Fe=R(Math.floor(t/4)*4,Yt,nt.set.duration-4),Fe===nt.set.drop&&(Fe-=4),St(),kt("pauseView")
}
function Da(t){
  if(t.extras>t.grade.size/4)return"Tap only when a note hits the line.";
  let e=0,n=0;
  for(let s of t.events)s.delta<-.05&&e++,s.delta>.05&&n++;
  return n>e*1.5&&n>t.counts[0]?"You played late. Tap a little sooner.":e>n*1.5&&e>t.counts[0]?"You played early. Wait for the line.":"Tap each pad as the note hits the line."
}
function N0(t){
  let e=t*100;
  return(e<wt?Math.min(e,wt-.1):e).toFixed(1)+"%"
}
function ho(){
  let{record:t,bpm:e}=nt.set;
  t0=null,St(),F(I("failTrack"),t.title+"  /  "+e+" BPM"),F(I("failAccuracy"),N0(nt.livePrecision)),F(I("failTarget"),wt+"%"),F(I("failTip"),Da(nt)),kt("gameOver")
}
var lastAccText="",shownScore=0,scoreBumpT=0;
function Oa(t){
  if(gt)return;
  let e=!t.set.practice&&t.events.length>0&&t.livePrecision<wt/100;
  let txt=t.events.length?N0(t.livePrecision):"—";
  let el=I("liveAccuracy");
  el.classList.toggle("below",e);
  if(txt!==lastAccText){
    lastAccText=txt;
    F(I("accuracyNow"),txt);
    if(!H.reduce&&t.events.length>0){
      el.classList.remove("pulse");
      void el.offsetWidth;
      el.classList.add("pulse");
    }
  }
  F(I("accuracyGoal"),t.set.practice?"":"· TARGET "+wt+"%")
}
function Ga(){
  if(gt){
    fo();
    return
  }
  let t=nt,e=t.set,n=e.practice;
  t0={set:e,events:t.events.slice()},I("listen").hidden=!t.events.some(o=>o.press!=null);
  let s=!n&&t.score>(H[Xt]??0);
  s&&(H[Xt]=t.score,s0());
  let grade=t.precision>=.95?"S":t.precision>=.85?"A":t.precision>=.72?"B":t.precision>=.48?"C":"D";
  F(I("rankGrade"),grade+" RANK");
  I("rankFill").style.width=R(t.precision*100,0,100)+"%";
  F(I("endmode"),e.record.title+(n?"  /  PRACTICE":"")),
  F(I("rank"),t.oneTake?"ONE TAKE":t.clean?"FULL COMBO":t.precision>=.92?"HEADLINER":t.precision>=.72?"RESIDENT DJ":t.precision>=.48?"WARM UP":n?"PRACTICE OVER":"SET COMPLETE"),
  F(I("finalScore"),un(t.score)),
  F(I("best"),n?"PRACTICE SCORE":s?"NEW BEST":"BEST  "+un(H[Xt]??0)),
  F(I("percent"),t.oneTake?"100%":N0(t.precision)),
  F(I("streak"),t.best+"\xD7"),
  I("breakdown").replaceChildren();
  let early=0,late=0;
  for(let event of t.events){
    if(event.delta<-.05)early++;
    if(event.delta>.05)late++;
  }
  I("timingStats").innerHTML="<span><b>"+early+"</b> EARLY</span><span><b>"+late+"</b> LATE</span><span><b>"+Rt(t.extras)+"</b> EXTRAS</span>";
  for(let o=3;o>=0;o--){
    let i=document.createElement("div"),r=document.createElement("b");
    i.append(In[o],r),r.textContent=t.counts[o],I("breakdown").append(i)
  }
  let a=t.extras?t.extras+(t.extras===1?" extra tap.":" extra taps."):t.oneTake?"Every hit was perfect!":t.dropped===3?"Perfect Drop! You nailed both cues.":t.dropped?"You hit the drop! Aim for perfect timing.":"Release KEYS and hit KICK at the same time.";
  let award=gn.finish(n?"practice":Xt,t,H.difficulty);
  let trophyAward=I("trophyAward");
  trophyAward.hidden=n||!Xt||!award.trophies;
  if(!trophyAward.hidden){
    for(let difficulty of["Easy","Normal","Hard"]){
      let trophy=trophyAward.querySelector(`[data-difficulty="${difficulty}"]`);
      trophy?.classList.toggle("earned",!!award.trophies[difficulty])
    }
    trophyAward.setAttribute("aria-label",e.record.title+" track trophies")
  }
  if(award?.newTrophy)a+=" "+H.difficulty+" trophy earned!";
  F(I("endtip"),a),I("trainAgain").hidden=!n,I("replay").innerHTML=n?'<svg class="icon"><use href="#play"/></svg>START SET':'<svg class="icon"><use href="#retryIcon"/></svg>PLAY AGAIN',F(I("endHome"),"MAIN MENU"),St(),(()=>{
    let gradeText=I("rankGrade")?.textContent||"";
    let rankText=I("rank")?.textContent||"SET COMPLETE";
    if(!n&&award&&award.xp>0){
      window.__voltageHomeXpAnim={...award,consumed:false};
    }
    window.dispatchEvent(new CustomEvent("voltage:victory",{detail:{
      track:e.record.title,
      difficulty:H.difficulty,
      practice:!!n,
      score:t.score,
      precision:t.precision,
      best:t.best,
      oneTake:!!t.oneTake,
      rank:rankText,
      grade:gradeText,
      award:award||{credits:0,baseCredits:0,boothBonus:0,boothCredits:0,gems:0,fame:0,xp:0},
      reduce:!!H.reduce,
      flashes:H.flashes??100
    }}));
  })(),kt("result")
}
function ja(t){
  if(gt)return"";
  if(t<Yt-.16)return Yt?"Resuming from the start of the bar":Xa?"Tap when the note hits the line":"Play with D F J K";
  let{practice:e,drop:n}=nt.set;
  return t>n-5.8&&t<n-.04?t<n-1.6?"Hold KEYS":"Release KEYS and hit KICK":!e&&nt.maxPrecision<(wt+8)/100&&nt.livePrecision<wt/100?"Aim for Perfect to stay in the set":e&&t<7.5?"Watch all four lanes":e&&t>=8&&t<15?"Follow the beat":e&&t>=15&&t<18.5?"Match each lane":""
}
function po(t){
  V0();
  let e=f0(),n=e/nt.set.beat,s=nt;
  if(gt?gt.animate(e,d=>lt.strike(d,!0),s):s.update(e),!gt&&s.failed)return ho();
  if(Oa(s),n>s.set.duration+.9){
    Ga();
    return
  }
  lt.draw(t,s,e,hn,H.reduce,null,Yt,H.reduce?null:ct.audioFrame());
  if(s.score<shownScore||H.reduce){shownScore=s.score;}
  else if(shownScore<s.score){
    let diff=s.score-shownScore;
    shownScore=diff<8?s.score:shownScore+Math.ceil(diff*.28);
    if(t-scoreBumpT>110){
      scoreBumpT=t;
      let scEl=I("score");
      scEl.classList.remove("bump");
      void scEl.offsetWidth;
      scEl.classList.add("bump");
    }
  }
  F(I("score"),un(shownScore));
  let prog=R(n/s.set.duration);
  I("done").style.transform="scaleX("+prog+")";
  I("progress").style.setProperty("--prog",(prog*100).toFixed(2)+"%");
  let a=I("combo"),o=I("feedback"),i=s.feedback,r=n<Yt-.06,l=!r&&s.dropped!=null&&n<s.set.drop+3.46&&n>=s.set.drop-1e-6,c=i&&e-i.time<.51;
  I("judge").classList.toggle("count",r),l?(F(a,In[s.dropped]),F(o,"DROP")):r?(F(a,R(Math.ceil(Yt-n),1,4)),F(o,ge?"DEMO":gt?"REPLAY":"GET READY")):(F(a,s.combo+"\xD7"),F(o,c?(i.shielded?"SHIELD!":In[i.n]):s.active.some(Boolean)?"FILTER":as(s.set,n)));
  let f=r?n-Math.floor(n):i?e-i.time:1;
  F(I("directions"),ja(n)),za(H.reduce,f);
  for(let d=0;d<z;d++){
    let u=s.active[d],p=Me[d];
    p.classList.toggle("hold",!!u),F(p.querySelector("span"),u?te(u.note)-e<.15?"LIFT":"HOLD":"")
  }
}
var eo=0;
function mo(t){
  if(O==="game"&&H.graphics===-1&&!H.reduce){
    if(!Qe)Qe=t;
    // Do not wait 48 frames when the renderer is severely overloaded.
    if(++zn>=48||(zn>=8&&t-Qe>650)){
      const ms=(t-Qe)/(zn-1);
      // Separate thresholds prevent bouncing between tiers around 40 fps.
      if(ms>72){
        lt.auto=0;lt.fast=0;
        // A software GL implementation can be slower than the Canvas fallback.
        if(ms>110)lt.canvasOnly=true;
      }
      else if(ms>27&&lt.auto>0){lt.auto--;lt.fast=0}
      else if(ms<18&&lt.auto<2){if(++lt.fast>=5){lt.auto++;lt.canvasOnly=false;lt.fast=0}}
      else lt.fast=0;
      if(lt.level!==lt.auto){
        lt.level=lt.auto;Be=lt.level===0;
        I("stage").toggleAttribute("data-lite",Be);lt.quality(Be);
      }
      zn=0;Qe=0;
    }
  }else{Qe=zn=0}
  const cap=H.fpsCap>0?1e3/H.fpsCap:0;if(cap&&t-eo<cap-1){requestAnimationFrame(mo);return}O==="game"?(po(t),eo=t):O!=="calibration"&&t-eo>(H.lite||Be?48:29)&&(Na(t),eo=t),requestAnimationFrame(mo)
}
function D0(t,e,n){
  if(gt||O!=="game"||pn.has(t)||hn[e])return;
  Me[e].classList.add("pressed");
  lt.pressure[e]=Math.min(1,Math.max(.35,n?.pressure||.65));
  spawnPadEffect(e,"touch");
  if(H.haptics&&navigator.vibrate)navigator.vibrate(H.hitFlash===2?8:H.hitFlash===1?5:0);
  let s=f0(n);
  if(pn.set(t,e),hn[e]=!0,lt.strike(e),s<Yt*nt.set.beat-.14){
    q0(.1);
    return
  }
  nt.hit(e,s,t)
}
function O0(t,e,n=!1){
  let s=pn.get(t);
  s!=null&&(pn.delete(t),hn[s]=!1,lt.pressure[s]=.65,Me[s].classList.remove("pressed"),O==="game"&&nt.release(t,f0(e),n))
}
for(let t of[I("surface"),...Me]){
  t.addEventListener("pointerdown",e=>{
    if(e.button!==0)return;
    e.preventDefault();
    let n=t.dataset.pad===void 0?lt.laneAt(e.clientX,e.clientY):Number(t.dataset.pad);
    n!==null&&((t.hasPointerCapture(e.pointerId)||e.isTrusted)&&t.setPointerCapture(e.pointerId),D0(e.pointerId,n,e))
  });
  for(let e of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(e,n=>O0(n.pointerId,n,e!=="pointerup"))
}
for(let[t,e]of Me.entries())e.onclick=n=>{
  n.detail!==0||n.pointerType||(D0("access"+t,t,n),O0("access"+t))
};
document.addEventListener("contextmenu",t=>t.preventDefault());
var no={KeyD:0,KeyF:1,KeyJ:2,KeyK:3,Digit1:0,Digit2:1,Digit3:2,Digit4:3};
window.addEventListener("keydown",t=>{
  if(!(t.repeat||t.metaKey||t.ctrlKey||t.altKey)){
    if(O==="game"&&t.code in no){
      t.preventDefault(),D0(t.code,no[t.code],t);
      return
    }
    if(O==="home"&&["ArrowLeft","ArrowRight"].includes(t.code)){
      t.preventDefault(),o0(t.code==="ArrowRight"?1:-1);
      return
    }
    if(t.key==="Escape"){
      if(Ct){
        St();
        return
      }
      O==="game"?n0():O==="pauseView"?qt(Xt,!0):O==="settings"?kt(a0):O==="tutorial"?kt("home"):O==="calibration"?u0():["result","gameOver","home","lounge"].includes(O)&&Y0()
    }
    (t.code==="Space"||t.code==="Enter")&&!(t.target instanceof HTMLButtonElement)&&!(t.target instanceof HTMLInputElement)&&(t.preventDefault(),O==="calibration"?So(t):O==="home"?qt(Nt()):O==="menu"?I("menuPlay").click():O==="game"?n0():O==="pauseView"?qt(Xt,!0):(O==="result"||O==="gameOver")&&qt(Xt))
  }
});
window.addEventListener("keyup",t=>O0(t.code,t));
var go=()=>{
  O==="home"&&St(),n0(),O==="calibration"&&u0()
};
function G0(){
  be=!0,H.autoPause?go():Bt(),Bt()
}
function j0(){
  be=!1,ht?.offset>0&&Y.state!=="running"?l0():Bt()
}
document.addEventListener("visibilitychange",()=>document.hidden?G0():j0());
window.addEventListener("pagehide",G0);
window.addEventListener("blur",G0);
window.addEventListener("pageshow",j0);
window.addEventListener("focus",j0);
function _a(t){
  document.hidden||(be=!1,!t.target.closest?.('#menuSound, #menuPlay, #news[data-item="0"] #readNews, #playBoard, #go, #practice, #sample, #calibrate')&&!ht?.source&&!ht?.failed&&(!ht?.loading||Y?.state!=="running")&&l0())
}
for(let t of["pointerup","touchend","click","keydown"])document.addEventListener(t,_a,{capture:!0,passive:!0});
I("menuSound").onclick=()=>{
  H.music=!ht?.source,H.music&&(H.muted=!1,H.volume||=94),Dt(),H.music&&l0()
};
I("musicEnabled").onchange=t=>{
  H.music=t.target.checked,Dt(),H.music&&l0()
};
function bo(){
  O==="home"&&St(),a0=O,Dt(),kt("settings")
}
I("openSettings").onclick=I("pauseSettings").onclick=bo;
I("closeSettings").onclick=I("settingsDone").onclick=()=>kt(a0);
I("volume").oninput=t=>{
  H.volume=+t.target.value,H.muted=!H.volume,Dt()
};
I("volume").onchange=()=>q0(.25);
I("offset").oninput=t=>{
  H.offset=+t.target.value,Dt()
};
I("reduce").onchange=t=>{
  H.reduce=t.target.checked,Dt()
};
I("lite").onchange=t=>{
  H.graphics=+t.target.value,H.lite=H.graphics===0,lt.auto=2,lt.canvasOnly=false,Be=!1,Dt()
};
I("flashes").onchange=t=>{
  H.flashes=+t.target.value;Dt()
};
I("grainLevel")&&(I("grainLevel").onchange=t=>{
  H.grain=+t.target.value;Dt();lt.grain?.draw(performance.now(),H.grain,H.reduce,lt.level)
});
I("sfx").oninput=t=>{
  H.sfx=+t.target.value,Dt()
};
I("sfx").onchange=()=>q0(.25);
I("noteSpeed").onchange=t=>{
  H.noteSpeed=+t.target.value,Dt()
};
I("padSize").onchange=t=>{
  H.padSize=t.target.value,Dt()
};
I("hitFlash").onchange=t=>{
  H.hitFlash=+t.target.value,Dt()
};
I("autoPause").onchange=t=>{
  H.autoPause=t.target.checked,Dt()
};

I("haptics").onchange=t=>{
  H.haptics=t.target.checked,Dt()
};
// MEGA Settings tabs & live controls
(function(){
  const tabs=[...document.querySelectorAll("#settingsTabs [data-stab]")];
  const panels=[...document.querySelectorAll("#settingsBody [data-spanel]")];
  const openTab=(id)=>{
    for(const b of tabs)b.setAttribute("aria-selected",String(b.dataset.stab===id));
    for(const p of panels){
      const show=p.dataset.spanel===id;
      p.hidden=!show;
      if(show&&!H.reduce)p.animate?.([{opacity:.25,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:180,easing:"cubic-bezier(.2,.8,.2,1)"});
    }
    const body=I("settingsBody");if(body)body.scrollTop=0;
  };
  for(const b of tabs)b.onclick=()=>openTab(b.dataset.stab);
  const bindRange=(id,key,cb)=>{const el=I(id);if(!el)return;el.oninput=e=>{H[key]=+e.target.value;Dt();cb?.(H[key])}};
  const bindCheck=(id,key,cb)=>{const el=I(id);if(!el)return;el.onchange=e=>{H[key]=!!e.target.checked;Dt();cb?.(H[key])}};
  const bindSel=(id,key,num,cb)=>{const el=I(id);if(!el)return;el.onchange=e=>{H[key]=num?+e.target.value:e.target.value;Dt();cb?.(H[key])}};
  bindRange("fxNoteGlow","fxNoteGlow");
  bindRange("fxLaserAmount","fxLaserAmount");
  bindRange("fxLaserIntensity","fxLaserIntensity");
  bindRange("fxFlames","fxFlames");
  bindRange("fxCrowdLights","fxCrowdLights");
  bindRange("fxSmoke","fxSmoke");
  bindRange("fxCameraFlashes","fxCameraFlashes");
  bindRange("fxBloom","fxBloom");
  bindRange("fxScreenShake","fxScreenShake");
  bindRange("fxHitEffects","fxHitEffects");
  bindRange("pixelLook","pixelLook");
  bindRange("musicVolume","musicVolume");
  bindRange("padOpacity","padOpacity");
  bindRange("noteSpeed","noteSpeed");
  bindRange("resScale","resScale",()=>lt.resize());
  bindCheck("oldPixelLasers","oldPixelLasers");
  bindCheck("showHitWindow","showHitWindow");
  bindCheck("hudAccuracy","hudAccuracy");
  bindCheck("hudCombo","hudCombo");
  bindCheck("hudProgress","hudProgress");
  bindCheck("hudPopups","hudPopups");
  bindCheck("showKeyLabels","showKeyLabels");
  bindCheck("highContrastNotes","highContrastNotes");
  bindSel("difficultyAssist","difficultyAssist",true);
  bindSel("colorblind","colorblind",false);
  bindSel("fpsCap","fpsCap",true);
  if(I("noFlashesToggle"))I("noFlashesToggle").onchange=e=>{
    H.flashes=e.target.checked?0:70;
    if(e.target.checked)H.fxCameraFlashes=0;
    Dt();
  };
  if(I("settingsReset"))I("settingsReset").onclick=()=>{
    const defs={volume:94,muted:!1,music:!0,musicVolume:100,sfx:94,offset:0,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches,lite:!1,graphics:-1,flashes:70,grain:2,pixelLook:55,oldPixelLasers:!1,fxNoteGlow:100,fxLaserAmount:100,fxLaserIntensity:100,fxFlames:100,fxCrowdLights:100,fxSmoke:100,fxCameraFlashes:100,fxBloom:100,fxScreenShake:100,fxHitEffects:100,noteSpeed:1,padSize:"comfort",hitFlash:2,autoPause:!0,haptics:!0,showHitWindow:!1,difficultyAssist:0,hudAccuracy:!0,hudCombo:!0,hudProgress:!0,hudPopups:!0,showKeyLabels:!0,padOpacity:100,highContrastNotes:!1,colorblind:"none",resScale:100,fpsCap:0};
    Object.assign(H,defs);
    lt.resize();Dt();
    fe("Settings reset to defaults");
  };
})();
// Keep touch scrolling over settings sliders from changing their values.
(function(){
  const body=I("settingsBody");
  if(!body)return;
  let gesture=null;
  const range=t=>t instanceof HTMLInputElement&&t.type==="range"&&body.contains(t)?t:null;
  const emit=(el,type)=>el.dispatchEvent(new Event(type,{bubbles:true}));
  function setValue(g,x){
    const el=g.el,r=el.getBoundingClientRect();
    const thumb=Math.min(r.width,1.35*parseFloat(getComputedStyle(el).fontSize||"16"));
    const travel=Math.max(1,r.width-thumb);
    const fraction=Math.max(0,Math.min(1,(x+g.offset-r.left-thumb/2)/travel));
    el.value=String(g.min+fraction*(g.max-g.min));
    if(el.value!==g.last){
      g.last=el.value;
      emit(el,"input");
    }
  }
  window.addEventListener("pointerdown",e=>{
    if(e.pointerType!=="touch"){gesture=null;return;}
    gesture=null;
    const el=range(e.target);
    if(!el||el.disabled)return;
    const r=el.getBoundingClientRect();
    const min=Number(el.min||0),max=Number(el.max||100);
    const thumb=Math.min(r.width,1.35*parseFloat(getComputedStyle(el).fontSize||"16"));
    const center=r.left+thumb/2+(Number(el.value)-min)/(max-min||1)*Math.max(1,r.width-thumb);
    gesture={el,pointer:e.pointerId,x:e.clientX,y:e.clientY,min,max,
      offset:Math.abs(e.clientX-center)<=thumb/2+4?center-e.clientX:0,
      value:el.value,last:el.value,mode:"pending",ended:false};
  },true);
  const finish=g=>setTimeout(()=>{if(gesture===g)gesture=null;},500);
  window.addEventListener("touchstart",e=>{
    if(gesture&&e.touches.length>1&&!gesture.ended)gesture.mode="scroll";
  },{capture:true,passive:true});
  function move(e){
    const g=gesture;
    if(!g||g.ended)return;
    const t=e.touches[0];
    if(!t)return;
    if(e.touches.length>1){g.mode="scroll";return;}
    const dx=t.clientX-g.x,dy=t.clientY-g.y;
    if(g.mode==="pending"){
      if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
      g.mode=Math.abs(dx)>Math.abs(dy)*1.2?"adjust":"scroll";
    }
    if(g.mode==="adjust")setValue(g,t.clientX);
  }
  window.addEventListener("touchmove",move,{capture:true,passive:true});
  window.addEventListener("touchend",e=>{
    const g=gesture;
    if(!g||g.ended)return;
    const t=e.changedTouches[0];
    if(t&&g.mode==="pending"){
      const dx=t.clientX-g.x,dy=t.clientY-g.y;
      if(Math.max(Math.abs(dx),Math.abs(dy))>=8)
        g.mode=Math.abs(dx)>Math.abs(dy)*1.2?"adjust":"scroll";
    }
    if(t&&(g.mode==="adjust"||g.mode==="pending")){
      setValue(g,t.clientX);
      if(g.last!==g.value)emit(g.el,"change");
    }else if(g.mode==="scroll"){
      if(g.last!==g.value)emit(g.el,"change");
      else g.el.value=g.value;
    }
    g.ended=true;
    finish(g);
  },{capture:true,passive:true});
  window.addEventListener("touchcancel",()=>{
    if(gesture&&!gesture.ended){
      if(gesture.last===gesture.value)gesture.el.value=gesture.value;
      else emit(gesture.el,"change");
      gesture.mode="scroll";
      gesture.ended=true;
      finish(gesture);
    }
  },{capture:true,passive:true});
  for(const type of ["input","change"])window.addEventListener(type,e=>{
    const g=gesture;
    if(g&&e.isTrusted&&e.target===g.el){
      g.el.value=g.last;
      e.stopImmediatePropagation();
    }
  },true);
  window.addEventListener("keydown",()=>{gesture=null;},true);
})();
I("sound").onclick=async()=>{
  if(Ct&&St(),H.muted=!H.muted,!H.muted&&!H.volume&&(H.volume=94),Dt(),!H.muted)try{
    await c0(),q0(.32)
  }catch{}
};
var tutorialPending={practice:!1};
function startSet(practice=!1){
  tutorialPending={practice};
  if(!H.tutorialSeen){kt("tutorial");return}
  qt(Nt(),!1,practice)
}
I("go").onclick=()=>startSet(!1);
I("failPractice").onclick=I("trainAgain").onclick=()=>startSet(!0);
I("practice").onclick=()=>startSet(!0);
I("menuPlay").onclick=()=>uo(Nt());
I("tutorialStart").onclick=()=>{
  H.tutorialSeen=!0;s0();
  qt(Nt(),!1,tutorialPending.practice)
};
I("tutorialSkip").onclick=()=>{
  H.tutorialSeen=!0;s0();kt("home")
};
document.querySelectorAll("[data-difficulty]").forEach(t=>{
  t.onclick=()=>{
    if(!["Easy","Normal","Hard"].includes(t.dataset.difficulty))return;
    H.difficulty=t.dataset.difficulty;s0();Dt();
  }
});
I("pause").onclick=n0;
I("resume").onclick=()=>qt(Xt,!0);
I("retry").onclick=()=>qt(Xt,!1,nt.set.practice);
I("failHome").onclick=I("backHome").onclick=I("endHome").onclick=Y0;
I("failRetry").onclick=I("replay").onclick=()=>qt(Xt);
function _0(){
  if(et){
    clearInterval(et.job);
    for(let t of et.sources)try{
      t.stop()
    }catch{}
    et=null
  }
}
function u0(){
  zt++,_0(),kt("settings")
}
async function Wa(){
  if(bt)return;
  if(H.muted||H.volume===0){
    fe("Turn up the volume before calibrating.");
    return
  }
  bt=!0,I("stage").setAttribute("aria-busy","true"),Bt(),_0();
  let t=++zt;
  try{
    let n=function(){
      for(;et&&et.start+et.idx*Ce*2-Y.currentTime<.42;){
        let s=Y.createBufferSource(),a=Y.createGain();
        a.gain.value=.46,s.buffer=yt.clap,s.connect(a),a.connect(Wt.input),et.sources.add(s),s.onended=()=>et?.sources.delete(s),s.start(et.start+et.idx++*Ce*2)
      }
    };
    if(await c0(),t!==zt||document.hidden)return;
    kt("calibration"),et={start:Y.currentTime+.35,times:[],idx:0,last:-1,sources:new Set},n(),et.job=setInterval(n,90),I("calTap").hidden=!1,I("calSave").hidden=!0,F(I("calHelp"),"Listen first. Tap the circle in time with eight claps."),F(I("calTap"),"0 / 8"),I("calTap").style.setProperty("--count",0)
  }catch{
    fe("Couldn\u2019t start audio. Try again.")
  }finally{
    bt=!1,I("stage").removeAttribute("aria-busy"),Bt()
  }
}
function So(t,e){
  if(!et)return;
  let n=(e??Y.currentTime-R(performance.now()-t.timeStamp,0,70)*.001)-et.start,s=Math.round(n/(2*Ce));
  if(s<=et.last)return;
  et.last=s;
  let a=n-s*Ce*2;
  if(a<-.24||a>.455||(et.times.push(a*1e3),F(I("calTap"),et.times.length+" / 8"),I("calTap").style.setProperty("--count",et.times.length),et.times.length<8))return;
  let o=et.times.sort((r,l)=>r-l),i=(o[3]+o[4])/2;
  if(_0(),I("calTap").hidden=!0,o[6]-o[1]>165){
    F(I("calHelp"),"Your taps were uneven. Listen to the beat and try again.");
    return
  }
  _n=R(Math.round(i/5)*5,-150,400),F(I("calHelp"),"Suggested offset "+(_n>0?"+":"")+_n+" ms. You can fine-tune it in Settings."),I("calSave").hidden=!1
}
I("calTap").onpointerdown=t=>{
  et&&(et.press=Y.currentTime-R(performance.now()-t.timeStamp,0,70)*.001)
};
I("calTap").onclick=t=>So(t,t.detail?et?.press:void 0);
I("calibrate").onclick=I("calRetry").onclick=Wa;
I("cancelCal").onclick=u0;
I("calSave").onclick=()=>{
  H.offset=_n,Dt(),u0()
};
document.fullscreenEnabled&&document.documentElement.requestFullscreen&&(I("full").hidden=!1,I("full").onclick=async()=>{
  try{
    document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()
  }catch{
    fe("Full screen is unavailable.")
  }
},document.addEventListener("fullscreenchange",()=>{
  let t=!!document.fullscreenElement;
  I("full").querySelector("use").setAttribute("href",t?"#shrink":"#expand"),I("full").setAttribute("aria-label",t?"Exit full screen":"Enter full screen")
}));
var gn=Zs({show:kt,profile:Xe,discs:Q0,playable:oo,library:uo,refreshLibrary:r0,bought(t){
  ke(mt.findIndex(e=>e.id===t))
},busy:()=>bt,settings:bo,showcase(){
  bt||(ke(0),d0("showcase"))
},tracks:mt,selection:Nt,color(t,e,n){
  (lt.skin!==t.id||lt.deck!==e||lt.hand!==n)&&(lt.deck=e,lt.hand=n,lt.skin=t.id,lt.accent=t.id==="red"?null:t.color,lt.reset()),lt.booth=Xe.booth,lt.tapFx=Xe.tapFx||"default",lt.handFx=Xe.handFx||"none"
},start(t){
  bt||(t!==Nt()&&ke(mt.findIndex(e=>e.id===t)),qt(t))
}}),za=gs();
I("libraryBack").onclick=Y0;
I("buyTrack").onclick=()=>{
  if(bt)return;
  let t=Nt();
  Xe.buy(t)&&(H.playable=t,s0(),fe(Se().title+" added to your library.")),gn.sync(),r0()
};
ke(mt.indexOf(Se()));
Dt();
kt("menu");
if(H.music&&!H.muted&&H.volume)try{
  X0(),ht.load(),Bt()
}catch{
  mn()
}
requestAnimationFrame(mo);

// Start over: wipe every voltage.* save and reload to a fresh profile.
(()=>{
  const btn=I("startOver"),dlg=I("startOverDialog"),cancel=I("startOverCancel"),confirm=I("startOverConfirm");
  if(!btn||!dlg||!cancel||!confirm)return;
  let opener=null;
  const close=()=>{dlg.hidden=true;opener?.focus?.()};
  btn.addEventListener("click",()=>{opener=btn;dlg.hidden=false;cancel.focus()});
  cancel.addEventListener("click",close);
  dlg.addEventListener("click",e=>{if(e.target===dlg)close()});
  dlg.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();close()}});
  confirm.addEventListener("click",()=>{
    try{sessionStorage.setItem("voltage.resetPending","1")}catch{}
    try{
      const drop=[];
      for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("voltage."))drop.push(k)}
      drop.forEach(k=>localStorage.removeItem(k));
    }catch{}
    location.reload();
  });
})();
