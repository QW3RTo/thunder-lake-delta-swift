(()=>{
var ot=t=>document.getElementById(t),$o="cubic-bezier(.16,.86,.27,1)",Io={menu:["#player,#wallet","#menuPlay > *","#openLibrary > *","#openStore > *","#openRanks > *","#dailyButton,#news,#menuSound"],home:["#release","#crate .caption","#selection .trackIdentity,#actions > button svg"],artist:["#panelTitle",".passColumn",".passEditor"],board:["#panelTitle",".boardHead",".liveChart","#playBoard"],daily:["#panelTitle",".rewardVault",".rewardContent"],shop:["#panelTitle,#shopBalance","#categories","#shelf"],settings:[".mixHead",".faders",".switches","#settingsDone"],pauseView:[".pauseHero",".pauseActions"],calibration:[".calInfo","#calSave,#calRetry"],result:[".ticket",".receipt",".resultActions"],gameOver:["#failTrack","#failStats","#failTip","#failRetry","#failNav"]},yo=new Set(["panelBack","libraryBack","backHome","failHome","endHome","cancelCal","settingsDone","closeSettings","calSave"]),vo="#sample,#menuSound,#sound,#pause,#go,#calTap,#menuPlay,#resume,#retry,#practice,#replay,#listen,#trainAgain,#failPractice,#failRetry,#playBoard,#calibrate,#calRetry,#readNews",W0="#buyTrack,#tradeGems,#claim",h0="button:not([data-pad]),input[role=switch],input[type=checkbox]";
function xe(t,e){
  let n;
  t.onpointerdown=s=>{
    !s.isPrimary||s.button!==0||s.target.closest("button")||(n={id:s.pointerId,x:s.clientX,y:s.clientY},t.setPointerCapture(s.pointerId))
  },t.onlostpointercapture=t.onpointercancel=s=>{
    n?.id===s.pointerId&&(n=null)
  },t.onpointerup=s=>{
    if(n?.id!==s.pointerId)return;
    let a=s.clientX-n.x,o=s.clientY-n.y;
    n=null,Math.abs(a)>Math.max(34,Math.abs(o)*1.3)&&e(a>0?-1:1)
  }
}
var Sn=(t,e)=>{
  let n=t.getBoundingClientRect(),s=ot("stage").getBoundingClientRect();
  return[(e?.clientX??n.left+n.width*.5)-s.left,(e?.clientY??n.top+n.height*.5)-s.top]
};
function z0(t,e,n){
  let s=ot("signal"),a=ot("stage"),o=ot("feedbackLayer"),i=()=>t.reduce||!s.animate,r=()=>a.hasAttribute("data-lite"),l=new Set,c,f=1,d,u,p,S,b;
  function m(h,g,v,K=0,B=$o){
    if(!h||i())return;
    let $=h.animate(g,{duration:v,delay:K,easing:B,fill:"backwards"});
    return l.add($),$.onfinish=$.oncancel=()=>l.delete($),$
  }
  function y(){
    for(let h of l)h.cancel();
    l.clear(),o.replaceChildren(),clearTimeout(b),delete a.dataset.entering,cancelAnimationFrame(S),ot("finalScore").removeAttribute("data-tally")
  }
  function x(){
    u&&(delete u.dataset.down,u=null,clearTimeout(p))
  }
  function k(h,g=!1){
    if(i())return;
    o.childElementCount>7&&o.firstChild.remove();
    let v=document.createElement("div");
    v.className=g?"spark complete":"spark",v.style.left=h[0]+"px",v.style.top=h[1]+"px",o.append(v);
    let K=m(v,[{scale:".38",opacity:1},{scale:g?"1.45":"1",opacity:0}],g?580:360,0,"cubic-bezier(.14,.62,.34,1)");
    if(K.onfinish=K.oncancel=()=>{
      v.remove(),l.delete(K)
    },!g||r())return;
    let B=document.createElement("div");
    B.className="sparks",B.style.left=v.style.left,B.style.top=v.style.top,o.append(B);
    for(let C=0;C<18;C++){
      let E=document.createElement("i");
      B.append(E);
      let A=2*Math.PI*C/18,Z=Math.cos(A)*(3+Math.random()*6),M=Math.sin(A)*(2+Math.random()*4)-3;
      m(E,[{transform:"scale(0)",opacity:0},{transform:"translate("+Z*.45+"em,"+M*.56+"em) rotate("+C*30+"deg)",opacity:1,offset:.21},{transform:"translate("+Z+"em,"+(M+2)+"em) rotate("+C*54+"deg) scale(.35)",opacity:0}],460+Math.random()*230,0,"cubic-bezier(.16,.67,.4,.96)")
    }
    let $=m(B,[{opacity:1},{opacity:.99}],720);
    $.onfinish=$.oncancel=()=>{
      B.remove(),l.delete($)
    }
  }
  function T(h,g){
    x(),u=h,h.dataset.down="",p=setTimeout(x,1100),!h.closest("#products,#crate")&&h.id!=="calTap"&&k(Sn(h,g))
  }
  a.addEventListener("pointerdown",h=>{
    if(h.button!==0)return;
    let g=h.target.closest(h0);
    !g||g.disabled||T(g,h)
  },{passive:!0,capture:!0});
  for(let h of["pointerup","pointercancel","blur","keyup"])window.addEventListener(h,x,!0);
  a.addEventListener("keydown",h=>{
    !h.repeat&&(h.code==="Space"||h.code==="Enter")&&h.target.matches(h0)&&T(h.target)
  }),a.addEventListener("click",h=>{
    let g=h.target.closest(h0);
    if(!g||g.disabled||(f=yo.has(g.id)?-1:1,g.matches(vo)||e(g.matches(W0)),g.matches("#calTap")))return;
    let v=Sn(g,h.detail?h:void 0);
    if((g.closest("#products,#crate")||h.detail===0)&&k(v),d=v,setTimeout(()=>{
      d===v&&(d=null)
    },90),g.id==="shopAction"&&ot("display").dataset.state==="ready"||g.matches(W0)){
      let $=Sn(g),C=ot("credits").textContent,E=c;
      requestAnimationFrame(()=>{
        c===E&&ot("credits").textContent!==C&&k($,!0)
      })
    }
    let B=g.querySelector("svg");
    if(B&&m(B,[{scale:".8"},{scale:"1.22",offset:.4},{scale:"1"}],250),g.closest("#news")&&g.id!=="readNews"){
      let $=g.id==="nextNews"?1:-1;
      m(ot("readNews"),[{translate:$*15+"% 0",opacity:.25},{translate:"0 0",opacity:1}],330)
    }
  },!0);
  function w(){
    let h=ot("finalScore"),g=Number(h.textContent.replace(/\s/g,""));
    if(!g)return;
    let v;
    function K(B){
      v??=B+60;
      let $=Math.max(0,(B-v)/650);
      if($>=1||i()||c!=="result")return h.removeAttribute("data-tally");
      h.dataset.tally=String(Math.round(g*(1-(1-$)**3))).padStart(6,"0").replace(/^(...)/,"$1 "),S=requestAnimationFrame(K)
    }
    h.dataset.tally="000 000",S=requestAnimationFrame(K)
  }
  function P(h,g){
    let v=!c,B=f<0||h==="menu"||c==="calibration"?-1:1;
    c=h,f=1,y(),x();
    let $=d;
    if(d=null,i())return;
    if(!v&&h!=="gameOver"&&h!=="calibration"){
      $&&h!=="game"&&k($);
      let A=h==="game"?230:350,Z=[...s.children];
      for(let[M,V]of Z.entries())r()&&M!==1||m(V,[{transform:"translateX("+-B*90+"%) skew(-19deg)",opacity:.5},{opacity:M===1?.92:.68,offset:.33},{transform:"translateX("+B*95+"%) skew(-19deg)",opacity:0}],A,M*24,"cubic-bezier(.18,.68,.39,.99)")
    }
    if(h==="game")return;
    a.dataset.entering=h;
    let C=ot(h);
    if((Io[h==="lounge"?g:h]||[]).forEach((A,Z)=>{
      for(let M of C.querySelectorAll(A)){
        if(M.hidden)continue;
        let V=h==="menu",J=V?Z%2?"-10%":"9%":"0%",N=V?"0px":(Z?12:-9)+"px";
        m(M,[{translate:J+" "+N,opacity:.18},{translate:"0 0",opacity:1}],v?440:280,Z*(v?48:31))
      }
    }),h==="menu"&&(m(ot("cover"),[{scale:v?"1.09":"1.04",opacity:.67},{scale:"1",opacity:1}],v?830:450),m(ot("levelFill"),[{scale:"0 1"},{scale:"1 1"}],580,130)),h==="home")for(let[A,Z]of[...ot("crate").children].entries())m(Z.firstChild,[{transform:"perspective(500px) rotateY("+-23*B+"deg) scale(.87)",opacity:.24},{transform:"perspective(500px) rotateY(0deg) scale(1)",opacity:1}],300,Math.min(A*23,140));
    h==="lounge"&&g==="artist"&&m(C.querySelector(".xpTrack i"),[{scale:"0 1"},{scale:"1"}],530,100),h==="result"&&(w(),ot("earned").hidden||k(Sn(ot("earned")),!0)),h==="gameOver"&&m(ot("lostSignal"),[{scale:"1 .12",opacity:.32},{scale:"1.04 1.07",offset:.58},{scale:"1 1",opacity:1}],310),b=setTimeout(()=>{
      delete a.dataset.entering,n()
    },v?780:490)
  }
  function L(h,g){
    let v=ot("crate").children[h];
    m(v.firstChild,[{scale:".92"},{scale:"1.035",offset:.55},{scale:"1"}],310),m(ot("selection").querySelector(".trackIdentity"),[{opacity:.44,translate:Math.sign(g)*17+"px 0"},{opacity:1,translate:"0 0"}],240),m(ot("selection").querySelector(".facts"),[{opacity:.27},{opacity:1}],230),n()
  }
  return{enter:P,selected:L,stopMotion:y}
}
var p0=new WeakMap;
function ts(t,e,n){
  if(t?.state!=="running"||!e)return;
  if(!p0.has(t)){
    let o=t.createBuffer(1,Math.ceil(t.sampleRate*.024),t.sampleRate),i=o.getChannelData(0),r=0;
    for(let l=0;l<i.length;l++){
      let c=l/t.sampleRate;
      r=r*.69+(Math.random()-.5)*.8,i[l]=(.71*r+.23*Math.sin(2*Math.PI*880*c))*Math.exp(-c*225)*Math.min(1,c*4e3)
    }
    p0.set(t,o)
  }
  let s=t.createBufferSource(),a=t.createGain();
  s.buffer=p0.get(t),s.playbackRate.value=n?1.38:.85,a.gain.value=n?.53:.4,s.connect(a),a.connect(e.input),s.start()
}
function es(t){
  let e=ot("groove").getContext("2d"),n=t.getChannelData(0);
  e.clearRect(0,0,1024,64);
  for(let s=0;s<256;s++){
    let a=Math.floor(n.length*s/256),o=Math.floor(n.length*(s+1)/256),i=0,r=0;
    for(let c=a;c<o;c+=6){
      let f=n[c];
      r=Math.max(r,Math.abs(f)),i+=f*f
    }
    let l=Math.min(31,1+Math.sqrt(6*i/(o-a))*51+r*10);
    e.fillStyle="#ff5646",e.fillRect(s*4,32-l,2.4,l*2),e.fillStyle="#ffccae",e.fillRect(s*4,32-l,2.4,2.7)
  }
  ot("timeline").hidden=!1,ot("selection").dataset.preview=""
}

var Mt=[{id:"lowline",title:"LOWLINE",genre:"Deep Tech House",bpm:128,difficulty:"Easy",look:"drift",duration:80,intro:8,drop:64,breaks:[[24,32],[48,52],[60,64],[66,68],[78,80]],rows:[".SC..SC.","C.C.SC..","K.X.K.X.","K.KBK.X.","K.X.KBK.","KSK.K.XS","..C..S..",".....SCC","K.X.KBXS","KBK.K.XS","KBX.KBKS","KSKBK.X.",".S......","KBX.K.X.","K.XSKBK.","H-------","KBXS....","KBX.KBXS","KSKBKBX.","KBX....."]},{id:"redline",title:"REDLINE",genre:"Peak Time Techno",bpm:132,difficulty:"Hard",look:"bunker",duration:88,intro:4,drop:72,breaks:[[24,32],[48,52],[64,72]],rows:["C.CSCSC.","KBK.KBX.","K.XSK.X.","KBXSK.X.","KBKSKBY.","KBX.KBXS","S.......","CSCC.SC.","KBXSKBX.","KSKBKBX.","KBXSKBKS","KBXSK.XS","SCSCS...","KBKSK.X.","K.XSKBXS","KBXSKBX.","..C.CSC.","H-------","KBXSKBX.","KBY.KBXS","KBXSKBXS","KBXSKBXB"]},{id:"ivory",title:"IVORY",genre:"Piano House",bpm:125,difficulty:"Easy",look:"spectrum",duration:80,intro:8,drop:64,breaks:[[32,40],[56,64],[78,80]],rows:["S.S..S..","S.S...CC","K.X.K.X.","K.X.KSK.","KBK.K.X.","K.X.KSKS","KBX.KSK.","K.X.K.XS","S.S..S.S","S.S.C.C.","K.X.KSKS","KBK.Y.X.","K.X.KSKS","KBX.K.X.","S.S..S.S","H-------","K.X.KSKS","KBX.Y.K.","KBK.KSXS","K.XS...."]},{id:"sidewinder",title:"SIDEWINDER",genre:"Acid House",bpm:128,difficulty:"Medium",look:"tunnel",duration:64,intro:4,drop:48,breaks:[[20,24],[40,48],[63,64]],rows:[".B.B.S..","K.X.K.X.","KBKSK.X.","KSKBK.XS","K.XSKBXC","S.......","KBX.KBXS","KSKSKBX.","KBXSK.KS","KBX.KSXC",".S.C.SCC","H-------","KSKBKBXS","KBXSKSKB","KBXSKBXS","K.XSKB.."]},{id:"shutter",title:"SHUTTER",genre:"Bass House",bpm:132,difficulty:"Medium",look:"cross",duration:88,intro:8,drop:48,breaks:[[24,28],[40,48],[64,68]],rows:["C.C.C.C.","CSCSC...","KBX.K.X.","KSKBK.X.","K.XSKBK.","KBX.K.XS",".C.S.SC.","KBXSK.X.","KSX.KBKB","KBX.KBXS",".S.CS.C.","H-------","KBXBKSKS","KSKBKBXS","KBXBKSKS","KSXBKBX.","S.......","KBX.K.X.","KSKBKBX.","KBXSKBKS","KBXBK.X.","KBX.K.XS"]},{id:"bongo",title:"BONGO",genre:"Tribal Tech House",bpm:125,difficulty:"Medium",look:"cross",duration:64,intro:8,drop:48,breaks:[[24,28],[40,48]],rows:[".S.S...S","CSC.C...","K.X.K.X.","KBX.KSXS","KSXBK.X.","KBXSK.XB","CSCSC...","KSX.KBXS","KBXSK.XS","KSXBKBX.","SSS..SCC","H-------","KSXSKBX.","KBXBK.XS","KSXSKBXS","KBX.KSX."]},{id:"nightbus",title:"NIGHTBUS",genre:"UK Garage House",bpm:128,difficulty:"Hard",look:"drift",duration:96,intro:8,drop:80,breaks:[[24,32],[48,56],[72,80]],rows:[".S.S.SCS",".SCC....","KBX.K.X.","K.XBK.XB","KBXSKBX.","K.XBKBXS","..C...C.","..C.....","KSXSKBX.","KBXBK.XB","KSX.KBXS","KBXSKBXB","SSCS.SCS",".SCC....","KSXSKBXS","KBXBKBX.","KSX.KBXS","K.XBKBXB","S.SS....","H-------","KBXSKBXS","KSXBKBX.","YBXSKBXB","KBXBKBXS"]},{id:"blackice",title:"BLACKICE",genre:"Minimal Techno",bpm:135,difficulty:"Medium",look:"bunker",duration:72,intro:8,drop:60,breaks:[[24,28],[40,44],[56,60]],rows:["C..S....","....CSCC","K.K.K.K.","KBK.K.X.","KBK.KBK.","KBX.KBK.","CCSCC...","KSKSK.X.","KBKSK.XB","KBXSKBK.","C.......","KSKSKBKB","KBKSK.X.","KBXSKBKB","H-------","KBKSKBXS","KBXSKBKS","KSKSKBXS"]},{id:"afterhours",title:"AFTERHOURS",genre:"Deep House",bpm:128,difficulty:"Easy",look:"spectrum",duration:80,intro:8,drop:68,breaks:[[24,32],[48,52],[64,68]],rows:["S.S.S..S","...S.SC.","K.X.K.X.","KBK.KSK.","KSK.K.X.","K.X.KSK.","...SS...",".C.C....","KSX.K.KB","KBK.KSX.","KSKBKBK.","KBX.K.X.","...S.S..","K.X.KSK.","KSK.K.XB","KBX.KSK.","H-------","KBX.KSK.","KSKBKBX.","KBX.K.X."]},{id:"overdrive",title:"OVERDRIVE",genre:"Rave Tech House",bpm:128,difficulty:"Hard",look:"tunnel",duration:96,intro:4,drop:48,breaks:[[18,24],[40,48],[64,68],[80,84],[94,96]],rows:["CSCSC...","K.XSK.XS","KBKSKBXS","KBXSKBKS","KBXSCSCC","...S..SS","KBXSKBXS","KBY.KBXS","KSKBKBXS","KBXSKBKC","S.SSS.SS","H-------","KBXSKBXS","KSXBKBXS","KBXSKBXS","KBYBKBXC","...S....","KBXSK.XS","KBKSKBXS","KBXSKBKS","SCSC....","KBXSKBXS","KSXBKBXS","KBXSCS.."]}];
function ns(t){
  let e=Mt.findIndex(n=>n.id===t.id)+1;
  return String(e).padStart(2,"0")+"-"+t.title+".mp3"
}
var m0={C:"C",S:"S",X:"C",Y:"S",H:"H"};
function thinChart(notes,keep,beginner){
  const original=notes.length,groups=new Map();
  for(const note of notes){
    if(!groups.has(note.b))groups.set(note.b,[]);
    groups.get(note.b).push(note)
  }
  const candidates=[];
  for(const [b,group] of groups){
    const important=group.some(n=>n.drop);
    for(const [index,note] of group.entries()){
      const lead=beginner&&group.length>1&&Math.floor(b/2)%2===1?1:0;
      const priority=important?10000:(index===lead?8:0)+(Number.isInteger(b)?5:0)+(b%4===0?2:0)+Math.sin(b*13.53+note.side*5.31);
      if(!important&&beginner&&index!==lead)continue;
      candidates.push({note,priority})
    }
  }
  candidates.sort((a,b)=>b.priority-a.priority);
  return candidates.slice(0,Math.max(1,Math.round(original*keep))).map(x=>x.note).sort((a,b)=>a.b-b.b||a.side-b.side)
}
function stamp(notes){
  notes.forEach((note,id)=>{note.id=id;note.chord=notes.some(other=>other!==note&&other.b===note.b)});
  return notes
}
function ss(t,player="Normal",guide=!1){
  let{id:e,rows:n,bpm:s,drop:a,duration:o}=t,i=60/s,all=[];
  n.forEach((l,c)=>{
    for(let f=0;f<l.length;f++){
      let d=l[f],u=c*4+f/2,p=d==="X"||d==="Y",S=(b,m,y=0)=>{
        all.push({id:all.length,side:b,b:u,beat:i,sound:m,len:y,chord:p,drop:u===a||d==="H"})
      };
      (d==="K"||p)&&S(0,"kick"),d==="B"&&S(1,"B"),m0[d]&&S(m0[d]==="C"?2:3,m0[d],d==="H"?4:0)
    }
  });
  const songEasy=t.difficulty==="Easy",songMedium=t.difficulty==="Medium";
  let timing=1,travel=1,notes;
  if(player==="Hard")notes=all.slice();
  else if(player==="Easy")notes=thinChart(all,.5,!0),timing=1.3,travel=1.28;
  else if(songEasy)notes=thinChart(all,.65,!0),timing=1.25,travel=1.23;
  else if(songMedium)notes=thinChart(all,.86,!1),timing=1.12,travel=1.08;
  else notes=all.slice();
  let phases=null;
  if(guide){
    const first=all.filter(note=>note.side===0&&!note.len).slice(0,8);
    const endOne=first.length?first[first.length-1].b:16,two=new Map();
    for(const note of all){
      if(note.b<=endOne||note.b>endOne+16||note.side>1)continue;
      const prev=two.get(note.b);
      if(!prev||note.side<prev.side)two.set(note.b,note)
    }
    notes=[...first,...[...two.values()].sort((x,y)=>x.b-y.b||x.side-y.side),...notes.filter(note=>note.b>endOne+16)];
    phases={oneUntil:endOne,twoUntil:endOne+16}
  }
  stamp(notes);
  return {mode:e,record:t,beat:i,bpm:s,practice:!1,drop:a,notes,parts:n,duration:o,timing,travel,pointUnit:Math.round(1000*all.length/Math.max(1,notes.length)),guide:phases,player}
}
function g0(t=Mt[0].id,e=!1,player="Normal",guide=!1){
  let n=Mt.find(s=>s.id===t);
  if(!n)throw Error("Unknown SUBSHIFT track");
  return{...ss(n,player,guide),practice:e,player}
}
var z=4,Ce=60/124,R=(t,e=0,n=1)=>Math.min(n,Math.max(t,e));
function as(t,e){
  return e<t.record.intro?"INTRO":e>=t.drop-4&&e<t.drop?"BUILD":t.record.breaks.some(([n,s])=>e>=n&&e<s)?"BREAK":e>=t.drop&&e<t.drop+8?"DROP":"GROOVE"
}
var te=t=>(t.b+t.len)*(t.beat??Ce),os=t=>Math.abs(t)<=.050001?3:Math.abs(t)<=.090001?2:Math.abs(t)<=.140001?1:0,In=["MISS","GOOD","GREAT","PERFECT"],$n=[0,400,750,1e3],wt=60,Le=.14,qe=class{
  constructor(e,n=()=>{}){
    this.set=e,this.gradeScale=(e.timing||1)*({Easy:1.286,Normal:1,Hard:.714}[e.player]??1),this.window=Le*this.gradeScale,this.unit=e.pointUnit||1000,this.callback=n,this.events=[],this.restart(0)
  }
  restart(e){
    let n=this.events.filter(s=>s.b<e-1e-5);
    this.events=[],this.active=Array(z).fill(null),this.lastPress=Array(z).fill(-99),this.grade=new Map,this.combo=this.best=this.score=this.extras=this.energy=0,this.counts=[0,0,0,0],this.cursor=0,this.dropped=null,this.feedback=null;
    for(let s of n)this.commit(s,!1)
  }
  commit(e,n=!0){
    let{note:s,n:a,time:o}=e;
    if(this.events.push(e),s?(this.grade.set(s.id,a),this.counts[a]++):this.extras++,a?(this.combo++,this.score+=Math.round($n[a]*this.unit/1000),this.best=Math.max(this.combo,this.best),this.energy=R(this.energy+.025+(a===3?.008:0))):(this.combo=0,this.energy=R(this.energy-(s?.chord?.06:.11)/(this.set.timing||1))),s?.drop){
      let i=this.set.notes.filter(r=>r.drop);
      i.every(r=>this.grade.has(r.id))&&(this.dropped=Math.min(...i.map(r=>this.grade.get(r.id))),e.dropGrade=this.dropped)
    }
    n&&((!this.feedback||Math.abs(this.feedback.time-o)>.09||a<=this.feedback.n||e.dropGrade!=null)&&(this.feedback=e),this.callback("grade",e))
  }
  get clean(){
    return this.counts[0]===0&&this.extras===0
  }
  get oneTake(){
    return this.extras===0&&this.counts[3]===this.set.notes.length
  }
  get targetScore(){
    return this.unit*(this.set.notes.length+this.extras)
  }
  get precision(){
    return this.targetScore?this.score/this.targetScore:0
  }
  get livePrecision(){
    let e=this.grade.size+this.extras;
    return e?this.score/(this.unit*e):0
  }
  get possibleScore(){
    return this.score+this.unit*(this.set.notes.length-this.grade.size)
  }
  get maxPrecision(){
    return this.targetScore?this.possibleScore/this.targetScore:0
  }
  get failed(){
    return!this.set.practice&&this.possibleScore*100<wt*this.targetScore
  }
  hit(e,n,s){
    if(!Number.isInteger(e)||e<0||e>=z||(this.update(n),this.active[e]||n<-this.window||n>te(this.set.notes.at(-1))+this.window))return;
    let a=-1,nearest=Infinity;
    for(let l=this.cursor;l<this.set.notes.length;l++){
      let c=this.set.notes[l];
      if(c.b*this.set.beat-n>this.window+1e-6)break;
      let f=Math.abs(c.b*this.set.beat-n);
      if(c.side===e&&!this.grade.has(c.id)&&f<=this.window+1e-6&&f<nearest){
        a=l;nearest=f
      }
    }
    if(a<0){
      if(n-this.lastPress[e]<.045)return;
      this.lastPress[e]=n,this.commit({note:null,b:Math.max(0,n/this.set.beat),side:e,n:0,time:n,extra:!0});
      return
    }
    let o=this.set.notes[a],i=n-o.b*this.set.beat,r={note:o,time:n,press:n,ptr:s,n:os(i/this.gradeScale),side:e,b:o.b,delta:i};
    this.lastPress[e]=n,o.len&&(this.active[e]=r),this.callback("strike",r),o.len||this.commit(r)
  }
  release(e,n,s=!1){
    let a=this.active.findIndex(l=>l&&l.ptr===e);
    if(a<0)return;
    let o=this.active[a];
    this.active[a]=null;
    let i=n-te(o.note),r=s?0:Math.min(o.n,os(i/this.gradeScale));
    this.commit({...o,time:n,n:r,delta:Math.abs(i)>Math.abs(o.delta)?i:o.delta,tail:!0})
  }
  update(e){
    for(let s of this.active)s&&e>te(s.note)+this.window+1e-6&&this.release(s.ptr,e,!0);
    let{notes:n}=this.set;
    for(;this.cursor<n.length&&e>n[this.cursor].b*this.set.beat+this.window+1e-6;){
      let s=n[this.cursor++];
      this.grade.has(s.id)||this.active[s.side]?.note.id===s.id||this.commit({note:s,b:s.b,n:0,side:s.side,time:e,miss:!0})
    }
  }
};

var yn=class{
  constructor(e,n){
    this.node=e.createAnalyser(),this.node.fftSize=2048,this.samples=new Float32Array(this.node.fftSize),this.spectrum=new Uint8Array(1024),this.node.smoothingTimeConstant=.32,this.fs=e.sampleRate,this.state=new b0,n.connect(this.node)
  }
  read(e,n){
    this.node.getFloatTimeDomainData(this.samples);
    let s=ko(this.samples,this.fs);
    const state=this.state.follow(s,e,n), bins=this.spectrum;
    this.node.getByteFrequencyData(bins);
    const hz=this.fs/2048;
    let sub=0,snap=0;
    for(let i=1;i*hz<72;i++)sub=Math.max(sub,bins[i]);
    for(let i=Math.ceil(1250/hz);i*hz<3650&&i<bins.length;i++)snap+=bins[i];
    snap*=hz/(2400*255);
    state.sub=R((sub-124)/128);
    state.snap=R((snap-(this.clapFloor??snap))*4);
    this.clapFloor=snap;
    return state
  }
};
function ko(t,e){
  let n=1-Math.exp(-2*Math.PI*105/e),s=1-Math.exp(-2*Math.PI*5e3/e),a=0,o=0,i=0,r=0,l=0;
  for(let f=0;f<t.length;f++){
    let d=t[f];
    a+=n*(d-a),o+=s*(d-o),i+=a*a,r+=(o-a)**2,l+=(d-o)**2
  }
  let c=f=>Math.sqrt(f/Math.max(1,t.length));
  return[R(c(i)*2.45),R(c(r)*3.8),R(c(l)*20)]
}
var Et=Object.freeze({low:0,mid:0,high:0,pulse:0,punch:0,level:0,pan:0,age:1}),b0=class{
  constructor(){
    this.last=-1/0,this.onset=-1/0,this.levels=Et
  }
  follow([e,n,s],a,o){
    let i=a-this.last;
    (i<0||i>.32)&&(this.levels=Et,this.onset=-1/0);
    let r=this.levels,l=T=>Math.exp(-Math.max(0,i)/T),c=Math.max(e,r.low*l(.11)),f=Math.max(n,r.mid*l(.082)),d=Math.max(s,r.high*l(.069)),u=Math.max(0,e-r.low),p=R((u-.043)*3.2)*R((e-.095)*2.1),S=a-this.onset>.115&&p>.12;
    S&&(this.onset=a);
    let b=Math.max(S?p:0,r.punch*l(.098)),m=o-Math.floor(o),y=R(.58*c+.45*f+.32*d),x=Math.max(b,Math.exp(-5.3*m)*(.83*c+.17*y)),k=.7*Math.sin(o*Math.PI/4)+.3*Math.sin(o*Math.PI/2+.24);
    return this.last=a,this.levels={low:c,mid:f,high:d,pulse:x,punch:b,level:y,pan:k,age:Math.min(1,a-this.onset)},this.levels
  }
};
function vn(t,e,n=0){
  let{age:s,low:a,punch:o,pulse:i}=t,r=Math.max(o,n*.86,.5*i*a),l=r+.16*a*a,c=l*(.54*Math.sin(e*47)+.46*Math.cos(e*72)),f=o*Math.cos(s*58)+(l-o)*Math.sin(e*49)+.28*i,d=l*Math.sin(e*37+.5),u=1+.035*i+.015*a*a+.022*r;
  return{x:c,y:f,twist:d,zoom:u}
}
function Ye(t,e=1){
  let n=(.86*t.x*e).toFixed(3),s=(1.13*t.y*e).toFixed(3),a=(.52*t.twist*e).toFixed(3),o=(1+(t.zoom-1)*e).toFixed(4);
  return"translate3d("+n+"cqmin,"+s+"cqmin,0) rotate("+a+"deg) scale("+o+")"
}
function rs(t){
  let e=atob(t),n=new Uint8Array(e.length);
  for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);
  return n.buffer
}
async function ls(t){
  let e=await S0(t,"kit","assets/audio/kit.wav"),n=e.sampleRate;
  function s(a,o){
    let i=t.createBuffer(e.numberOfChannels,Math.round(o*n),n),r=Math.round(a*n);
    for(let l=0;l<e.numberOfChannels;l++)i.copyToChannel(e.getChannelData(l).subarray(r,r+i.length),l);
    return i
  }
  return{clap:s(0,.187),snap:s(.187,.066)}
}
function kn(t,e,n=1){
  let s=t.createGain();
  return s.gain.value=n,s.connect(e),s
}
function cs(t){
  let e=t.createWaveShaper(),n=new Float32Array(4097);
  for(let o=0;o<n.length;o++){
    let i=(o/2048-1)*2,r=Math.abs(i);
    n[o]=Math.sign(i)*(r<.71?r:.71+.255*Math.tanh((r-.71)/.255))
  }
  e.curve=n;
  let s=kn(t,t.destination,.85);
  return e.connect(s),{input:kn(t,e,.5),level:s}
}
function Mo(t,e,n){
  let{sampleRate:s,numberOfChannels:a,length:o}=n,i=t.createBuffer(a,o,s),r=[];
  for(let f=0;f<a;f++)i.copyToChannel(n.getChannelData(f),f);
  let l=f=>Math.min(o,Math.round(f*e.beat*s)),c=1-Math.exp(-2*Math.PI*210/s);
  for(let f=0;f<e.notes.length;){
    let d=e.notes[f++],u=e.notes[f]?.b===d.b;
    u&&f++;
    let p=l(d.b),S=d.len||(d.sound==="C"?.35:.55),m=l(Math.min(d.b+S,e.notes[f]?.b??e.duration))-p,y=t.createBuffer(a,m,s),x=u?t.createBuffer(a,m,s):null;
    r.push(y),x&&r.push(x);
    for(let k=0;k<a;k++){
      let T=i.getChannelData(k),w=y.getChannelData(k),P=x?.getChannelData(k),L=0;
      for(let h=0;h<m;h++){
        let g=T[p+h];
        L+=(g-L)*c;
        let K=Math.min(1,h/(s*.0015),(m-h-1)/(s*.028))*(d.len?.86:.94),B=u||d.len?g:d.side<2?L+(g-L)*.63:g-L*.59;
        w[h]=(u?L:B)*K,P&&(P[h]=(g-L)*K),T[p+h]-=B*K
      }
    }
  }
  return{id:e.mode,master:n,backing:i,slices:r}
}
async function S0(t,e,n){
  let s=document.getElementById("mp3-"+e),a;
  if(s)a=rs(s.textContent);else{
    let o=new AbortController,i=setTimeout(()=>o.abort(),2e4);
    try{
      let r=await fetch(e==="kit"?n:"assets/audio/"+e+".mp3",{signal:o.signal});
      if(!r.ok)throw Error("Could not load "+n);
      a=await r.arrayBuffer()
    }finally{
      clearTimeout(i)
    }
  }
  return t.decodeAudioData(a)
}
async function fs(t,e){
  let n=await S0(t,e.mode,"subshift/"+ns(e.record));
  if(Math.abs(n.duration-e.duration*e.beat)>.12)throw Error("Wrong recording duration");
  return Mo(t,e,n)
}
var Ne=class{
  constructor(e,n,s,a,o=0,i=!1){
    this.ctx=e,this.bus=kn(e,s),this.set=a,this.start=o,this.kit=n,this.original=i,this.active=new Set,this.holds=new Map
  }
  audioFrame(){
    let e=this.now;
    return e<this.start*this.set.beat?Et:(this.meter??=new yn(this.ctx,this.bus),this.meter.read(e,e/this.set.beat))
  }
  get now(){
    return this.ctx.currentTime-this.t0
  }
  play(e,n,s=1,a=0){
    let o=this.ctx.createBufferSource();
    o.buffer=e;
    let i=kn(this.ctx,this.bus,s);
    return o.connect(i),this.active.add(o),o.onended=()=>{
      this.active.delete(o),i.disconnect()
    },o.start(n,a),i.gain
  }
  begin(e){
    this.t0=e;
    let n=this.set.beat,s=this.start*n,a=e+s,o=this.kit.song;
    for(let r=4;r>0;r--){
      let l=a-r*n;
      l>=this.ctx.currentTime&&this.play(this.kit.snap,l,r===4?.72:.52)
    }
    let i=this.ctx.sampleRate;
    this.zeroFrame=Math.round(a*i)-Math.round(s*i),this.play(this.original?o.master:o.backing,Math.round(a*i)/i,1,Math.round(s*i)/i)
  }
  strike({note:e},n=this.ctx.currentTime){
    if(this.original)return;
    let s=this.ctx.sampleRate,a=e.b*this.set.beat;
    Math.abs(n-this.t0-a)<.5/s&&(n=(this.zeroFrame+Math.round(a*s))/s);
    let o=this.play(this.kit.song.slices[e.id],n);
    e.len&&this.holds.set(e.id,o)
  }
  grade({note:e,tail:n},s=this.ctx.currentTime){
    if(!n||!e)return;
    let a=this.holds.get(e.id);
    a&&a.setTargetAtTime(0,s,.008),this.holds.delete(e.id)
  }
  stop(){
    let e=this.ctx.currentTime;
    this.bus.gain.cancelScheduledValues(e),this.bus.gain.setTargetAtTime(0,e,.006);
    for(let n of this.active)n.stop(e+.035);
    this.holds.clear(),setTimeout(()=>this.bus.disconnect(),75)
  }
};
function ds(t){
  if(Math.abs(t-45)>.08)throw Error("Unexpected menu track duration");
  let n=t>45+.02?1105/48e3:0;
  return{lead:n,length:Math.min(45,t-n)}
}
var $0=64;
function Bn(t,e=0,n=t.duration){
  let s=t.sampleRate,a=t.getChannelData(0),o=t.getChannelData(t.numberOfChannels-1),i=1-Math.exp(-2*Math.PI*105/s),r=1-Math.exp(-2*Math.PI*5e3/s),l=new Float32Array(Math.ceil(n*$0)*3),c=0,f=0,d=Math.round(e*s);
  for(let u=0;u<l.length;u+=3){
    let p=Math.min(t.length,Math.round((e+(u/3+1)/$0)*s)),S=Math.max(1,p-d),b=0,m=0,y=0;
    for(;d<p;d++){
      let x=.5*(a[d]+o[d]);
      c+=(x-c)*i,f+=(x-f)*r,b+=c*c,m+=(f-c)**2,y+=(x-f)**2
    }
    l[u]=Math.min(1,Math.sqrt(b/S)*1.95),l[u+1]=Math.min(1,Math.sqrt(m/S)*3),l[u+2]=Math.min(1,Math.sqrt(y/S)*18),u>0&&(l[u]=Math.max(l[u],l[u-3]*.86),l[u+1]=Math.max(l[u+1],l[u-2]*.82),l[u+2]=Math.max(l[u+2],l[u-1]*.77))
  }
  return l
}

function Mn(t,e,n=128,s=null){
  let a=e*n/60,o=Math.min(t.length-3,3*Math.floor(Math.max(0,e)*$0)),i=t[o],r=t[o+1],l=t[o+2],c=a-Math.floor(a),f=Math.min(1,i*.75+r*.45+l*.23),d=Math.exp(-c*5.2)*f,u=s==null?a%24-8:a-s,p=u<0&&u>=-4?(1+u/4)**2:0,S=u>=0&&u<2?(1-u/2)**2:0;
  return{beat:a,energy:f,pulse:d,bass:i,mid:r,high:l,build:p,drop:S}
}
var xn=class{
  constructor(e,n,s){
    this.ctx=e,this.output=n,this.notify=s,this.offset=0,this.wanted=!1
  }
  load(){
    this.loading||this.track||(this.failed=!1,this.loading=S0(this.ctx,"menu","SUBSHIFT.mp3").then(e=>{
      let{lead:n,length:s}=ds(e.duration);
      this.track={buffer:e,lead:n,length:s,levels:Bn(e,n,s)},this.wanted&&this.start()
    }).catch(e=>{
      this.failed=!0,console.warn("Menu soundtrack unavailable",e)
    }).finally(()=>{
      this.loading=null,this.notify()
    }))
  }
  sync(e){
    this.wanted=e,e?this.track?this.source||this.start():this.load():this.pause()
  }
  start(){
    let{ctx:e,track:n}=this;
    if(e.state!=="running"||this.source)return;
    let s=e.createBufferSource(),a=e.createGain(),o=e.currentTime;
    a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(.48,o+.17),a.connect(this.output),s.connect(a),s.buffer=n.buffer,s.loop=!0,s.loopStart=n.lead,s.loopEnd=n.lead+n.length,s.onended=()=>{
      s.disconnect(),a.disconnect()
    },s.start(o,n.lead+this.offset),this.origin=o-this.offset,this.source=s,this.volume=a
  }
  pause(){
    if(!this.source)return;
    let e=this.ctx.currentTime,n=this.volume.gain,s=n.value;
    n.cancelScheduledValues(e),n.setValueAtTime(s,e),n.linearRampToValueAtTime(0,e+.03),this.source.stop(e+.03),this.offset=(e-this.origin)%this.track.length,this.source=null
  }
  position(){
    let e=this.ctx.currentTime-this.origin-Math.min(.25,this.ctx.outputLatency||0);
    return Math.max(0,e)%this.track.length
  }
};
var{PI:$e,sin:$t,cos:Ee,min:Ke,floor:Ln}=Math,de=$e*2,ft;
function xo(){
  let t=121,e=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,n=Float32Array.from({length:65536},e),s=f=>f*f*(3-2*f),a=(f,d)=>n[(f&255)+256*(d&255)];
  function o(f,d){
    let u=Ln(f),p=Ln(d),S=s(f-u),b=s(d-p);
    return(a(u,p)*(1-S)+a(u+1,p)*S)*(1-b)+(a(u,p+1)*(1-S)+a(u+1,p+1)*S)*b
  }
  function i(f,d){
    let u=document.createElement("canvas");
    u.width=u.height=f;
    let p=u.getContext("2d"),S=p.createImageData(f,f);
    for(let b=0;b<f;b++)for(let m=0;m<f;m++){
      let y=(m+.5)*2/f-1,x=(b+.5)*2/f-1;
      d(S.data,4*(m+b*f),y,x,R(1-y*y-x*x))
    }
    return p.putImageData(S,0,0),u
  }
  let r=i(192,(f,d,u,p,S)=>{
    if(!S)return;
    let b=u*3+12,m=p*3+23,y=0;
    b+=o(b,m);
    for(let x=0;x<6;x++)y+=(o(b,m)-.47)*.63**x,b=b*2.08+5,m=m*2.08+11;
    y=R(.42+y*.9),f[d]=255,f[d+1]=64+115*y,f[d+2]=56+97*y,f[d+3]=255*y**1.65*S**1.68
  });
  function l(f){
    return i(160,(d,u,p,S)=>{
      let b=(p+1)*.5,m=Math.abs(S)/(.026+.974*b);
      if(m>=1)return;
      let y=.76+.24*o(b*9,S*8),x=.32+.63*Math.exp(-m*m*5)+.12*Ee(m*29)**8;
      d[u]=255,d[u+1]=f?247-84*b:58-43*b,d[u+2]=f?238-121*b:32-27*b,d[u+3]=240*(1-b)**1.37*(1-m*m)**3*y*x
    })
  }
  function c(f,d,u=255){
    return i(120,(p,S,b,m,y)=>{
      p[S]=u,p[S+1]=f,p[S+2]=d,p[S+3]=255*y**3
    })
  }
  return{mist:r,hot:l(!0),ruby:l(!1),ice:c(212,255,124),red:c(9,4),warm:c(197,152),dust:Array.from({length:92},()=>[e(),e(),e()])}
}
function U(t,e,n,s,a,o,i){
  i<.004||(t.globalAlpha=R(i),t.drawImage(e,n-a,s-o,a*2,o*2))
}
function Te(t,e,n,s,a,o,i,r){
  t.globalAlpha=R(r),t.lineWidth=o,t.strokeStyle=i,t.beginPath(),t.moveTo(e,n),t.lineTo(s,a),t.stroke()
}
function Lo(t,e,n,s,a,o,i,r){
  let l=t.createLinearGradient(0,0,0,n*.48),c=R(.65-r.heat*.43-r.kick*.12-r.jump*.19+r.dim*.55);
  l.addColorStop(0,"rgba(3,0,2,"+c*.5+")"),l.addColorStop(.68,"rgba(4,0,2,"+c+")"),l.addColorStop(1,"#03000100"),t.fillStyle=l,t.fillRect(0,0,e,n*.48),t.save(),t.translate(s,a),t.scale(o,i);
  let f=t.createRadialGradient(0,0,.7,0,0,1.96);
  f.addColorStop(0,"#0e0103b0"),f.addColorStop(.14,"#0d0103fa"),f.addColorStop(.31,"#0d0103ef"),f.addColorStop(1,"#10010200"),t.fillStyle=f,t.fillRect(-2,-2,4,4),t.restore()
}
function Ht(t,e,n,s){
  t.strokeStyle=n,t.lineWidth=e,t.globalAlpha=s,t.stroke()
}
function Co(t,e,n,s,a,o,i){
  let r=o.audio||Et,{b:l,heat:c,keys:f,clap:d,impact:u,dim:p}=o,{red:S,warm:b,ice:m}=ft,x=(e-s)/2/(a?162:288),k=a?86:39,T=e/(2*x),w=1-.94*p,P=R(.27+c*.24+d*.42+f*.28+r.high*.45+u*.61)*w;
  for(let L of[-1,1]){
    t.save(),t.translate(L<0?0:e,0),t.scale(-L*x,n/(a?960:540));
    let h=.5+.5*$t(l*.71+L*.46+1.6*r.pan),g=P*(.9+.1*L*r.pan),v=a?137+h*130:51+h*88,K=a?137-82*h:209-62*h;
    t.beginPath(),a?(t.moveTo(136,114),t.quadraticCurveTo(87,197,77,311)):(t.moveTo(233,15),t.quadraticCurveTo(153,115,133,226));
    let B=t.createLinearGradient(0,v-90,0,v+90);
    B.addColorStop(0,"#ff0e0100"),B.addColorStop(.4,"#ff3916a8"),B.addColorStop(.5,"#ffcab1"),B.addColorStop(.6,"#ff230da8"),B.addColorStop(1,"#ff0e0100"),Ht(t,a?14:23,B,g*.19),Ht(t,2.4,B,g),U(t,S,K-10,v,a?48:78,110,g*.42),U(t,b,K-14,v,a?13:21,95,g*.25);
    let $=a?35:67,C=a?116:33,E=R(g*(.5+h)+u);
    U(t,S,$,C,91,96,.55*E),t.save(),t.translate($,C),t.rotate(-.8),U(t,b,0,0,a?39:73,6,E*.94),U(t,m,0,a?29:39,a?37:56,7,E*.54),t.restore();
    let A=a?128:218,Z=a?215:120;
    U(t,S,A,Z,58,50,g*.66),U(t,b,A,Z,15,17,g*.46);
    let M=a?61:216;
    t.beginPath(),t.moveTo(M,a?151:86),t.quadraticCurveTo(M+(T-M)*.37,k-4,T,k),Ht(t,1.5,"#ff270e",P*.73);
    let V=(l*.173+L*.07+10)%1,J=M+(T-M)*V*(.74+.26*V),N=k+(a?65:47)*(1-V)**2-8*V*(1-V),X=$t(V*$e)*g;
    if(U(t,S,J,N,104,39,X*.94),U(t,b,J,N,33,3,X),!i){
      U(t,m,J,N,3,16,X*.72);
      let q=R(.4*r.pulse+.53*r.punch+.35*o.kick+.53*u)*w,j=k+(a?51:28);
      U(t,S,T-42,j,161,41,q*.34),U(t,b,T-49,j,84,5,q*.52)
    }
    t.restore()
  }
}
function us(t,e,n,s,a,o){
  U(t,ft.red,e,n,s*1.25,s*.094,a*.88),U(t,o?ft.ice:ft.warm,e,n,s*.89,s*.018,a),U(t,ft.warm,e,n,s*.027,s*.213,a*.73),U(t,ft.warm,e,n,s*.077,s*.077,a)
}
function To(t,e,n,s,a,o,i){
  let r=o.audio||Et,{b:l,heat:c,keys:f,bass:d,kick:u,build:p,jump:S,impact:b,combo:m,track:y}=o,x=R(.35+.24*r.low+.53*c+.54*d+S*.35+(y==="spectrum"?.48*f:0)),k=1+.12*d+.035*u+.046*r.low+.022*r.punch-.64*p*(1-S)+.18*b;
  if(t.save(),t.translate(e,n),t.scale(s*k,a*k),U(t,ft.red,0,0,2,2,.19+x*.22),y==="tunnel"){
    let B=i?3:6,$=l*.15+p*2;
    for(let C=0;C<B;C++){
      let E=((C+l*.41)%B+B)%B/B,A=.075+.81*E*E;
      t.beginPath();
      for(let Z=0;Z<7;Z++){
        let M=Z*$e/3+$+E*1.72;
        t.lineTo(Ee(M)*A,$t(M)*A)
      }
      t.lineWidth=.004+.022*E*E,t.globalAlpha=E*(.26+x*.52+f*.22),t.strokeStyle=C%2?"#ff1a11":"#ff3619",t.stroke()
    }
  }
  if(y==="drift"){
    t.globalAlpha=.39+.44*x;
    for(let B=0;B<4;B++){
      let $=l*(B%2?.16:-.13)+B*$e*.54;
      t.beginPath(),t.arc(0,0,1.14+B*.09+.044*d,$,$+$e*(.9+.3*f)),t.strokeStyle=B%2?"#f92916":"#f05441",t.lineWidth=.024,t.stroke()
    }
  }
  let T=y==="spectrum",w=y==="cross",P=y==="bunker",L=l*(P?0:w?.21:T?-.047:.058),h=P?8:T?24:w?6:12,g=m>=32||S>0;
  for(let B=0;B<h;B++){
    let $=L+de*B/h,C=((B-Ln(l*(T?2:1)))%h+h)%h,E=g||B%4===0||C<1+Ln(m/8),A=E?R(.43+.67*x+.31*d):.24+r.mid*.15,Z=T?.05+.11*(1+$t(B*4.8+l*2.6))*(.2+.65*f+.36*S):P?.139:.088,M=1+(T?Z*.5:0);
    t.beginPath(),t.arc(0,0,M,$+.036,$+de/h-(P?.18:.028)),i||Ht(t,.31,"#fc0b0813",A),Ht(t,.16,"#ff080648",A),Ht(t,Z,"#ff2a19",A),Ht(t,Z*.55,E?"#ffebd4":"#ff3519",A*(.55+.44*x))
  }
  let v=R(.25+x*.4+r.high*.44+f*.29)*(1-o.dim);
  for(let B of[-1,1]){
    let $=L+$e*.5+l*(T?-.53:.27),C=Ee($)*B,E=$t($)*B;
    U(t,ft.red,C,E,.55,.55,v*.57),us(t,C,E,.52,v,T)
  }
  let K=R(.76*r.punch+.4*r.pulse+.55*d);
  if(K>.012&&(t.beginPath(),t.arc(0,0,1.04+.36*(1-K),0,de),Ht(t,.023,"#ff4322",K*.62)),t.restore(),o.wave>0){
    t.save(),t.translate(e,n),t.scale(s,a);
    let B=o.wave,$=1+3.46*B*(1.55-.55*B),C=(1-B)**1.36;
    if(t.beginPath(),t.arc(0,0,$,0,de),Ht(t,.37,"#ff1709",C*.18),Ht(t,.112,"#ff2b11",C*.64),Ht(t,.032,"#ffe9de",C),t.beginPath(),t.arc(0,0,$**.88,0,de),Ht(t,.021,"#a5eaff",C*.54),!i)for(let[E,A,Z]of ft.dust){
      let M=E*de,V=$*(.57+A*.54),J=Ee(M),N=$t(M),X=V-(.016+.23*Z*Z);
      Te(t,J*V,N*V,J*X,N*X,.009+.019*A,Z>.8?"#d8fbff":"#ffb88e",C*.86)
    }
    t.restore()
  }
}
function He(t,e,n,s,a,o,i,r,l){
  if(i<.025)return;
  let c=Math.hypot(s-e,a-n);
  t.save(),t.translate(e,n),t.rotate(Math.atan2(a-n,s-e)),Ot();
  let f=o*1.39;
  t.globalAlpha=R(i),t.drawImage(r?ft.hot:ft.ruby,0,-f,c,2*f),l||U(t,ft.red,0,0,o*1.5,o,.4*i),U(t,r?ft.warm:ft.red,0,0,o*.56,o*.46,i),t.globalAlpha=R(i),t.fillStyle=r?"#fff9ef":"#ff9b7a",t.beginPath(),t.ellipse(0,0,o*.062,o*.093,0,0,de),t.fill(),t.restore()
}
function Ko(t,e,n,s,a,o,i,r){
  let{track:l,b:c,clap:f,keys:d,heat:u,combo:p,kick:S,build:b,jump:m,impact:y}=i,x=i.audio||Et,k=l==="cross",T=l==="drift",w=l==="spectrum",P=l==="bunker",L=R(.21+.46*u+.42*d+.4*m-Ke(1,b)*(1-y)*.8),h=R((p>=8?.64:.43)+d*.52+x.pulse*.27+x.level*.15+(p>=64?.14:0)+m*.65)*(1-i.dim),g=T?.25:k?1.54:P?.48:.73,v=$t(c*g)*(.11+.04*u),K=Ke(e,n*1.7),B=Ke(e,n)*.0019;
  for(let $ of[-1,1]){
    let C=s+$*a*(.91-.58*b*(1-m)),E=(r?4:7)+(p>=64||m>0?2:0),A=e*.57,Z=$*A,M=.085+.228*L+.076*x.mid,V=.011+.043*(1+$t(c*g+$*.28+x.pan*.46)),J=o-n*V,N=J-n*M,X=C+Z,q=t.createLinearGradient(C,o,X,N);
    q.addColorStop(0,"#ffb48e"),q.addColorStop(.21,"#ff220a"),q.addColorStop(.73,"#ff0805cc"),q.addColorStop(1,"#ff080500"),!r&&h>.01&&(t.beginPath(),t.moveTo(C,o),t.lineTo(X,J),t.lineTo(X,N),t.closePath(),t.fillStyle=q,t.globalAlpha=h*.135,t.fill());
    for(let D=0;D<E;D++){
      let st=D/(E-1),vt=J-n*M*(P?st*st:st),Kt=(.5+.5*Ee(st*de-c*g*1.52+$*.56))**3,At=h*(.49+.51*Kt);
      r||Te(t,C,o,X,vt,6*B,q,.17*At),Te(t,C,o,X,vt,(1.13+Kt)*B,q,At),Kt>.4&&Te(t,C,o,X,vt,.81*B,w?"#adfaff":"#ffc297",Kt*.69*At)
    }
    if(h>.1){
      let D=h*(1-.45*b)*.79;
      for(let st=0;st<(r?2:4);st++){
        let vt=s+$*K*(.34+.012*st),Kt=n*(.134+.018*st),At=s-$*K*(.21+$t(c*.65+st*.2)*.154-.011*st),bn=o+n*.03;
        Te(t,vt,Kt,At,bn,5*B,"#fb180b",.21*D),Te(t,vt,Kt,At,bn,B*1.5,"#ff5538",D),U(t,ft.red,vt,Kt,n*.034,n*.037,.52*D)
      }
    }
    let j=P||T?2:w?4:3;
    for(let D=0;D<j;D++){
      if(r&&D>=2)continue;
      let st=s+$*K*(.118+D*.09),vt=n*(.104+D*.036),Kt=R(.17+x.high*.19+u*.31+(D===0?f*.81:.68*d)+m*.54+(w?.42*d:0)),At=(.15+D*.06)*$t(c*g+D*.63+$*.2)+v*.47,bn=s+$*K*((P?.19+D*.09:At)*(1-b));
      He(t,st,vt,bn,o+n*.065,n*(P?.021:.033+D*.008),Kt*(1-i.dim),D===0||w||f>.34,r)
    }
    U(t,ft.red,C,o,K*.28,n*.1,(.29+S*.35+m*.17)*(1-i.dim)),U(t,ft.warm,C,o,K*(.032+y*.08),n*.034,R(h*.75+y*.32)),us(t,C,o,Ke(n*.14,a*(1.02+y*.61)),h,w||m>.7),m>0&&(He(t,C,o,s+$*e*.47,n*.006,n*.056,m*.68,!0,r),He(t,C,o,s-$*e*.19,n*.08,n*.08,m*.65,!1,r))
  }
}
function Eo(t,e,n,s,a,o,i,r){
  let{b:l,age:c,kick:f,bass:d,heat:u,jump:p,impact:S,track:b}=i,m=i.audio||Et,y=b==="drift",{mist:x,warm:k,red:T,dust:w}=ft,P=Ke(e,n*1.72),L=R(.137+m.mid*.13+u*.12+f*.077+p*.17+(y?.136:0));
  for(let h=0;h<(r?4:9);h++){
    let g=h*.74+l*(y?.039:.063),v=l*.19+h*7.89,K=s+$t(g)*P*.37;
    U(t,x,K,o-n*(.03+.072*$t(v)),P*(.21+.08*d),n*(.18+.04*Ee(v)),L*.72*(1-i.dim))
  }
  if(i.director.jet>=0&&i.director.jet<5.2)for(let h=0;h<(r?8:17);h++){
    let g=i.director.jet-h*(r?.24:.12);
    if(g<0||g>3.1)continue;
    let v=1-Math.exp(-g*1.46);
    for(let K of[-1,1]){
      let B=n*.48-n*.62*v,$=e*(.5+K*.3)+K*v*P*(.02+.03*$t(h*1.27+g*.81)),C=n*(.028+v*(.06+.04*g));
      U(t,k,$,B,C*.55,C*2.4,R((r?.9:.82)-g*(r?.3:.2))*i.director.pressure),g<.45&&U(t,k,$,B,C*.2,C*1.3,.7*(1-g*2))
    }
  }
  if(!r)for(let[h,g,v]of w){
    let K=(g+l*.022*(.56+v))%1;
    if(K<0)continue;
    let B=h*e+n*.026*$t(l*.35+g*80),$=o-n*K*.28,C=Ke(e,n)*(.001+.0025*v*v);
    t.globalAlpha=R($t(K*$e)*(.34+.37*$t(17*h+l*2.9)+.25*p)),t.fillStyle=v>.55?"#ff9b72":"#ffcfc4",t.fillRect(B,$,C,C*1.55)
  }
  U(t,T,s,o,P*.78,n*.24,.055+f*.13+.12*p),U(t,k,s,o-n*.042,P*.61,n*.32,S*.34),U(t,k,s,o-n*.005,P*.74,n*.008,S*.58)
}
function Ot(){
  return ft??=xo()
}
function hs(t,e,n,s,gpu=false,level=1){
  let{w:a,h:o,tall:i}=e;
  if(t.clearRect(0,0,a+1,o*.5+1),!n)return;
  Ot();
  let r=a/2,l=(i?.294:.312)*o,c=i?R(.2226*o,.3*a,.49*a):R(.7111*o,.29*a,.52*a),f=c*(i?.321:.207),d=o*(i?.072:.138),u=o*(i?.35:.402);
  t.save(),Lo(t,a,o,r,l,f,d,n);
  let p=t.createLinearGradient(0,u-o*.015,0,o*.5);
  p.addColorStop(0,"#08020400"),p.addColorStop(1,"#080204"),t.fillStyle=p,t.fillRect(0,u-o*.015,a,o*.5),t.globalCompositeOperation="lighter",Co(t,a,o,c,i,n,s),To(t,r,l,f,d,n,s),gpu?panelLights(t,a,o,n,level):(Ko(t,a,o,r,f,u,n,s),Eo(t,a,o,r,f,u,n,s),faceShow(t,a,o,n,s)),t.restore()
}
var{PI:ee,sin:It,cos:Ie,min:De,max:Oe}=Math;
function Tn(t,e,n,s,a){
  if(a<.05)return;
  let{red:o,warm:i}=Ot();
  U(t,o,e,n,s*.74,s*.046,a*.46),U(t,i,e,n,s,s*.01,a*.83),U(t,i,e,n,s*.026,s*.032,a),U(t,i,e,n,s*.005,s*.12,a*.46)
}
function Ho(t,e,n,s,a,o,i){
  let{beat:r,high:l,pulse:c,bass:f,drop:d,build:u}=i,{warm:p,mist:S,red:b}=Ot(),m=(.12+.46*f+.29*l+.63*c+.39*d)*(1-.98*u);
  Tn(t,e,n,.21*a,m),t.save(),t.translate(e,n),t.scale(s,1);
  let y=o*.58,x=.43+.28*It(r*ee/8+s*.28)+.29*d;
  t.rotate(-x);
  let k=t.createLinearGradient(0,0,0,y);
  k.addColorStop(0,"#ffecdb"),k.addColorStop(.24,"#ff4521a6"),k.addColorStop(.73,"#ff210a41"),k.addColorStop(1,"#ff301500"),t.fillStyle=k;
  for(let P=0;P<5;P++){
    let L=(P-2)*a*.058,h=a*(P===2?.094:.026);
    t.beginPath(),t.moveTo(0,0),t.lineTo(L-h,y),t.lineTo(L+h,y),t.closePath(),t.globalAlpha=m*(P===2?.24:.12),t.fill()
  }
  t.restore();
  let T=-e*.68,w=n+o*.14;
  U(t,b,T,w,a*.05,a*.05,m*.22),U(t,p,T*1.11,w+.009*o,a*.011,a*.011,m*.2),U(t,S,s*a*.396,n+o*.09,a*.16,o*.15,m*.28)
}
function Ro(){
  let t=document.createElement("canvas");
  t.width=256,t.height=2;
  let e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,0);
  for(let[s,a]of[[0,"#ff110000"],[.27,"#ff623037"],[.41,"#ffc59c66"],[.49,"#ffeddee0"],[.5,"#fffaf5"],[.514,"#b3d8ff88"],[.557,"#ffe9de39"],[.61,"#ffeeee00"],[.653,"#ffd9cf00"],[.665,"#fefaff65"],[.684,"#adceff42"],[1,"#ef594900"]])n.addColorStop(s,a);
  return e.fillStyle=n,e.fillRect(0,0,256,2),t
}
var Po=[".slice","#wallet button","#news","#dailyButton","#menuSound",".lid",".primary",".secondary",".circle","#buyTrack","#nextUnlock",".boardHead","#playerName"];
function Ao(t,e){
  let n=t.getBoundingClientRect(),s=e.width/n.width,a=e.height/n.height,o=l=>{
    let c=l.getBoundingClientRect();
    return{x:(c.left-n.left)*s,y:(c.top-n.top)*a,w:c.width*s,h:c.height*a}
  },i=t.id==="home"?o(document.getElementById("crate")):null,r=[];
  for(let l of t.querySelectorAll(Po.join(","))){
    let{x:c,y:f,w:d,h:u}=o(l);
    if(!d||!u)continue;
    let p=l.classList.contains("lid");
    if(p&&(f+u<=i.y||f>=i.y+i.h))continue;
    let S=l.id==="menuPlay"||l.classList.contains("primary"),b=0;
    l.classList.contains("slice")?b=-.4:l.id==="dailyButton"||l.classList.contains("money")?b=-.25:(S&&["home","lounge"].includes(t.id)||l.id==="sample")&&(b=-.16);
    let m=b===-.16?u*.08:0,y=new Path2D,x=u*(p?.042:.094),k=d-m;
    y.moveTo(m+x,0),y.arcTo(k,0,k,u,x),y.arcTo(k,u,m,u,x),y.arcTo(m,u,m,0,x),y.arcTo(m,0,k,0,x),y.closePath(),r.push({face:y,x:c,y:f,w:d,h:u,skew:b,primary:S,lid:p,album:p?l.closest(".album"):null})
  }
  return{rack:i,list:r}
}
function wo(t,e,n,s,a){
  let{rack:o,list:i}=n,{width:r,height:l}=t.canvas,{red:c,warm:f}=Ot(),{beat:d,drop:u,pulse:p,high:S,bass:b,build:m}=e,y=1-m*.67,x=(.16+.39*p+.11*b+.23*S+.34*u)*y,k=d*ee/8;
  t.clearRect(0,0,r,l),t.globalCompositeOperation="lighter";
  for(let{face:T,x:w,y:P,w:L,h,lid:g,primary:v,album:K,skew:B}of i){
    let $=v||g&&K.getAttribute("aria-pressed")==="true";
    if(a&&g&&!$)continue;
    let C=.5+.61*It(k-P/l*1.83-w/r*.86),E=(.5+.5*Ie(2*k-P/l*2.7+w/r))**2,A=x*($?1:.56);
    if(t.save(),g&&(t.beginPath(),t.rect(o.x,o.y,o.w,o.h),t.clip()),t.transform(1,0,B,1,w-B*h*.5,P),t.save(),t.clip(T),U(t,c,E*L,0,L*.73,h*(g?.37:1),A*.32),U(t,f,E*L,0,L*.21,h*(g?.042:.11),A*.8),U(t,c,(1-E)*L,h,L*.54,h*(g?.14:.43),A*.42),!a||$){
      let Z=L*(g?.54:.49);
      t.save(),t.transform(1,0,g?-.43:-.53,1,0,0),t.globalAlpha=($?.27:.22)*A+.046,t.drawImage(s,C*L-Z*.5+h*.19,0,Z,h),t.restore()
    }
    g&&(U(t,f,L,E*h,L*.022,h*.48,A*.62),U(t,f,L*(.5+.1*Ie(k)),h*(.5+.1*It(k)),L*.09,L*.018,A*.78)),t.restore(),$&&(Tn(t,L*(.07+.86*E),h*.02,L*.32,A*.91),U(t,c,L*(1-E),h,L*.21,h*.19,A*.82)),t.restore()
  }
}
function Uo(t,e,n,s,a,o){
  let{red:i,warm:r,mist:l,dust:c}=Ot(),{beat:f,pulse:d,bass:u,mid:p,high:S,energy:b,drop:m,build:y}=a,x=e/n,k=!s&&x<=1.5?Oe(e*1.13,1.48*n):e,T=s&&x>=.61?n*1.2:n,w=De(e,n);
  t.save(),t.translate(e*.5,(n-T)*.42);
  let P=T*(s?.278:.28),L=k*(s?.284:.135),h=T*(s?.134:.239),g=T*(s?.443:.5),v=.13+.36*u+.38*d+.13*m,K=f*ee/8,B=(.13+.33*p+.32*S+.18*m)*(1-.68*y);
  t.save(),t.translate(0,P),t.scale(L,h);
  for(let[$,C]of[[-2.37,-.8],[.37,1.02],[2.12,2.77]]){
    t.beginPath(),t.arc(0,0,1.005,$,C),t.lineWidth=.165,t.strokeStyle="#ff1506",t.globalAlpha=v*.35,t.stroke(),t.lineWidth=.039,t.strokeStyle="#ffb097",t.globalAlpha=v*.81,t.stroke();
    let E=Math.round((C-$)*21);
    for(let A=0;A<E;A++){
      let Z=$+(C-$)*A/E,M=.5+.5*Ie(9*Z-4*K),V=.067+.145*M*M*(u+.47*p)+.13*d;
      t.beginPath(),t.arc(0,0,1.08+V*.5,Z,Z+.025),t.globalAlpha=(.07+.5*M)*v,t.strokeStyle="#ff3119",t.lineWidth=V,t.stroke()
    }
  }
  t.restore();
  for(let $ of[-1,1]){
    let C=$*k*(s?.328:$<0?.253:.24),E=T*(s?$<0?.34:.335:$<0?.24:.255);
    o||Ho(t,C,E,$,k,T,a);
    let A=k*(.24+.09*It(K+.3*$));
    He(t,C,E,$*A,g+.12*T,.102*w,B,!0,o),U(t,i,$*.206*k,g-.042*T,k*.36,T*.23,.11+v*.32);
    let Z=$*k*(s?.133:.135),M=(.11+.42*u+.32*S+.17*m+.17*d)*(1-.88*y),V=o?4:7;
    for(let J=0;J<V;J++){
      let N=J/(V-1),X=g-T*((.035+.18*N+.06*It(K*2+.6*$))*(.85+.22*b)+m*.086),q=$*k*.55,j=t.createLinearGradient(Z,g,q,X);
      j.addColorStop(0,"#ffb598"),j.addColorStop(.14,"#ff2110"),j.addColorStop(1,"#ff100024"),t.strokeStyle=j,t.globalAlpha=M*(J%2?.62:1),t.lineWidth=(J%2?.0017:.0026)*w*(s?1.39:1),t.beginPath(),t.moveTo(Z,g),t.lineTo(q,X),t.stroke()
    }
    U(t,i,Z,g,k*.118,w*.082,M),U(t,r,Z,g,k*.045,w*.026,M),U(t,r,Z,g,k*.21,w*.0035,.3*S+.5*m);
    for(let J=0;J<(o?1:3);J++){
      let N=f*ee/12+J*2.2+$,X=$*k*(.28+It(N)*.14),q=g+T*(.035*Ie(N*2)-.024);
      U(t,l,X,q,k*.26,T*.155,.24+.35*v)
    }
    if(!o){
      let J=-ee/2+$*(.09+.63*(.5+.5*It(K*2)));
      Tn(t,Ie(J)*L,P+It(J)*h,k*.135,(d*.72+S*.46+m*.68)*(1-y*.86)),U(t,i,$*k*.4,T*.16,k*.18,T*.19,.19*u+.09*S+.17*d)
    }
    o||U(t,i,$*k*.34,T*.57,k*.24,T*.16,v*.37)
  }
  if(m>.003){
    let $=1-Math.sqrt(m);
    o||(t.save(),t.translate(0,g),t.scale(k,T),t.beginPath(),t.ellipse(0,0,.137+.49*$,.035+.127*$,0,0,2*ee),t.strokeStyle="#ff4e28",t.lineWidth=.004+$*.014,t.globalAlpha=m*.39,t.stroke(),t.restore()),U(t,r,0,g-.007*T,k*.44,w*.009,m*.76),U(t,i,0,g,k*.72,w*.18,m*.48);
    for(let C of[-1,1])U(t,l,k*C*(.19+$*.19),g-T*.095*$,k*.24,w*(.06+.35*$),m*.95)
  }
  if(!o){
    t.fillStyle="#ff9374";
    for(let[$,C,E]of c){
      let A=(C+f*(1+Math.floor(E*3))/24)%1,Z=($-.5)*k+.023*k*It(A*6.28+C*5),M=g+T*(.075-.32*A);
      Math.abs(Z)<.16*k&&M<g-.04*T||(t.globalAlpha=(.17+.48*S+.22*m)*It(A*ee),t.fillRect(Z,M,Oe(.85,w*.003*E),Oe(1,w*.003*E)))
    }
  }
  t.restore()
}
function Zo(t,e,n,s,a,o,i){
  let{red:r,mist:l,warm:c}=Ot(),{beat:f,pulse:d,energy:u,high:p,build:S,drop:b,mid:m,bass:y}=a,x=De(e,n),k=f*ee/8;
  for(let T of[-1,1]){
    t.save(),t.translate(T<0?0:e,0),t.scale(T<0?1:-1,1);
    let w=e*(.04+It(k+T)*.03),P=n*(.47+Ie(k+T)*.13),L=(.15+.36*u+.33*d+.12*b)*(1-.82*S),h=s?.375:.31;
    U(t,r,w,P,e*h,n*.69,L*.73),U(t,l,.014*e,P,e*h,n*.48,.18+.38*u),U(t,r,e*.22,n*.08,e*.43,n*.19,.07+m*.28+d*.29);
    let g=e*(s?.038:.098),v=n*(o?.115:.18),K=e*(.072+.102*It(k*.5+.4*T));
    He(t,g,v,K,n*.81,x*.103,.105+.39*L,!1,i);
    let B=i?3:6;
    for(let $=0;$<B;$++){
      let C=$/(B-1),E=n*(.32-.46*C+.1*It(k+.2*T)),A=e*(.11+C*.18+.08*y),Z=n*(o?.73:.81),M=t.createLinearGradient(0,Z,A,E);
      M.addColorStop(0,"#ff1a04"),M.addColorStop(1,"#f3000000"),t.globalAlpha=(.12+.32*d+.21*p)*(.8+.2*It($+f*ee)),t.strokeStyle=M,t.lineWidth=Oe(.78,.0026*x),t.beginPath(),t.moveTo(0,Z),t.lineTo(A,E),t.stroke()
    }
    if(U(t,c,g,v,x*.085,x*.005,.26*p+.51*b),!i){
      Tn(t,g,v,x*.32,L*.7);
      let $=.06+.075*u+.06*b;
      U(t,l,e*.012,n*(.42+.2*Ie(k+T)),$*e,n*.22,L*.5);
      let C=e*(.04+.052*(1+It(k+T)));
      U(t,r,C,n*.9,e*.18,n*.26,L*.66),U(t,c,C,n*.86,e*.42,x*.0025,L*.57)
    }
    for(let $=0;$<24;$++){
      let C=$<9?y:$<16?m:p,E=.5+.5*It($*.78+k*4+T),A=n*(.665-$*.015),Z=x*(.008+.033*E*C+.014*d);
      t.fillStyle=$%6===0?"#ff8b6a":"#ff2b17",t.globalAlpha=(.13+L*.57)*(.4+.6*E),t.fillRect(x*.007,A,Z,Oe(1,n*.003))
    }
    t.restore()
  }
}
var Cn=class{
  constructor(e,n){
    this.canvas=e,this.c=e.getContext("2d"),this.meter=[...n.children],this.glass=document.createElement("canvas"),this.glass.className="menuReflections",this.glass.setAttribute("aria-hidden","true"),this.glass.hidden=!0,this.g=this.glass.getContext("2d"),this.specular=Ro(),document.getElementById("crate").addEventListener("scroll",()=>{
      this.changed=!0
    },{passive:!0});
    let s=new MutationObserver(()=>{
      this.changed=!0
    });
    for(let a of["claim","tradeGems","buyTrack","nextUnlock"])s.observe(document.getElementById(a),{attributeFilter:["hidden"]});
    this.tall=matchMedia("(max-aspect-ratio:11/10)"),this.observer=new ResizeObserver(()=>{
      this.dirty=!0
    }),this.observer.observe(document.getElementById("stage"))
  }
  attach(e){
    this.glass.parentElement!==e&&(e.prepend(this.canvas),e.append(this.glass),this.hide()),this.dirty=!0
  }
  hide(){
    this.canvas.hidden=this.glass.hidden=!0;
    for(let e of this.meter)e.style.transform=""
  }
  paint(e,n){
    let{canvas:s,c:a}=this,o=s.parentElement;
    if(this.dirty||this.low!==n){
      this.dirty=!1,this.low=n;
      let{width:l,height:c}=o.getBoundingClientRect(),f=De(n?.85:1.55,Math.sqrt((n?35e4:114e4)/(l*c)));
      s.width=Math.round(l*f),s.height=Math.round(c*f),this.glass.width=Math.round(l*De(f,1)),this.glass.height=Math.round(c*De(f,1)),this.changed=!0,a.globalCompositeOperation="lighter"
    }
    this.changed&&(this.changed=!1,this.surfaces=Ao(o,this.glass)),s.hidden=this.glass.hidden=!1,wo(this.g,e,this.surfaces,this.specular,n);
    let{width:i,height:r}=s;
    if(a.clearRect(0,0,i,r),o.id==="menu"){
      Uo(a,i,r,this.tall.matches,e,n);
      let l=[e.bass,e.mid,e.pulse,e.high,e.energy];
      this.meter.forEach((c,f)=>c.style.transform="scaleY("+(.16+.84*l[f])+")")
    }else Zo(a,i,r,this.tall.matches,e,o.id==="home",n)
  }
};

var Jo={G:[31,63,112,96,103,103,99,63,31],A:[28,62,119,99,99,127,127,99,99],M:[99,119,127,127,107,99,99,99,99],E:[127,127,96,96,126,126,96,127,127],O:[62,127,99,99,99,99,99,127,62],V:[99,99,99,99,99,119,62,28,8],R:[126,127,99,99,127,124,110,103,99]},{min:Pe,max:Re,sin:Vo,cos:Qo,round:je}=Math;
function I0(t){
  return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296
}
function _e(t,e){
  let n=document.createElement("canvas");
  return n.width=je(t),n.height=je(e),n.getContext("2d")
}
function Fo(){
  let t=_e(912,696),e=_e(912,696);
  e.fillStyle="#ff302e";
  for(let[n,s]of["GAME","OVER"].entries())for(let a=0;a<s.length;a++)Jo[s[a]].forEach((i,r)=>{
    for(let l=0;l<7;l++)i&64>>l&&e.fillRect(84+(a*8+l)*24,88+(n*11+r)*26,24,26)
  });
  t.globalCompositeOperation="lighter";
  for(let[n,s]of[[47,.69],[18,.54],[5,.46]])t.shadowColor="#ff001b",t.shadowBlur=n,t.globalAlpha=s,t.drawImage(e.canvas,0,0);
  t.shadowBlur=0,t.globalAlpha=.26,t.drawImage(e.canvas,-3,0),t.globalAlpha=1,t.globalCompositeOperation="source-atop";
  for(let n=0;n<696;n+=6.5)t.fillStyle="#ffeafa64",t.fillRect(0,n,912,2.1),t.fillStyle="#6e001145",t.fillRect(0,n+4,912,2.5);
  return t.canvas
}
function Kn(t,e,n,s){
  let a=Pe(e,n),o=s*a,i=.068*a+s*a*.2,r=.021*a;
  t.beginPath(),t.moveTo(i,o+r),t.quadraticCurveTo(e/2,o-r*.6,e-i,o+r),t.quadraticCurveTo(e-o-r*.7,o+r,e-o-r*.63,i),t.quadraticCurveTo(e-o+r*.45,n/2,e-o-r*.63,n-i),t.quadraticCurveTo(e-o-r*.7,n-o-r,e-i,n-o-r),t.quadraticCurveTo(e/2,n-o+r*.6,i,n-o-r),t.quadraticCurveTo(o+r*.7,n-o-r,o+r*.63,n-i),t.quadraticCurveTo(o-r*.45,n/2,o+r*.63,i),t.quadraticCurveTo(o+r*.7,o+r,i,o+r),t.closePath()
}
function Ge(t,e,n,s,a,o){
  t.save(),t.translate(e,n),t.scale(s,a);
  let i=t.createRadialGradient(0,0,0,0,0,1);
  i.addColorStop(0,o),i.addColorStop(1,"#00000000"),t.fillStyle=i,t.fillRect(-1,-1,2,2),t.restore()
}
function Xo(t,e,n){
  let s=Pe(e,n),a=I0(239);
  t.fillStyle="#030204",t.fillRect(0,0,e,n);
  for(let[r,l,c,f]of[[.002,"#181a20","#020306","#212227"],[.006,"#090a0d","#101216","#34333a"],[.015,"#040406","#020406","#080810"],[.021,"#000103","#0c0d10","#333336"],[.026,"#14161d","#080911","#010205"],[.028,"#10121b","#0b0d17","#080913"]]){
    Kn(t,e,n,r);
    let d=t.createLinearGradient(0,0,0,n);
    d.addColorStop(0,l),d.addColorStop(.4,c),d.addColorStop(1,f),t.fillStyle=d,t.fill()
  }
  t.save(),t.clip(),Ge(t,e*.21,n*.08,e*.94,n*.37,"#a8b8da21"),Ge(t,e*.925,n*.77,e*.08,n*.66,"#64709222"),Ge(t,e*.93,n*.09,e*.39,n*.22,"#1c283947"),Ge(t,e*.09,n*.96,e*.69,n*.24,"#1d28416b");
  let o=_e(196,196),i=o.createImageData(196,196);
  for(let r=0;r<i.data.length;r+=4){
    let l=a();
    i.data[r]=i.data[r+1]=i.data[r+2]=l>.5?211:3,i.data[r+3]=l>.5?a()*24:a()*106
  }
  o.putImageData(i,0,0),t.fillStyle=t.createPattern(o.canvas,"repeat"),t.fillRect(0,0,e,n);
  for(let[r,l]of[[e,0],[0,n]]){
    let c=t.createLinearGradient(0,0,r,l);
    for(let[f,d]of[[0,"#000005f5"],[.047,"#01010568"],[.17,"#01010300"],[.8,"#00000000"],[.96,"#00000567"],[1,"#000001ee"]])c.addColorStop(f,d);
    t.fillStyle=c,t.fillRect(0,0,e,n)
  }
  t.strokeStyle="#a1bed32e",t.lineWidth=s*.0022,t.stroke(),t.restore()
}
function qo(t,e,n){
  let s=Pe(e,n),a=I0(556);
  t.save(),Kn(t,e,n,.028),t.clip();
  function o(i,r,l,c,f){
    let d=Math.ceil(c/6);
    for(let u=0;u<d;u++){
      let p=l+a()*.41-.205,S=i+Qo(p)*6,b=r+Vo(p)*6;
      t.beginPath(),t.moveTo(i,r),t.lineTo(S,b),t.strokeStyle="#c1d9ff",t.lineWidth=Re(.8,f*s*.00148),t.globalAlpha=f*(.07+a()**3*.62)*(1-u/d*.8),t.stroke(),i=S,r=b,f>.51&&a()<.06&&o(i,r,l+(a()-.5)*2,c*.23,f*.48)
    }
  }
  for(let[i,r,l,c]of[[.17,.12,1.3,.52],[.17,.12,-.72,.13],[.82,.063,2.03,.31],[.82,.063,1.31,.13],[.121,.885,-1.89,.41],[.121,.885,-.92,.34],[.121,.885,-.37,.19],[.121,.885,1.5,.15],[.912,.413,2.26,.39],[.912,.413,-2.16,.19],[.912,.413,-.69,.2],[.74,.61,1.13,.53],[.81,.876,1.09,.29],[.96,.821,2.51,.22],[.944,.074,2.19,.18]])o(i*e,r*n,l,c*s,.96);
  for(let i=0;i<48;i++)o(a()*e,a()*n,a()*6.28,a()*.075*s,.34);
  t.restore()
}
function ps(t,e,n,s,a,o,i){
  t.save(),t.translate(n,s),t.globalCompositeOperation="lighter";
  for(let r=0;r<53;r++){
    let l=e();
    t.globalAlpha=Pe(1,i*(.1+e()*.92))*(1-l*.55),t.fillStyle=["#ee1236","#de1734","#e22e55","#81a9df","#eeeaff"][r%5],t.fillRect(a*l,o*(e()-.5),a*e()**3*.25,Re(.6,o*e()*.22))
  }
  t.restore()
}
var En=class{
  constructor(e,n){
    this.canvas=e,this.title=n,this.observer=new ResizeObserver(()=>{
      this.dirty=!0
    })
  }
  enter(e,n){
    this.reduce=e,this.low=n,this.start=performance.now(),this.dirty=!0,this.observer.observe(this.canvas),this.draw(this.start)
  }
  leave(){
    this.observer.disconnect(),this.bg=this.glass=null,this.canvas.width=1
  }
  layout(){
    let e=this.canvas.getBoundingClientRect(),n=this.title.getBoundingClientRect(),s=Pe(this.low?1.2:2,Math.sqrt((this.low?69e4:195e4)/(e.width*e.height))),a=this.canvas.width=je(e.width*s),o=this.canvas.height=je(e.height*s);
    this.x=(n.left-e.left)*s,this.y=(n.top-e.top)*s,this.tw=n.width*s,this.th=n.height*s,this.text??=Fo(),this.bg=_e(a,o),this.glass=_e(a,o),Xo(this.bg,a,o),qo(this.glass,a,o);
    let i=this.glass;
    i.save(),Kn(i,a,o,.028),i.clip();
    let r=Re(3.55,Pe(a,o)*.006);
    for(let l=0;l<o;l+=r)i.fillStyle="#08030132",i.fillRect(0,l,a,r*.42),i.fillStyle="#b9daff0c",i.fillRect(0,l+r*.5,a,r*.16);
    i.restore(),this.dirty=!1
  }
  draw(e,n){
    if(this.dirty)this.layout();else if(this.reduce)return;
    let{width:s,height:a}=this.canvas,o=this.canvas.getContext("2d"),{x:i,y:r,tw:l,th:c}=this,f=this.reduce?1:Re(0,(e-this.start)*.001),d=Re(0,1-f/.38)**2,u=this.reduce?0:n?.pulse||0,p=f%3.8>3.64?1:0,S=.12+d*.86+.39*p+.32*u,b=I0(153+Math.floor(f*10));
    o.drawImage(this.bg.canvas,0,0),o.save(),Kn(o,s,a,.028),o.clip(),o.globalCompositeOperation="lighter",Ge(o,i+l*.5,r+c*.5,l*.98,c*.98,"rgba(239,0,34,"+(.065+S*.18)+")");
    let m=i-l*84/744,y=r-c*88/520,x=l/744,k=c/520,T=(.084+.75*d+.16*p+.105*u)*l,w=0,P=[[80,3],[162,7],[224,3],[248,6],[263,4],[347,4],[525,9],[538,4],[568,5],[620,3]],L=(v,K,B=0)=>{
      K<=v||o.drawImage(this.text,0,v,912,K-v,m+B,y+v*k,912*x,(K-v)*k+.5)
    };
    for(let[v,K]of P){
      let B=T*(b()-.5),$=Re(w,v+je(S*b()*24));
      L(w,$),L($,$+K,B),w=$+K
    }
    L(w,696);
    for(let[v,K,B,$]of[[-.1,-.28,.45,.042],[.6,-.19,.53,.034],[.63,-.047,.62,.067],[-.13,.14,.27,.028],[.76,.241,.39,.035],[-.09,.316,.35,.028],[.79,.537,.35,.046],[.1,.864,.82,.027],[-.19,.912,.49,.038],[.67,1.076,.55,.033]])ps(o,b,i+(v+(b()-.5)*S*.32)*l,r+c*(K+S*(b()-.5)*.11),B*l,$*c,.73+S*.26);
    if(d>0||p||u>.5)for(let v=0;v<(d>.1?12:3);v++)ps(o,b,i+l*(b()-.4),r+b()*c,l*.82,c*.034,S);
    o.globalCompositeOperation="source-over";
    let h=a*((f*.16+.8)%1.25-.125),g=o.createLinearGradient(0,h-.07*a,0,h+.07*a);
    g.addColorStop(0,"#00000000"),g.addColorStop(.47,"#9dacfe08"),g.addColorStop(.5,"#ffecf718"),g.addColorStop(.51,"#00000023"),g.addColorStop(1,"#00000000"),o.fillStyle=g,o.fillRect(0,h-.07*a,s,.14*a),o.restore(),o.drawImage(this.glass.canvas,0,0)
  }
};
function y0(){
  let t=document.createElement("canvas");
  return t.width=264,t.height=240,t.getContext("2d")
}
function Hn(t,e,n,s,a,o,i,r=!1){
  t.save(),t.font="240px Score, sans-serif";
  let l=t.measureText(e),c=l.actualBoundingBoxAscent+l.actualBoundingBoxDescent,f=l.actualBoundingBoxLeft+l.actualBoundingBoxRight;
  t.translate(n+a/2,s+o/2),t.scale(a/f,o/c),r&&t.transform(1,0,.125,1,0,0),t.fillStyle=t.strokeStyle=i,t.lineWidth=r?2:1,t.lineJoin="round";
  let d=l.actualBoundingBoxLeft-f/2,u=l.actualBoundingBoxAscent-c/2;
  t.strokeText(e,d,u),t.fillText(e,d,u),t.restore()
}
function Yo(t,e,n,s){
  t.clearRect(0,0,264,240);
  let a="#fff1e9";
  if(e.endsWith("\xD7")){
    let i=e.slice(0,-1),r=[0,94,151,175][i.length]??184,l=(264-r-70)/2;
    Hn(t,i,l,5,r,106,a),Hn(t,"\xD7",l+r+16,26,52,66,a,!0)
  }else{
    let i=Math.min(254,e.length*83);
    Hn(t,e,(264-i)/2,5,i,106,a,e.length>2)
  }
  let o=Math.min(259,n.length*50);
  Hn(t,n,(264-o)/2,120,o,115,s,!0)
}
function ms(t,e){
  let n=[];
  for(let s=0;s<t;s++){
    let a=Math.round(e*(2*s/t-1)**2),o=n[n.length-1];
    o&&o.inset===a?o.width++:n.push({start:s,width:1,inset:a})
  }
  return n
}
var No=ms(264,33),Do=ms(240,16);
function Oo(t,e,n){
  e.clearRect(0,0,264,240),n.clearRect(0,0,264,240);
  for(let{start:s,width:a,inset:o}of No)e.drawImage(t.canvas,s,0,a,240,s,o,a,240-o*2);
  for(let{start:s,width:a,inset:o}of Do)n.drawImage(e.canvas,0,s,264,a,o,s,264-o*2,a)
}
function gs(){
  let t=document.getElementById("judge"),e=document.getElementById("combo"),n=document.getElementById("feedback"),s=y0(),a=y0(),o=y0(),{canvas:i}=o;
  i.setAttribute("aria-hidden","true"),t.append(i);
  let r;
  return document.fonts.load("240px Score").then(()=>{
    r=null
  }).catch(()=>{}),function(c,f){
    let d=e.textContent,u=n.textContent,p=d+"/"+u;
    r!==p&&(Yo(s,d,u,u==="MISS"?"#ffc3b5":u==="GREAT"?"#ff644d":"#ff1019"),Oo(s,a,o),r=p);
    let S=c||f>.29?1:1+.1*Math.exp(-Math.max(0,f)*18);
    i.style.transform=S===1?"none":"scale("+S+")"
  }
}
var Ae={credits:100,gems:2},v0=10,Go={lowline:[0,0],ivory:[60,60],afterhours:[150,90],bongo:[260,110],sidewinder:[390,140],shutter:[550,170],blackice:[740,200],redline:[950,240],nightbus:[1190,280],overdrive:[1500,350]},Zn=Mt.map(({id:t,title:e,genre:n,bpm:s},a)=>{
  let[o,i]=Go[t];
  return{id:t,name:e,kind:"track",fame:o,credits:i,index:a,info:n+" \xB7 "+s+" BPM",color:"#ff392d"}
}),we=[...Zn].sort((t,e)=>t.fame-e.fame),
jo=[
["classic","Warehouse","#ff291e",0,0,"Smoked steel and red LED rings"],
["chrome","Polar Chrome","#5af5ff",100,110,"Brushed silver and ice-blue LEDs"],
["venom","Acid Venom","#bcff26",330,180,"Hazard stripes and acid green trim"],
["plasma","Plasma","#fc5bff",700,260,"Ultraviolet lights and holographic metal"],
["lux","Gold Standard","#ffd25c",1250,400,"Polished gold and engraved detailing"],
["nightshift","Night Shift","#7f8cff",1750,620,"Midnight blue panels and indigo LEDs"],
["infrared","Infrared","#ff4a71",2400,780,"Crimson glass and deep red scanner lights"],
["toxic","Toxic Lab","#48ffc0",3200,980,"Mint coolant glow and lab-grade plating"],
["hologram","Hologram","#d8b6ff",4200,1250,"Prismatic glass and shifting holographic trim"],
["titanium","Titanium Pro","#b9c8d6",5600,1550,"Aerospace alloy with precision white LEDs"],
["hellfire","Hellfire","#ff7200",7200,1900,"Forged steel with molten orange reactor core"]
].map(([t,e,n,s,a,o])=>({id:t,name:e,color:n,fame:s,credits:a,info:o,kind:"deck"})),
_o=[
["bare","Original","#ff3427",0,0,"Bare hands and striped sleeves"],
["chain","Chain Link","#c8e7ff",60,55,"Silver bracelets and rings"],
["ink","Flash Ink","#ff5746",200,100,"Lightning ink and studded bands"],
["pulse","Pulse","#27efff",490,170,"Light-up cuffs and electric blue accents"],
["rolexgold","Midnight Gold","#ffd15e",1050,320,"Gold watch, bracelet and rings"],
["chromeclaws","Chrome Claws","#f4fbff",1550,420,"Mirror-finish knuckle guards"],
["violet","Violet Cuffs","#ba74ff",2200,560,"Soft neon cuffs with violet pulse lights"],
["circuit","Circuit Hands","#45ffca",3000,700,"Glowing circuit traces across the sleeves"],
["void","Void Gloves","#7b86a8",3900,860,"Black tactical gloves with white signal marks"],
["laser","Laser Gauntlets","#ff3de0",5100,1100,"Rose-laser gauntlets and reinforced wrists"],
["crown","Crowd Crown","#fff2a6",6800,1400,"Gold performance cuffs for elite DJs"]
].map(([t,e,n,s,a,o])=>({id:t,name:e,color:n,fame:s,credits:a,info:o,kind:"hand"})),
k0=[
["red","Voltage Red","#ff221c",0,0],
["cyan","Ice Cyan","#18e7ff",80,70],
["purple","Ultraviolet","#b369ff",280,120],
["gold","Liquid Gold","#ffbf38",640,200],
["pink","Neon Rose","#ff5ab7",1180,320],
["green","Laser Lime","#79ff65",1900,430],
["amber","Amber Flare","#ff9d27",2700,560],
["white","Starlight","#f5f7ff",3600,690],
["blue","Signal Blue","#3f7cff",4700,830],
["prism","Prism Rift","#d8a8ff",6100,1050]
].map(([t,e,n,s,a])=>({id:t,name:e,color:n,fame:s,credits:a,kind:"light",info:"Glowing pad rims and hit effects"})),
Ut={deck:jo,hand:_o,light:k0,track:we},Rn=Object.values(Ut).flat(),wn={deck:"deck",hand:"hand",light:"equipped"};
function Zt(t,e){
  if(t.owns(e.id)){
    let n=wn[e.kind];
    return n&&t[n]===e.id?"equipped":"owned"
  }
  return t.fame<e.fame?"locked":t.credits>=e.credits?"ready":"short"
}
var bs="voltage.profile.v1",Ss=new Set(Mt.map(t=>t.id)),$s=()=>new Date(Date.now()).toDateString(),ue=t=>Number.isSafeInteger(t)&&t>0?t:0,Pn=t=>Number.isFinite(t)?Math.min(1,Math.max(0,t)):0,An=t=>typeof t=="string"?[...t.trim().replace(/\s+/g," ")].slice(0,14).join("").trimEnd():"";
function Is(t){
  let e=new Map;
  return t.sort((n,s)=>s.score-n.score||s.best-n.best||s.date-n.date).filter(({mode:n})=>{
    let s=(e.get(n)??0)+1;
    return e.set(n,s),s<=10
  })
}
var Un=class{
  #t;
  #n;
  constructor(e){
    try{
      this.#t=e===void 0?globalThis.localStorage:e
    }catch{}
    this.refresh()
  }
  refresh(){
    let e=null;
    try{
      e=this.#t?.getItem(bs)??null
    }catch{
      this.#t=null
    }
    if(this.#n===e||!this.#t&&this.#n!==void 0)return;
    this.#n=e;
    let n={};
    try{
      n=JSON.parse(e)??{}
    }catch{}
    this.name=An(n.name)||"PLAYER",this.credits=ue(n.credits),this.gems=ue(n.gems),this.fame=ue(n.fame??n.totalXP),this.claimed=typeof n.claimed=="string"?n.claimed:"";
    let s=Array.isArray(n.owned)?n.owned:[];
    this.owned=Rn.filter(o=>!o.credits||s.includes(o.id)).map(o=>o.id);
    for(let[o,i]of Object.entries(wn)){
      let r=Ut[o].find(l=>l.id===n[i]&&this.owns(l.id));
      this[i]=(r??Ut[o][0]).id
    }
    let a=Array.isArray(n.runs)?n.runs:[];
    this.runs=Is(a.filter(o=>Ss.has(o?.mode)&&ue(o.score)&&An(o.name)).map(({mode:o,name:i,score:r,precision:l,best:c,date:f})=>({mode:o,name:An(i),score:r,precision:Pn(l),best:ue(c),date:ue(f)})))
  }
  #e(){
    try{
      this.#n=JSON.stringify(this),this.#t?.setItem(bs,this.#n)
    }catch{
      this.#t=null
    }
  }
  get levelSize(){
    return 200
  }
  get level(){
    return 1+Math.floor(this.fame/this.levelSize)
  }
  get levelProgress(){
    return this.fame%this.levelSize
  }
  get canClaim(){
    return this.claimed!==$s()
  }
  rename(e){
    let n=An(e);
    return n?(this.refresh(),this.name=n,this.#e(),!0):!1
  }
  finish({mode:e,score:n,precision:s,best:a}){
    if(this.refresh(),!Ss.has(e)||!this.owns(e)||!ue(n)||Pn(s)<wt/100)return{credits:0,gems:0,fame:0,newItems:[]};
    let o=Math.ceil(n/1e3),i=Pn(s)>=.9?1:0,r=o+(this.runs.some(c=>c.mode===e)?0:35),l=Rn.filter(c=>!this.owns(c.id)&&c.fame>this.fame&&c.fame<=this.fame+o);
    return this.fame+=o,this.credits+=r,this.gems+=i,this.runs.push({mode:e,name:this.name,score:n,precision:Pn(s),best:ue(a),date:Date.now()}),this.runs=Is(this.runs),this.#e(),{credits:r,gems:i,fame:o,newItems:l}
  }
  claim(){
    return this.refresh(),this.canClaim?(this.claimed=$s(),this.credits+=Ae.credits,this.gems+=Ae.gems,this.#e(),{...Ae}):null
  }
  owns(e){
    return this.owned.includes(e)
  }
  exchange(){
    if(this.refresh(),!this.gems)return 0;
    let e=this.gems*v0;
    return this.gems=0,this.credits+=e,this.#e(),e
  }
  buy(e){
    this.refresh();
    let n=Rn.find(s=>s.id===e);
    return!n||Zt(this,n)!=="ready"?!1:(this.credits-=n.credits,this.owned.push(e),n.kind!=="track"&&(this[wn[n.kind]]=e),this.#e(),!0)
  }
  equip(e){
    this.refresh();
    let n=Rn.find(s=>s.id===e);
    return!n||!this.owns(e)||n.kind==="track"?!1:(this[wn[n.kind]]=e,this.#e(),!0)
  }
};

var ne=t=>document.getElementById(t),se=t=>t.toLocaleString("en-US");
function Wo(t,e){
  let n=document.createElement("span");
  n.className="crateSeal",n.innerHTML=`
    <span class="crateHub">
      <svg viewBox="0 0 24 24" class="icon latch">
        <path d="M7 10V7a5 5 0 1 1 10 0v3" stroke-width="2.7"/>
        <path d="M5 9h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2v-9q0-2 2-2Zm7 3a2 2 0 0 0-1 3.73V18h2v-2.27A2 2 0 0 0 12 12Z" fill-rule="evenodd" fill="currentColor" stroke="none"/>
      </svg>
      <svg class="icon basket"><use href="#cartIcon"/></svg>
    </span>
    <span class="crateLabel">
      <span><svg class="icon"><use href="#fameIcon"/></svg>${se(e.fame)}</span>
      <span><svg class="icon"><use href="#pulseIcon"/></svg>${se(e.credits)}</span>
    </span>`,t.querySelector(".jewel").append(n)
}
function ys(t,e){
  let n=ne("crate").children,s=0;
  for(let a of Zn){
    let o=n[a.index],i=Zt(t,a),r=i==="owned";
    if(r&&s++,o.dataset.access!==i&&(o.dataset.access=i,!r&&!o.querySelector(".crateSeal")&&Wo(o,a),o.setAttribute("aria-description",r?"Owned":`Requires ${se(a.fame)} fame and ${se(a.credits)} credits. Preview available.`)),a.id!==e)continue;
    ne("practice").hidden=ne("go").hidden=!r;
    let l=ne("buyTrack");
    if(l.hidden=r,l.disabled=i!=="ready",l.dataset.access=i,r)continue;
    let c="";
    i==="locked"&&(c="NEED "+se(a.fame-t.fame)+" MORE FAME"),i==="short"&&(c="NEED "+se(a.credits-t.credits)+" MORE CREDITS");
    let f=se(a.credits)+" CREDITS";
    ne("trackPrice").textContent=(l.disabled?"":"BUY \xB7 ")+f,ne("trackNeed").textContent=c,l.setAttribute("aria-label","Buy "+a.name+" for "+f+(c?". "+c:""))
  }
  ne("crateCount").textContent=s+"/"+Zn.length,ne("crateFame").textContent=se(t.fame),ne("crateCredits").textContent=se(t.credits)
}
var{PI:ye,sin:oe,cos:he}=Math,ze=ye*2,zo={
classic:["#ff221c","#ff5337","#260408","#973327","#ffd6bd","#542018"],
chrome:["#5af5ff","#00a2ff","#092433","#66869d","#fbffff","#9db9ca"],
venom:["#bcff26","#e3ff40","#151911","#63735a","#f7ffe2","#293029"],
lux:["#ffd25c","#ff9221","#3f1707","#b26b27","#ffefac","#d99942"],
plasma:["#fc5bff","#603fff","#200e42","#5528a8","#ffc2ff","#582379"],
nightshift:["#7f8cff","#4d63ff","#090d28","#313b78","#dde2ff","#8e96d1"],
infrared:["#ff4a71","#ff1748","#270510","#71182e","#ffd0da","#d06a82"],
toxic:["#48ffc0","#00d5a1","#082019","#286954","#d5fff1","#75bba5"],
hologram:["#d8b6ff","#8e6cff","#150b26","#50327f","#f2e8ff","#b08bd2"],
titanium:["#b9c8d6","#e8f3f8","#11151a","#59616a","#f7fbff","#94a2ad"],
hellfire:["#ff7200","#ff2600","#260704","#7a2b10","#ffe1bd","#df7840"]
},B0=Object.fromEntries(Object.entries(zo).map(([t,[e,n,s,a,o,i]])=>[t,{id:t,led:e,tint:n,dark:s,mid:a,light:o,face:i}]));

function x0(t){
  return Object.hasOwn(B0,t)?B0[t]:B0.classic
}
function ae(t,e,n,s,a,...o){
  let i=t.createLinearGradient(e,n,s,a);
  return o.forEach((r,l)=>i.addColorStop(l/(o.length-1),r)),i
}
function en(t,e,n,s){
  return ae(t,n,0,s,0,e.dark,e.mid,e.light,e.face,e.dark,"#100b0e",e.mid,e.light,e.dark)
}
function W(t,e,n,s,a,o){
  t.fillStyle=o,t.fillRect(e,n,s,a)
}
function Tt(t,e,n,s=0){
  t.beginPath(),t.arc(0,s,e,0,ze),t.fillStyle=n,t.fill()
}
function at(t,e,n,s,a=0,o=ze){
  t.beginPath(),t.arc(0,0,e,a,o),t.lineWidth=n,t.strokeStyle=s,t.stroke()
}
function Jt(t,e,n,s,a,o,i){
  t.beginPath(),t.moveTo(e,n),t.lineTo(s,a),t.lineWidth=o,t.strokeStyle=i,t.stroke()
}
function pe(t,e,n,s,a,o,i){
  t.save(),t.translate(e,n),t.scale(s,a),t.globalAlpha=i,t.globalCompositeOperation="lighter";
  let r=t.createRadialGradient(0,0,0,0,0,1);
  r.addColorStop(0,"#ffffff"),r.addColorStop(.14,o+"c0"),r.addColorStop(.38,o+"50"),r.addColorStop(1,o+"00"),W(t,-1,-1,2,2,r),t.restore()
}
function vs(t,e,n,s,a){
  t.save(),t.clip(e);
  let o=ae(t,0,0,s,a*.48,n.dark,n.face,n.dark,n.mid,n.dark,n.face,n.dark);
  if(W(t,-32,0,s+32,a,o),n.id==="venom")for(let i=-a;i<s;i+=34)Jt(t,i,a,i+a,0,14,n.led+"b0");
  if(n.id==="plasma")for(let i=-a;i<s+a;i+=23)Jt(t,i,0,i+a*.68,a,1.8,n.led+"9a"),Jt(t,i,0,i-a*.83,a,1.3,"#25eaffaa");
  if(n.id==="lux")for(let i=0;i<38;i++)t.beginPath(),t.arc(0,0,28+i*17,0,ye/2),t.lineWidth=2,t.strokeStyle=n.light+"84",t.stroke();
  for(let i=0;i<a;i+=2){
    let r=oe(i*721.25);
    Jt(t,-32,i,s,i-s*.093,.4+r*r,r>0?"#ffffff21":"#00000042")
  }
  t.strokeStyle=n.light,t.lineWidth=4,t.stroke(e),t.strokeStyle=n.led,t.lineWidth=2.8,t.setLineDash([12,3,32,3]),t.stroke(e),t.restore()
}
function ks(t,e,n,s,a,o,i){
  t.save(),t.translate(n,s),t.rotate(i),t.scale(a/150,o/150),t.save(),t.translate(-6,29),Tt(t,156,"#060408ca",5),at(t,151,5,e.tint),Tt(t,152,en(t,e,-147,147));
  for(let l=0;l<49;l++){
    let c=ye*l/48,f=150*he(c),d=151*oe(c);
    Jt(t,f,d,f+9,d-29,l%3?5:3,"#0a0108b7"),l%3===0&&Jt(t,f,d,f+9,d-29,3,e.led)
  }
  t.restore(),Tt(t,152,"#07040b"),at(t,149,5.2,e.tint),at(t,148,2,e.light);
  let r=e.id==="chrome"||e.id==="lux";
  if(Tt(t,144,en(t,e,-157,153)),r||Tt(t,143,"#06040891"),e.id==="plasma")for(let l=0;l<96;l++){
    let c=l/96*ze;
    at(t,133,20,"hsl("+(270+76*he(4*c))+",100%,64%)",c,c+.05)
  }
  if(e.id==="lux")for(let l=0;l<32;l++){
    let c=l/32*ze,f=c+ye/32,d=f+ye/32;
    Jt(t,121*he(c),121*oe(c),143*he(f),143*oe(f),2,e.light),Jt(t,143*he(f),143*oe(f),121*he(d),121*oe(d),2,e.dark)
  }
  if(e.id==="venom")for(let l=0;l<32;l++)t.save(),t.rotate(l*ze/32),Jt(t,-7,122,6,141,12,e.led),t.restore();
  (e.id==="chrome"||e.id==="classic")&&(at(t,136,9,e.dark),at(t,136,3.8,e.led),at(t,128,2,e.light));
  for(let l=0;l<10;l++)at(t,120+l*2.7,.58,l%2?"#ffffff66":"#0008");
  Tt(t,120,"#070307"),at(t,121,3,e.led),at(t,118,2.1,e.light),t.restore()
}
function tn(t,e,n,s,a,o=0){
  t.save(),t.translate(n,s),t.scale(a,a),t.translate(0,.82),t.scale(1,.4),Tt(t,1.39,"#000a"),at(t,1.2,.14,e.led,-ye,.9),t.scale(1,2.5),W(t,-1,-1.7,2,1.7,en(t,e,-1,1)),t.translate(0,-1.7),t.scale(1,.43),Tt(t,1.05,e.light),Tt(t,.91,ae(t,-1,-1,1,1,e.dark,"#07070d",e.mid)),t.rotate(o),Jt(t,0,-.96,0,-.27,.25,e.led),t.restore()
}
function Bs(t,e,n,s,a,o){
  t.save(),t.translate(n,s),t.scale(a,o),t.transform(1,-.12,-.45,1,0,0),W(t,-50,-67,100,136,"#08050afb");
  for(let i=-4;i<=4;i++){
    let r=i===0?18:10;
    for(let l of[-1,1])W(t,l*37,i*14,-l*r,2,e.light)
  }
  W(t,-7,-61,14,122,e.dark),W(t,-3,0,6,61,e.led),W(t,-23,-10,46,34,"#040506"),W(t,-22,-12,44,28,ae(t,0,-12,0,16,e.light,e.mid,e.dark,e.light,e.face)),W(t,-20,0,40,4,e.led),t.restore()
}
function ta(t,e,n,s,a,o){
  t.save(),t.translate(n,s),o?t.transform(1,-.228,-.341,1,0,0):t.transform(1,0,-.75,1,0,0);
  let i=o?12.35:11.25,r=o?24:14,l=8*i+18;
  W(t,-12,-r-12,l,r+24,e.light+"80"),W(t,-11,-r-11,l-2,r+21,"#09050a");
  for(let f=0;f<8;f++)W(t,f*i,-r,8,r,e.tint+"65");
  let c=o?a?-69:-78:-49;
  for(let f=0;f<2;f++){
    let d=(o?51:33)+f*36,u=f?e.mid:e.led;
    W(t,d-3,c-1,35,24,"#09050a"),W(t,d,c+14,29,3,u),W(t,d,c,29,14,ae(t,0,c,0,c+16,e.light,u,e.dark)),Jt(t,d+2,c+2,d+27,c+2,1,e.light),f||pe(t,d+15,c+12,43,26,u,.66)
  }
  t.restore()
}
function Ms(t,e,n,s,a,o){
  t.save(),t.translate(n,s),t.rotate(Math.atan2(o-s,a-n));
  let i=Math.hypot(n-a,s-o);
  W(t,4,-3,i,12,"#000b"),W(t,0,-6,i,11,ae(t,0,-6,0,6,e.dark,e.light,e.face,e.dark,e.mid)),W(t,0,-4,i,1.6,e.light),W(t,i-65,-13,62,24,"#06040a"),W(t,i-65,-12,62,17,ae(t,i-65,-6,i,0,e.mid,e.light,e.face,e.dark)),W(t,i-37,-10,33,12,e.dark),W(t,i-12,-10,4,19,e.led),W(t,i-17,-10,2,19,e.led),t.restore()
}
var ea=[{top:480,width:391,height:379,shape:"M0 54 Q124 41 201 36 L297 17 L381 27 L115 369 Q37 351 0 319 Z",fader:[102,300,.97,.72]},{top:822,width:339,height:561,shape:"M0 118 L189 63 L302 23 L329 49 L56 559 L0 541 Z",fader:[67,470,.96,1.04]}],We=new Map;
function L0(t,e,n,s,a,o,i,r,l){
  let c=ea[+n],{top:f,width:d,height:u,shape:p,fader:S}=c,b=e.id+(s?"L":"R")+Number(n),[m,y,x,k,T,w,P]=a,[L,h]=o;
  if(!We.has(b)){
    let v=document.createElement("canvas");
    v.width=d,v.height=u;
    let K=v.getContext("2d"),B=new Path2D(n&&!s?"M0 112 Q132 34 315 31 L342 62 L56 559 L0 541 Z":p);
    vs(K,B,e,d,u),K.save(),K.clip(B),Bs(K,e,...S),K.translate(0,-f),ta(K,e,w,P,s,n),K.restore(),K.translate(0,-f),ks(K,e,m,y,x,k,T);
    for(let C=0;C<4;C++){
      let E=n?(s?205:232)+C*29:260+C*32,A=n?868-C*4:515-C*3;
      tn(K,e,E,A,10,.65-C*.54)
    }
    let $=n?[253,903]:[306,537];
    tn(K,e,...$,15,-.38),s&&Ms(K,e,...$,...n?[105,1080]:[158,641]),tn(K,e,L,h-(n?9:6),5.2),We.size>=4&&We.clear(),We.set(b,v)
  }
  t.drawImage(We.get(b),0,f),t.save(),t.translate(m,y),t.rotate(T),t.scale(x,k);
  let g=1.44+i*.91;
  t.globalAlpha=.24+.62*r,at(t,1,.047,e.led,g-.84,g+.84),at(t,.98,.029,e.light,g-.26,g+.26),l||(pe(t,he(g),oe(g),.52,.38,e.tint,.45+.37*r),pe(t,he(g),oe(g),.34,.04,e.led,.4+.5*r)),t.restore()
}
var M0=new Map;
function na(t){
  let e=document.createElement("canvas");
  e.width=440,e.height=260;
  let n=e.getContext("2d");
  W(n,0,0,440,260,ae(n,0,0,0,260,"#130d15",t.dark,"#040304")),n.save(),n.translate(0,-6),n.transform(1,-.055,.083,1,0,0);
  let s=new Path2D("M-25 73L375 14L449 58L449 216L46 323L-25 250Z");
  n.save(),n.translate(0,23),n.fillStyle=en(n,t,106,444),n.fill(s),n.fillStyle="#040305a8",n.fill(s),n.translate(0,-13),n.lineWidth=5,n.strokeStyle="#09060c",n.stroke(s),n.lineWidth=1.8,n.strokeStyle=t.led,n.stroke(s),n.restore(),vs(n,s,t,480,330);
  for(let o=0;o<5;o++)for(let i=0;i<2;i++)tn(n,t,249+o*27+i*15,49-o*4+i*27,9.3,.16*o+.8*i);
  n.save(),n.translate(323,104),n.transform(.91,-.23,.57,.6,0,0),W(n,-2,0,99,44,"#0b070a");
  for(let o=0;o<9;o++)for(let i=0;i<6;i++)W(n,3+10*o,6+5*i,7,3,i<o%4?t.dark:t.led);
  n.restore(),Bs(n,t,363,192,.87,.7),n.restore(),ks(n,t,158,126,161,92,-.155),n.save(),n.translate(155,113),n.rotate(-.155),n.scale(1,.558),Tt(n,125,"#060408");
  for(let o=0;o<55;o++){
    let i=49+o*1.35;
    at(n,i,o%8?.56:1.55,o%8?"#93838a50":"#a9818142");
    let r=o*241%17;
    for(let l of[0,ye]){
      let c=l+1.12+r*.0025;
      at(n,i,.89,"#ddd7e94a",c-.28,c+.25),at(n,i,1.3,"#fffae497",c-.04,c+.075),at(n,i,.86,t.led+"7f",c+.93,c+1.18)
    }
  }
  for(let o of[-.89,2.25])at(n,88,68,t.led+"24",o-.14,o+.14),at(n,88,68,t.tint+"29",o-.03,o+.06);
  at(n,122,1,t.light),at(n,125,2.92,t.led),Tt(n,47,ae(n,-30,-16,42,37,t.led,t.tint,t.dark)),at(n,43,1,t.dark),at(n,39,1,t.dark),n.fillStyle="#190c14",n.fill(new Path2D("M-4 -34L-24 7H-5L-9 37L24 -12H4L18 -34Z")),Tt(n,7,"#110809"),W(n,-3,-23,6,24,en(n,t,-3,3)),Tt(n,3,t.light,-23),n.restore();
  let a=[292,49];
  return tn(n,t,...a,16),Ms(n,t,...a,251,170),e
}
function C0(t,e="classic",n=0){
  let s=x0(e);
  M0.has(s.id)||M0.set(s.id,na(s)),t.save(),t.scale(t.canvas.width/440,t.canvas.height/260),t.drawImage(M0.get(s.id),0,0);
  let a=oe(n*1.25),o=175+a*116,i=125-.15*(o-158)+92*Math.sqrt(1-a*a*.52);
  pe(t,o,i,72,48,s.tint,.84),pe(t,o,i,91,5,s.light,.95),pe(t,287,47,57,38,s.led,.7),pe(t,381+a*24,103,54,24,s.tint,.52),pe(t,149,101,32,12,s.light,.75);
  let r=t.createRadialGradient(215,130,80,219,129,266);
  r.addColorStop(0,"#0000"),r.addColorStop(1,"#080208b9"),W(t,0,0,440,260,r),t.restore()
}
var sa=[[58,1024,201,101,-.462,32,1236],[82,1009,198,90,-.586,28,1230]],oa=[[134,599,163,70,-.242,76,746],[130,596,169,73,-.238,74,746]],E0=[[75,991,147,68,109,-.53,"M96 1069 L151 1015 L245 904 L259 904 L171 1028 L171 1038 L117 1103 L96 1097 Z"],[90,981,151,54,105,-.55]],H0=[[130,573,133,41,79,-.218,"M149 632 L204 600 L299 532 L309 538 L220 608 L220 617 L164 660 L149 653 Z"],[131,571,135,41,79,-.218]],T0=new Map;
function Cs(t,e){
  if(!T0.has(t)){
    let[n,s,,,,,a]=t,o=new Path2D(a??"");
    o.rect(-130,s-180,480,360),o.moveTo(n-5,s),o.lineTo(n-6,s-(e?17:13)),o.lineTo(n+4,s-(e?20:15)),o.lineTo(n+7,s),o.closePath(),T0.set(t,o)
  }
  return T0.get(t)
}
function xs(t,e,n,s,a,o,i){
  let r=(n?E0:H0)[s?0:1],[l,c,f,d,u,p]=r;
  t.save(),t.clip(Cs(r,n),"evenodd"),t.translate(l,c),t.rotate(p),t.scale(s?f:-f,u),ut(t,1,Math.PI/2,Math.PI/2,.075,"#0f0303"),ut(t,1,Math.PI/2,Math.PI/2,.037,i?.led??"#fa4631"),t.globalAlpha=.9;
  for(let S=0;S<2;S++)t.save(),S&&t.scale(1,d/u),t.beginPath(),t.rect(-1,S?-1:-.01,2,1.01),t.clip(),t.rotate(a*Math.PI/2+(s?0:1.65)),t.drawImage(e,-1,-1,2,2),t.restore();
  t.globalAlpha=.22+o*.44,ut(t,.984,1.38,1.35,.03,i?.light??"#ffdccf"),ut(t,.3,1.47,1.16,.015,"#fff3df"),t.restore()
}
function ut(t,e,n,s,a,o){
  t.beginPath(),t.arc(0,0,e,n-s,n+s),t.strokeStyle=o,t.lineWidth=a,t.stroke()
}
var K0;
function aa(){
  let t=document.createElement("canvas");
  t.width=120,t.height=144;
  let e=t.getContext("2d");
  e.translate(60,72),e.scale(60,72);
  let n=e.createRadialGradient(0,0,0,0,0,1);
  n.addColorStop(0,"#fff8ec"),n.addColorStop(.25,"#ffbdb2ab"),n.addColorStop(.58,"#ff735642"),n.addColorStop(1,"#ff4a2000"),e.fillStyle=n,e.fillRect(-1,-1,2,2),e.globalCompositeOperation="source-atop",e.translate(0,-2.48);
  for(let s=0;s<17;s++)ut(e,1.48+.121*s,Math.PI/2,.65,.038,"#4909007a"),ut(e,1.51+.121*s,Math.PI/2,.65,s%3?.02:.057,"#fffbdd");
  return t
}
function ia(t,e,n,s,a,o,i,color){
  let[r,l,c,f,d]=e,led=color?.led||"#ff221c",light=color?.light||"#fff4ea",tint=color?.tint||"#ff5337";
  t.save(),t.translate(r,l),t.rotate(d),t.scale(c,f);
  let p=1.39+.45*((n?1:-1)*a.sway)+.18*Math.sin(1.47*s),S=.18+.22*a.heat+o*.6;
  i||(K0??=aa(),t.save(),t.rotate(p-Math.PI/2),t.globalAlpha=S,t.drawImage(K0,-.21,.43,.42,.56),t.rotate(Math.PI),t.drawImage(K0,-.18,.51,.36,.44),t.restore());
  t.globalAlpha=.5+o*.45,ut(t,.993,p-.42,.72,.08,led),ut(t,.993,p-.42,.28,.024,light);
  t.globalAlpha=.62+o*.3,ut(t,.62,p,.85,.011,"#fff"),ut(t,.48,p+.55,.6,.018,tint),t.restore()
}
var{PI:ra,sin:nn,cos:Jn,max:Ls}=Math,Vt;
function la(){
  function t(i,r){
    let l=document.createElement("canvas");
    l.width=i,l.height=r;
    let c=l.getContext("2d");
    return c.translate(i/2,r/2),c.scale(i/2,r/2),c
  }
  function e(i,r){
    let l=t(112,112),c=l.createRadialGradient(0,0,0,0,0,1);
    return c.addColorStop(0,i),c.addColorStop(.07,i),c.addColorStop(.27,r+"a7"),c.addColorStop(.54,r+"35"),c.addColorStop(1,r+"00"),l.fillStyle=c,l.fillRect(-1,-1,2,2),l.canvas
  }
  let n=t(288,288);
  for(let i of[0,ra]){
    let r=n;
    r.save(),r.rotate(i);
    for(let l=0;l<78;l++){
      let c=.198+l*.0102,f=l%6===0?"#fffde4":"#ffebd9",d=.74+.24*Jn(l*2.15);
      r.globalAlpha=d,ut(r,c,0,.048,.009,f),r.globalAlpha=d*.36,ut(r,c,.06,.12,.011,"#ff815e"),r.globalAlpha=d*.68,ut(r,c,-.064,.024,.009,"#b4d7ff"),r.globalAlpha=d*.29,ut(r,c,-.111,.028,.008,"#657cfa"),r.globalAlpha=.12*d,ut(r,c,0,.38,.012,"#faada8"),r.globalAlpha=.64*d,ut(r,c,.143,.016,.009,"#ff5e3a")
    }
    r.restore()
  }
  let s=e("#fffaed","#ff8563"),a=e("#ff5133","#ff1004"),o=t(128,208);
  o.drawImage(a,-1,-1,2,2),o.globalCompositeOperation="source-atop";
  for(let i=0;i<208;i++)o.fillStyle=i%4?"#53040355":"#fbe7daa9",o.globalAlpha=.12+.8*nn(i*12511)**8,o.fillRect(-1,i/104-1,2,.009);
  return{white:s,red:a,metal:o.canvas,diffraction:n.canvas}
}
function dt(t,e,n,s,a,o,i){
  i<.012||(t.globalAlpha=R(i),t.drawImage(e,n-a,s-o,a*2,o*2))
}
function sn(t,e,n,s,a){
  let{white:o,red:i}=Vt;
  dt(t,i,e,n,s*1.6,s*1.4,a*.46),dt(t,o,e,n,s*.8,s*.7,a),dt(t,o,e,n,s*2.24,2.1,a)
}
function ca(t,e,n,s,a,o){
  let i=(e?E0:H0)[n?0:1],[r,l,c,f,d,u]=i,p=1.03+.77*s,{diffraction:S}=Vt;
  t.save(),t.clip(Cs(i,e),"evenodd"),t.translate(r,l),t.rotate(u),t.scale(c,d);
  for(let b=0;b<2;b++)t.save(),b&&t.scale(1,f/d),t.beginPath(),t.rect(-1,b?-1:0,2,1),t.clip(),t.rotate(p),dt(t,S,0,0,1,1,.32+.44*a+.21*o),t.rotate(1.05),dt(t,S,0,0,.97,.97,.11+.22*o),t.restore();
  if(t.restore(),sn(t,r,l-(e?17:13),18,a*.85),n){
    let b=.5+.46*s,m=e?106:164,y=e?1076:633,x=e?144:142,k=e?-170:-97;
    t.save(),t.translate(m,y),t.rotate(Math.atan2(k,x));
    let T=Math.hypot(x,k)*b;
    dt(t,Vt.white,T,0,59,9,.78*a),sn(t,T,0,25,.45+.6*o),t.restore()
  }
}
var fa=[[[62,62,395,39,58,.15],[86,85,305,24,24,.23],[108,101,245,21,21,-.37]],[[44,17,680,33,78,.111],[72,46,566,24,29,.19],[94,70,490,15,21,.14]]];
function da(t,e,n,s,a,o,i){
  let r=fa[+e];
  for(let f=0;f<(i?1:r.length);f++){
    let[d,u,p,S,b,m]=r[f],y=f?o:a;
    t.save(),t.translate(n?d:u,p),t.rotate(m),t.scale(S,b);
    let x=1+y*.084,k=1.34+.84*s;
    t.globalAlpha=.27+.68*y,ut(t,x,k,1.52,.053,"#fc1c0d"),ut(t,x,-k,.61,.038,"#ff7461"),ut(t,x,k,.24,.029,"#ffdfb4"),i||(dt(t,Vt.red,Jn(k),nn(k),1.68,1.34,.21+.79*y),dt(t,Vt.white,Jn(k),nn(k),.28,.22,.21+.68*y)),f===0&&(t.globalAlpha=.18+.5*y,ut(t,.33+.17*y,k,1,.05,"#fa7059"),i||dt(t,Vt.red,0,0,2,1.82,.38*y)),t.restore()
  }
  if(i)return;
  let l=e?n?131:111:149,c=e?480:236;
  sn(t,l,c,e?45:53,.17+.74*o),dt(t,Vt.red,l,c,110,160,.12+.46*a)
}
function ua(t,e,n,s,a,o){
  let{white:i,metal:r}=Vt,l=s*1.35+1.5;
  for(let y=0;y<4;y++){
    let x=e?n?205+33*y:235+29*y:n?262+32*y:268+30*y,k=e?n?y===0?873:859-y*3:866-y*6:512-y*4,T=1/(1+4*(l-y)**2);
    dt(t,i,x,k,23,4,.2+T*o),dt(t,r,x+s*6,k+9,9,24,.18+T*a),T>.26&&sn(t,x,k,19,T*(o*.71+.19))
  }
  let c=e?73:111,f=e?n?1271:1284:779;
  dt(t,r,c,f,43,91,.58*a),sn(t,c+s*18,f-5,24,.11+.79*o);
  let d=e?274:350,u=e?972:550,p=e?-193:-228,S=e?350:286;
  t.save(),t.translate(d,u),t.rotate(Math.atan2(S,p));
  let b=(.52+.4*s)*Math.hypot(p,S);
  dt(t,r,b,0,172,26,.42+.45*a),dt(t,i,b,0,104,4,.41+.45*o),t.restore();
  let m=e?226+46*s:354+82*s;
  dt(t,r,m,e?1178:686,e?47:65,e?212:153,.18+a*.38),dt(t,r,m,e?1178:686,8,e?114:95,o*.32)
}
function ha(t,e,n,s,a){
  t.save(),e?t.transform(84,-15,23,79,91,757):t.transform(90,-6,18,68,122,417);
  let o=n/8%1;
  t.globalAlpha=.5+.44*s,t.fillStyle="#fff1db",t.fillRect(o,.04,.026,.89),t.fillStyle="#ff341d",t.globalAlpha=.28,t.fillRect(0,.04,o,.89),t.beginPath(),t.rect(0,0,1,1),t.clip(),t.translate(.5+a*.6,.5),t.rotate(.53),dt(t,Vt.white,0,0,.24,1.7,.16+.27*s),dt(t,Vt.white,.097,0,.035,1.65,.18+.21*s),t.restore()
}
function Ts(t,e,n,s,a,o,i="classic"){
  let r=x0(i),l=r.id!=="classic"?r:null;
  if(!s&&!o&&!l)return;
  let{w:c,h:f,tall:d}=e,u=d?R(.2226*f,.3*c,.49*c):R(.7111*f,.29*c,.52*c),p=(c-u)/(.6*(d?941:1672)),S=f/(d?1672:941),b=s?.audio??{},{low:m=0,mid:y=0,high:x=0,punch:k=0,pulse:T=0,level:w=0,pan:P=0}=b,L=1-.87*(s?.dim??0),h=s?s.director.reflection*.62+s.impact+.3*s.jump+.14*s.clap+.32*w+.37*k:0;
  !a&&s&&(Vt??=la());
  for(let g=0;g<2;g++){
    let v=g===0,K=(d?sa:oa)[g],[B,$,,,,C,E]=K;
    t.save(),t.translate(v?0:c,0),t.scale(v?p:-p,S);
    let A=(d?E0:H0)[g];
    if(!s){
      l&&L0(t,l,d,v,K,A,0,.24,a),o&&xs(t,o,d,v,0,0,r),t.restore();
      continue
    }
    let Z=v?Math.max(s.kick,s.bass):Math.max(s.clap,s.keys),M=R(Z*.81+h+.17*T)*L,V=R(.17+x*.46+s.clap*.37+s.impact+.35*M)*L,J=(v?1:-1)*(.59*P+.21*s.sway)+.2*nn(n*1.22+g*.68),N=R(m*.5+k*.68+s.kick*.5+s.impact)*L;
    l&&L0(t,l,d,v,K,A,J,M,a),o&&xs(t,o,d,v,n+(v&&studioIntro?ve((studioIntro.time-6.1)/.55)*(1-ve((studioIntro.time-8.1)/.65))*.37*Math.sin((studioIntro.time-6.6)*4):0),M,r),t.globalCompositeOperation="screen",t.globalAlpha=.24+.5*M;
    let X=t.createRadialGradient(B,$,0,B,$,245);
    if(X.addColorStop(0,r.tint+"96"),X.addColorStop(.66,r.led+"90"),X.addColorStop(1,r.tint+"00"),t.fillStyle=X,t.fillRect(B-245,$-245,490,490),l||ia(t,K,v,n,s,M,a,r),da(t,d,v,J,N,V,a),!a)ca(t,d,v,J,M,V),ua(t,d,v,J,M,V),v&&n>=0&&ha(t,d,n,M,J);else{
      let j=B+74*Jn(1.11+J),D=$+29*nn(1.11+J),st=t.createRadialGradient(j,D,0,j,D,49);
      st.addColorStop(0,"#fff6dc"),st.addColorStop(.33,r.light+"aa"),st.addColorStop(1,r.tint+"00"),t.globalAlpha=.28+.48*V,t.fillStyle=st,t.fillRect(j-49,D-49,98,98)
    }
    t.translate(C,E),d?t.transform(1,-.228,-.341,1,0,0):t.transform(1,0,-.75,1,0,0),t.globalAlpha=.9,t.fillStyle=r.led;
    let q=Math.round(8*R(.43*M+.61*(v?Ls(m,k):Ls(y,x))+.17*s.heat));
    for(let j=0;j<q;j++)t.fillRect(j*(d?12.35:11.25),d?-25:-14,8,d?24:14);
    t.restore()
  }
}
var{PI:Xn,sin:Ks,cos:Qn}=Math,Fn=["#495269","#fdf9f7","#454254","#ccd9ee","#fff","#737e92","#282030","#d2e7fa"],ie=["#76330c","#ffc64a","#8f4706","#ffd265","#fff3b3","#ec9c15","#6b2706","#ffbc40"],pa=["#131121","#696479","#16131b","#423949","#9c8b87","#371d24","#030107","#58414b"];
function me(t,e,n,s=.33){
  let a=t.createLinearGradient(-n,-n*s,n,n*s),o=[0,.17,.22,.38,.42,.55,.72,1];
  return e.forEach((i,r)=>a.addColorStop(o[r],i)),a
}
function G(t,e,n,s,a=1){
  typeof e=="string"&&(e=new Path2D(e)),n&&(t.fillStyle=n,t.fill(e)),s&&(t.strokeStyle=s,t.lineWidth=a,t.stroke(e))
}
function Gt(t,e,n,s,a,o,i=1){
  let r=new Path2D;
  r.arc(e,n,s,0,Xn*2),G(t,r,a,o,i)
}
function Qt(t,e,n,s,a,o){
  G(t,"M-41 "+(e+12)+" Q-3 "+(e-12)+" 43 "+(e+12)+" v"+n+" Q-3 "+(e+n-12)+" -41 "+(e+n+12)+"Z",s,a,o)
}
function on(t,e,n,s,a){
  Gt(t,e,n,s,a[0],"#160911",.9),Gt(t,e,n,s*.8,a[2]),Gt(t,e-.15*s,n-.1*s,s*.56,a[7]),Gt(t,e-.38*s,n-.42*s,s*.3,"white")
}
function ma(t,e){
  t.save(),t.translate(-119,107),t.rotate(.61);
  let n=me(t,pa,38);
  if(e==="chain"){
    let s=me(t,Fn,13,-.54),a=me(t,[...Fn].reverse(),9,.62);
    for(let o=-2;o<=2;o++){
      let i=16*o;
      t.save(),t.translate(i,.007*i*i-3),t.rotate(.014*i-.5);
      let r="M-6 -7 H6 C16 -7 16 7 6 7 H-6 C-16 7 -16 -7 -6 -7 Z";
      G(t,r,"#240c16b2","#110611",10.4),G(t,r,null,"#524057",8.4),G(t,r,null,s,6),G(t,r,null,a,2),o>-2&&(G(t,"M-12 -4 L-6 -8",null,"#211622",8),G(t,"M-12 -4 L-6 -8",null,s,6),G(t,"M-13 -6 L-8 -9",null,"#edf5ff",1.8)),G(t,"M-4 5 L5 5",null,"#fffefa",1),t.restore()
    }
  }else if(e==="pulse"){
    Qt(t,-18,27,"#0b0c1a","#020713",2.4),Qt(t,-14,19,n),Qt(t,-14,1.8,"#2bfaff"),Qt(t,3,1.8,"#2bfaff"),Qt(t,-10,11,"#021424","#037497",1);
    for(let s=-7;s<=7;s++){
      let a=s*5,o=3+6*Math.abs(Qn(s*.94)*(1-s*s*.011));
      t.fillStyle=s%3?"#22e2ff":"#bcffff",t.fillRect(a-1.6,a*a*.007-4.5-o*.5,3.2,o)
    }
  }else if(e==="ink"){
    Qt(t,-13,22,"#100c12","#1c0307",1.8),Qt(t,-13,1.4,n),Qt(t,7,1.4,n);
    for(let s=-2;s<=2;s++){
      let a=s*16;
      t.save(),t.translate(a,a*a*.007-2),t.rotate(a*.014),G(t,"M-6 -6 H6 V6 H-6 Z","#24141e","#080306",1),G(t,"M-6 -6 H6 L0 -1 Z","#fcf6e8"),G(t,"M-6 -6 L0 -1 L-6 6Z","#a39da7"),G(t,"M-6 6 L0 -1 L6 6Z","#482c3a"),G(t,"M6 -6 L0 -1 L6 6Z","#76758a"),t.restore()
    }
  }else{
    let s=me(t,ie,37);
    Qt(t,-19,26,"#492103","#190914",1.5),Qt(t,-18,24,s),Qt(t,-12,12,me(t,ie,26,-.77),"#742804",1.1);
    for(let a=-4;a<=4;a++){
      let o=8.5*a;
      t.save(),t.translate(o,o*o*.007-6),t.rotate(o*.014),G(t,"M0 -12 V-6 H-2 V6 H0 V12",null,"#3b1107",1.8),G(t,"M1 -12 V-6 H-1 V6 H1 V12",null,"#ffec9e",1),t.restore()
    }
    if(e==="rolexgold")ga(t);else for(let a=-4;a<=4;a++){
      let o=8.5*a;
      on(t,o,o*o*.007-5,3.8,Fn)
    }
  }
  t.restore()
}
function ga(t){
  t.save(),t.translate(0,-7);
  let e=me(t,ie,24,-.62),n=me(t,[...ie].reverse(),21,.96);
  G(t,"M-19 -15 L-13 -24 H13 L19 -15 V15 L13 24 H-13 L-19 15Z",e,"#391502",2),G(t,"M20 -4 H27 V4 H20Z",e,"#351402",1.3);
  for(let a of[-7,7])on(t,22,a,2.4,ie);
  Gt(t,0,2,23.5,"#682600","#1b0806",2),Gt(t,0,0,23,e,"#ffd965",1.2);
  for(let a=0;a<48;a++)t.rotate(Xn/24),t.fillStyle=a%2?"#fff39c":"#783508",t.fillRect(0,-22.3,1.35,2.9);
  Gt(t,0,0,19.5,n);
  let s=t.createLinearGradient(-10,-15,6,16);
  s.addColorStop(0,"#1d130d"),s.addColorStop(.31,"#614426"),s.addColorStop(.34,"#33201a"),s.addColorStop(.54,"#22191b"),s.addColorStop(1,"#08050b"),Gt(t,0,0,17.4,s,"#361607");
  for(let a=0;a<12;a++)t.rotate(Xn/6),t.fillStyle=a%3===2?"#fffdd0":"#ffb93d",t.fillRect(-1,-16.2,2,a%3===2?4:2.6);
  for(let a of[-6.4,6.4])Gt(t,a,4,3.4,"#29140c","#c59145",.76),G(t,"M"+a+" 4 l-1.7 -1.6",null,"#fff1c9",.8);
  G(t,"M-8 -5 L0 0 L11 -7",null,"#ffdc76",2.4),G(t,"M-3 -5 L7 12",null,"#ff3817",.96),on(t,0,0,2,ie),t.restore()
}
function Vn(t,e,n,s,a,o,i){
  t.save(),t.translate(e,n),t.rotate(s),t.scale(a/12,o/8),G(t,"M-12 0 Q-3 -7 12 0 L12 8 Q0 2 -12 8Z",me(t,i,11),"#320d0c",1),G(t,"M-10 1 Q0 -4 10 1",null,i[4],1.2),G(t,"M-11 5 Q0 0 11 5",null,i[2],.85),t.restore()
}
function ba(t,e,n){
  let s=e==="pulse",a=e==="ink",o=e==="chain"?Fn:ie,i=s?"#85fcff":"#17090f";
  if(n==="wrist")return ma(t,e);
  if(n==="index")s||a?(G(t,"M-54 32 L-20 13 L-38 30 L-29 28 L-57 50 L-43 34 L-52 36Z",i),G(t,"M-52 33 L-47 40 L-37 47 M-58 38 L-51 45 L-43 50",null,s?"#00badb":"#1c0609",2.6)):(Vn(t,-42,33,.88,16,e==="chain"?10:8,o),e==="chain"&&on(t,-43,35,4.7,o));else if(n==="thumb")s||a?G(t,"M-25 81 L-20 85 L-8 92 M-32 84 L-24 91 L-14 97",null,i,3.5):Vn(t,-18,85,.76,12.5,6.7,o);else if(a)G(t,"M-130 84 L-98 59 L-104 78 L-70 58 L-77 83 L-54 69 L-85 112 L-80 95 L-105 113 L-91 84 L-123 101 L-110 74 Z",i),G(t,"M-129 77 L-112 56 L-110 69 M-110 70 L-93 45 L-95 61 M-92 59 L-72 34 L-77 50Z",i),G(t,"M-107 107 L-76 70 M-129 82 L-110 65 M-100 75 L-70 55",null,"#db1a14",1.8);else if(s){
    let r="M-126 94 L-107 78 L-97 81 L-83 72 L-81 57 L-72 49 M-113 103 L-95 88 L-84 91 L-66 78 L-64 66 M-135 85 L-122 71 L-111 73 L-93 57";
    G(t,r,null,"#152130",5.8),G(t,r,null,"#02deff",2.6);
    for(let[l,c]of[[-72,49],[-93,57],[-64,66],[-107,78],[-84,91]])Gt(t,l,c,2.6,"#ebffff","#0feaff",1)
  }else Vn(t,-97,47,.54,10,7,o),Vn(t,-74,41,.37,11,7.3,o),o===ie&&on(t,-75,42,4.2,ie)
}
var R0=new Map,Sa=new Set(["chain","pulse","ink","rolexgold","gilt"]),$a={wrist:[-175,56,115,117],hand:[-147,28,102,90],index:[-68,7,56,56],thumb:[-42,66,45,43]};
function Ia(t,e){
  let n=t+e;
  if(!R0.has(n)){
    let[s,a,o,i]=$a[e],r=document.createElement("canvas");
    r.width=o*3,r.height=i*3;
    let l=r.getContext("2d");
    l.scale(3,3),l.translate(-s,-a),ba(l,t,e),R0.set(n,[r,s,a,o,i])
  }
  return R0.get(n)
}
function P0(t,e,n,s,a){
  t.save(),t.translate(e,n),t.scale(s,s),t.globalCompositeOperation="lighter",G(t,"M-1 0 L-.09 -.09 L0 -.66 L.09 -.09 L1 0 L.09 .09 L0 .66 L-.09 .09Z",a?"#aaffff":"#fff4d7"),t.restore()
}
function an(t,e,n,s,a){
  if(!Sa.has(e))return;
  if(t.drawImage(...Ia(e,n)),n!=="wrist"){
    if(n==="index"&&e!=="ink"){
      let r=a*(.5+.5*Qn(s*4))**3;
      r>.08&&(t.save(),t.globalAlpha=r,P0(t,-45,31,9,e==="pulse"),t.restore())
    }
    return
  }
  let o=e==="pulse";
  t.save(),t.translate(-119,107),t.rotate(.61);
  let i=Ks(s*2);
  if(o){
    let r=35*i,l=r*r*.007-4;
    t.globalCompositeOperation="lighter",t.globalAlpha=.5+.5*a;
    let c=t.createRadialGradient(r,l,0,r,l,19+a*25);
    c.addColorStop(0,"#8effff"),c.addColorStop(.25,"#00dbff96"),c.addColorStop(1,"#00cbff00"),t.fillStyle=c,t.fillRect(r-44,l-44,88,88),P0(t,r,l,9+8*a,!0)
  }else{
    let r=e==="rolexgold",l=r?20*Qn(s*1.6):32*i,c=r?-7+20*Ks(s*1.6):.007*l*l-8;
    t.globalAlpha=.24+.6*a+.16*Qn(s*4),r&&(t.save(),t.beginPath(),t.arc(0,-7,17,0,Xn*2),t.clip(),t.translate(i*23,-7),t.rotate(.52),t.fillStyle="#fff9dc52",t.fillRect(-5,-28,6,56),t.fillRect(4,-28,1.3,56),t.restore()),P0(t,l,c,6+7*a)
  }
  t.restore()
}
function rn(t){
  return t.map(([e,n])=>{
    let[s,a,o]=e.match(/../g).map(r=>parseInt(r,16));
    return[Array.from({length:16},(r,l)=>{
      let c=l/15,f=Math.min(255,s+Math.round((s*.53+18)*c)),d=(s/255)**2*c;
      return"rgb("+f+","+Math.round(a+112*d)+","+Math.round(o+90*d)+")"
    }),new Path2D("M"+n+"Z")]
  })
}
function ya(){
  let t=rn([["0f0509","-176 101 -140 82 -88 120 -77 145 -100 186 -266 428 -522 348"],["180509","-176 101 -145 108 -196 171 -522 348"],["340709","-176 101 -128 110 -189 118"],["590609","-192 110 -134 99 -151 111 -220 132"],["240306","-113 128 -89 148 -125 162 -257 352"],["210406","-155 119 -122 123 -198 145"],["080307","-98 128 -80 150 -138 232 -166 236"],["420204","-182 117 -161 108 -187 131 -318 213"],["c41011","-174 105 -151 103 -181 125 -202 126"],["81060a","-181 125 -202 126 -358 240 -319 217"],["a90309","-146 111 -131 120 -157 141 -182 140"],["650307","-157 141 -182 140 -318 272 -281 250"],["280406","-171 142 -193 170 -125 162"],["120208","-155 168 -165 179 -216 178 -186 173"]]),e=rn([["790909","-153 102 -146 74 -121 49 -104 46 -96 36 -82 34 -73 26 -49 27 -33 42 -44 76 -39 106 -54 128 -98 145"],["aa1011","-146 74 -121 49 -104 46 -124 88 -149 99"],["cf1a17","-146 74 -121 49 -116 60 -126 79"],["eb2921","-121 49 -104 46 -114 66"],["fb3223","-121 49 -104 46 -111 51 -126 54"],["ed251a","-146 74 -121 49 -124 56"],["8c0c0d","-104 46 -114 66 -136 82 -125 76"],["d71b17","-123 73 -96 36 -82 34 -94 64 -114 83"],["f22b22","-96 36 -82 34 -91 51 -107 55"],["ff432d","-96 36 -82 34 -90 39 -102 43"],["ab0e0e","-82 34 -90 63 -110 72 -91 51"],["c21312","-89 43 -73 26 -53 25 -63 58 -103 69"],["f52a21","-73 26 -53 25 -61 45 -82 44"],["ff4931","-73 26 -53 25 -58 28 -78 32"],["df1814","-95 58 -73 26 -82 44"],["9b0c0a","-82 44 -62 44 -97 69"],["b91714","-148 89 -124 70 -96 58 -63 43 -44 51 -45 83 -78 121 -104 131 -144 108"],["bd100f","-124 70 -96 58 -129 99 -148 89"],["9c0c0e","-148 89 -129 99 -142 80"],["db1411","-96 58 -63 43 -83 84 -129 99"],["ce1512","-96 58 -118 85 -79 62"],["c31011","-63 43 -44 51 -83 84"],["a40c0b","-44 51 -45 83 -70 104 -83 84"],["8c0a08","-63 68 -45 51 -39 85 -70 109"],["740807","-61 83 -42 72 -36 94 -59 112"],["ba1311","-129 99 -83 84 -84 121 -113 133"],["a3100e","-111 118 -83 84 -70 104 -84 121"],["750506","-104 131 -70 104 -44 92 -44 120 -80 138"],["600403","-55 108 -39 78 -53 72 -75 117"]]),n=rn([["990c0b","-76 47 -52 23 -20 6 -6 0 3 3 6 13 0 23 -16 39 -33 57 -45 80 -62 66"],["f92e24","-76 47 -52 23 -35 29 -41 42"],["e5231d","-52 23 -20 6 -26 18 -35 29"],["ff4535","-20 6 -6 0 3 3 -8 12 -26 18"],["ff6e58","-12 3 -6 0 2 3 -4 5"],["e31a15","-26 18 -8 12 -18 27 -39 35"],["be1110","-8 12 3 3 6 13 -15 30"],["880708","-15 30 6 13 0 23 -16 39"],["a00b0a","-15 30 0 23 -33 57 -44 60"],["c2110f","-35 29 -8 12 -15 30 -48 60 -62 63"],["d71d19","-76 47 -35 29 -48 60 -65 68"],["b7100f","-48 60 -33 57 -45 80 -61 63"]]),s=rn([["690608","-67 103 -47 86 -36 84 -23 77 -11 65 1 61 10 67 11 76 1 90 -22 111 -46 126 -77 132"],["8c0b09","-73 107 -41 81 -35 92 -60 119"],["a90f0c","-64 102 -27 80 -8 81 -36 108 -67 120"],["d01b17","-56 94 -31 80 -17 77 -41 100"],["a7140f","-31 80 -11 65 -1 76 -17 91"],["ed251b","-11 65 1 61 10 67 -1 76"],["b6110d","-31 80 -11 65 -1 76"],["920907","-1 76 10 67 11 76 1 90 -24 104"],["850707","-17 91 -1 76 -23 105 -63 120 -40 102"],["550606","-23 105 1 90 -22 111 -46 126 -76 130 -64 117"],["e02212","-11 65 1 61 -19 78 -25 79"]]),a=rn([["100407","-186 110 -159 89 -136 86 -112 101 -84 127 -78 145 -90 164 -135 124 -155 113"],["380307","-180 106 -159 89 -136 86 -159 94"],["1a0808","-157 95 -136 86 -125 109 -112 138 -145 117"],["270609","-136 86 -112 101 -84 127 -78 145 -91 138"],["f60f11","-166 94 -155 89 -140 87 -149 99 -173 103"],["ab060b","-149 99 -140 87 -112 101 -122 106"],["db070d","-158 108 -143 100 -128 103 -137 114 -149 121"],["82000a","-128 103 -105 123 -137 114"],["8a0908","-112 101 -84 127 -78 145 -90 127"]]);
  return{sleeve:t,hand:e,indexFinger:n,thumb:s,cuff:a}
}
var Es;
function ln(t,e,n){
  for(let[s,a]of e)t.fillStyle=s[n],t.fill(a)
}
var Hs=new WeakMap;
function va(t,e,n,s,a,o=.65){
  let timeGap=s-t.time,{outer:i,inner:r,home:l}=t,c=Math.max(e[i],e[r],n[i]||n[r]?1:0);
  t.velocity??=0,t.time??=s,t.lastPressure??=.65;
  if((a||timeGap<0||timeGap>450)&&(t.at=t.to=l,t.velocity=0,t.pressed=-1/0),c>0&&!a){
    let d=n[r]===n[i]?e[r]>e[i]:n[r];
    t.to=d?1.47:.58,t.pressed=s,t.lastPressure=o
  }else s-t.pressed>460&&(t.to=l);
  let dt=Math.min(.034,Math.max(.008,(s-t.time)/1000||.016));
  if(a){
    t.at=t.to=l,t.velocity=0
  }else{
    let pressure=Math.min(1,Math.max(.25,o));
    let springTarget=t.to+(t.to>l?.08*(pressure-.65):0);
    let force=(springTarget-t.at)*82-t.velocity*(14-pressure*2);
    t.velocity+=force*dt;t.at+=t.velocity*dt;
  }
  t.time=s;
  return a?0:Math.min(1,c*1.8)
}
function Rs(t,e,n,s,a,o,i=null,r="bare",pressure=null){
  let l=Hs.get(e);
  l||(l=[{outer:0,inner:1,home:1.48,time:-1/0},{outer:3,inner:2,home:.69,time:-1/0}],Hs.set(e,l));
  let c=e.padWidth/4,f=e.h-e.padTop-e.padHeight*.77,d=Math.min(c/134,f/112),u=Math.min(d,f/(r==="bare"?173:186));
  for(let p of l){
    let S=va(p,n,s,a,o,pressure?.[p.outer]??.65),b=p.outer===0?1:-1,m=Math.abs(p.at-p.to)*.17,y=e.padTop+e.padHeight*(.92+m-S*.21-.075*(1.49-p.at)),x=(p.at-1.49)*.53;
    const idle=o?0:(1-S)*Math.sin(a*.00185+b)
    const follow=o?0:Math.min(1,Math.abs(p.at-p.to))
    t.save(),t.translate(e.w/2+b*c*(p.at-2)+idle*d*4,y+u*(idle*5-follow*13+S*4)),t.scale(b*d,u*(1-.028*S)),t.rotate(x+idle*.033+b*follow*.08);
    let k=0,T=0;
    if(i&&!o){
      k=b===1?Math.max(i.kick,i.bass):Math.max(i.clap,i.keys);
      let{high:P,pulse:L,pan:h,punch:g}=i.audio,v=.5+.5*b*h;
      T=i.director.reflection*(.55+.45*v)+i.impact+.28*i.jump+.24*i.clap+.08*i.sway*b*i.heat,T+=.28*P*v+.16*L+.12*g,t.rotate(g*b*Math.sin(i.time*50)*.037)
    }
    let w=o?0:a/1e3+b*.4;
    if(i&&!o&&i.director.power>.2&&i.director.quality>=2){
      // Soft contact shadow falls away from the panning truss, below the strike line.
      t.save();
      t.translate(-b*i.director.pan*11,17+S*9);
      t.scale(1,1.7);
      const shade=t.createRadialGradient(0,0,9,0,0,63);
      shade.addColorStop(0,"#090204aa");shade.addColorStop(1,"#07000300");
      t.globalAlpha=.35+.44*i.director.power;
      t.fillStyle=shade;t.fillRect(-63,-63,126,126);
      t.restore();
    }
    Ps(t,r,w,b,S,T,k)
    t.restore()
  }
}
function Ps(t,e,n,s,a,o,i,grip=0){
  Es??=ya();
  let v={chromeclaws:"chain",violet:"pulse",circuit:"pulse",void:"chain",laser:"ink",crown:"rolexgold"}[e]??e;
  let{sleeve:r,hand:l,indexFinger:c,thumb:f,cuff:d}=Es,u=Math.min(15,Math.round(15*Math.max(0,o+.54*i))),p=Math.min(15,u+Math.round(6*i));
  ln(t,r,u)
  studioFingers(t,n,a,o,grip)
  ln(t,l,u);
  let S=Math.min(1,Math.max(0,u/15+a*.26));
  an(t,v,"hand",n,S),t.save(),t.translate(-55,48),t.rotate((a-1)*.115+grip*.13),t.translate(55,-48),ln(t,c,p),an(t,v,"index",n,S),a>.01&&(t.fillStyle="rgba(255,215,185,"+a*.68+")",t.fill(c[3][1])),t.restore(),t.save(),t.translate(-50,105),t.rotate(-grip*.54+a*.12+(s<0?.38:0)),t.translate(50,-105),ln(t,f,p),an(t,v,"thumb",n,S),t.restore(),ln(t,d,u);
  let b=v==="rolexgold"&&s<0?"gilt":v;
  if(an(t,b,"wrist",n,S),o||i){
    let m=Math.min(1,o*.74+.35*i);
    t.globalCompositeOperation="lighter",t.globalAlpha=m*.78,t.strokeStyle="#ffb486",t.lineWidth=1.5,t.beginPath(),t.moveTo(-145,75),t.lineTo(-121,49),t.lineTo(-104,46),t.lineTo(-96,36),t.lineTo(-82,34),t.lineTo(-73,26),t.lineTo(-54,25),t.moveTo(-175,101),t.lineTo(-151,94),t.stroke(),t.globalAlpha=m*.36,t.fillStyle="#ff9473";
    for(let y of[4,9,13])t.fill(l[y][1])
  }
}
function As(t,e="bare",n=0){
  t.save(),t.translate(378,53+4*Math.sin(n*1.35)),t.scale(1.69,1.58),t.rotate(.22+Math.sin(n*.83)*.035),Ps(t,e,n,1,.6,.22+.1*Math.sin(n*1.57),.22),t.restore()
}
var _=t=>document.getElementById(t),jt=t=>t.toLocaleString("en-US"),ws={deck:"DJ SETS",hand:"HAND STYLES",light:"PAD LIGHTS",track:"TRACKS"},Ue=t=>'<svg class="icon" aria-hidden="true"><use href="#'+t+'"/></svg>';
function ka(t,e,n,s){
  t.save(),t.translate(220,130),s&&t.scale(.8,.87),t.transform(1,-.15,-.09,.92,0,0),t.textAlign="center",t.font="italic 22px Score, sans-serif";
  for(let[a,o]of["KICK","BASS","CLAP","KEYS"].entries()){
    t.save(),t.translate(a*104-156,0);
    let i=(1+Math.cos(n*3.1-a*1.5))*.5;
    t.fillStyle=t.shadowColor=e,t.shadowBlur=14+i*20,t.fillRect(-47,-39,94,102),t.fillStyle="#160b10",t.fillRect(-47,-41,94,98),t.shadowBlur=0;
    let r=t.createLinearGradient(-24,-47,10,49);
    r.addColorStop(0,"#2d252b"),r.addColorStop(.24,"#0c090f"),r.addColorStop(.8,e+"5a"),r.addColorStop(1,e),t.fillStyle=r,t.fillRect(-46,-46,92,93),t.lineWidth=1.5,t.strokeStyle=e,t.strokeRect(-46,-46,92,93),t.shadowBlur=6+14*i,t.fillStyle="#fff9f3",t.fillText(o,0,8),t.restore()
  }
  t.restore()
}

function Us({profile:t,library:e,discs:n,sync:s,bought:a}){
  let o,i,r,l=_("products"),c=_("sampleArt").getContext("2d"),f=[..._("categories").children],d={},u=matchMedia("(prefers-reduced-motion: reduce)"),p=()=>u.matches||_("stage").hasAttribute("data-reduce"),S=new WeakMap;
  function b(h,g,v,K=0){
    S.get(h)?.cancel(),!p()&&h.animate&&S.set(h,h.animate(g,{duration:v,delay:K,fill:"backwards",easing:"cubic-bezier(.16,.76,.22,1)"}))
  }
  function m(h,g){
    let v=h*13+"%";
    b(c.canvas,[{opacity:.46,transform:g?"scale(1.09)":"translateX("+v+") scale(1.12)"},{opacity:1,transform:"none"}],340),b(_("caseShine"),[{transform:"translateX(-84%) skewX(-17deg)",opacity:0},{opacity:.78,offset:.19},{transform:"translateX(185%) skewX(-17deg)",opacity:0}],770,36),b(_("productStatus"),[{opacity:.3,transform:"scale(1.12)"},{opacity:1,transform:"none"}],370),g?g==="purchase"&&(b(_("stockCount"),[{color:"#ffdc95",transform:"scale(1.17)"},{transform:"none"}],510),b(_("shopCredits"),[{color:"#ffdc95",transform:"translateY(-28%)"},{transform:"none"}],420)):(b(_("productTitle"),[{opacity:.32,transform:"translateX("+v+") skewX(-10deg)"},{opacity:1,transform:"skewX(-5deg)"}],260),b(_("progressBar").firstChild,[{transform:"scaleX(0)"},{transform:"scaleX(1)"}],400))
  }
  function y(h,g,v){
    if(h.clearRect(0,0,440,260),g.kind==="deck")return C0(h,g.id,v);
    if(g.kind==="hand")return As(h,g.id,v);
    if(g.kind==="light")return ka(h,g.color,v,h===c);
    h.save(),h.translate(220,130),h.rotate(v*.75),h.drawImage(n[g.index],-122,-122,244,244),h.restore()
  }
  function x(h,g){
    g||=u.matches,!(!o||g&&r===g||h-i<40&&r===g)&&(i=h,r=g,y(c,o,g?0:h/1e3))
  }
  function k(h,g=0,v=!1){
    o=d[h.kind]=h;
    for(let A of l.children)A.setAttribute("aria-pressed",String(A.dataset.product===h.id));
    let K=Zt(t,h);
    _("display").style.setProperty("--tone",h.color),_("display").dataset.state=K,r=void 0,y(c,h,0);
    let B=Ut[h.kind].indexOf(h)+1;
    _("serial").textContent="VLT / "+String(B).padStart(2,"0"),_("productTitle").textContent=h.name.toUpperCase(),_("productInfo").textContent=h.info,_("productStatus").textContent={equipped:"IN USE",owned:"OWNED",locked:"LOCKED",ready:"AVAILABLE",short:"UNLOCKED"}[K];
    let $=t.owns(h.id);
    _("productStats").innerHTML=$?(h.credits?"COLLECTION":"STARTER")+"  /  "+ws[h.kind]:"<span>"+Ue("fameIcon")+jt(Math.min(t.fame,h.fame))+" / "+jt(h.fame)+" FAME</span><span>"+Ue("pulseIcon")+jt(h.credits)+" CREDITS</span>",_("progressBar").hidden=$,_("progressBar").firstChild.style.width=(h.fame?Math.min(1,t.fame/h.fame)*100:100)+"%";
    let C=_("shopAction");
    C.disabled=["locked","short","equipped"].includes(K);
    let E={locked:Ue("storeLock")+jt(h.fame-t.fame)+" MORE FAME NEEDED",short:jt(h.credits-t.credits)+" MORE CREDITS NEEDED",ready:Ue("cartIcon")+(h.kind==="track"?"BUY":"BUY & EQUIP")+" \xB7 "+jt(h.credits)+" CREDITS",equipped:"\u2713 EQUIPPED",owned:h.kind==="track"?"OPEN IN LIBRARY":"EQUIP"};
    C.innerHTML=E[K],(g||v)&&m(g,v)
  }
  function T(h=0,g=!1){
    let v=o.kind;
    l.dataset.kind=v,_("preview").dataset.kind=v;
    let K=Ut[v];
    _("shopCredits").textContent=jt(t.credits),_("shopFame").textContent=jt(t.fame),_("stockTitle").textContent=ws[v],_("scrollHint").hidden=v!=="track",_("stockCount").textContent=K.filter($=>t.owns($.id)).length+" / "+K.length+" OWNED";
    for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category===v)),$.classList.toggle("available",Ut[$.dataset.category].some(C=>Zt(t,C)==="ready"));
    let B=K.map($=>{
      let C=Zt(t,$),E=document.createElement("button");
      E.dataset.product=$.id,E.dataset.state=C,E.style.setProperty("--tone",$.color);
      let A=C==="locked"?Ue("storeLock")+jt($.fame)+" FAME":C==="equipped"?"\u2713 EQUIPPED":C==="owned"?"OWNED":Ue("pulseIcon")+jt($.credits)+" CR";
      E.innerHTML='<canvas aria-hidden="true" width="220" height="130"></canvas><b>'+$.name.toUpperCase()+"</b><span>"+A+"</span>";
      let Z=E.firstChild.getContext("2d");
      return $.kind!=="deck"&&Z.scale(.5,.5),y(Z,$,0),E.onclick=()=>k($,K.indexOf($)<K.indexOf(o)?-1:1),E
    });
    l.replaceChildren(...B),k(o,h,g),h&&!p()&&B.forEach(($,C)=>b($.firstChild,[{opacity:.12,transform:"translateX("+h*12+"%)"},{transform:"none"}],315,Math.min(C,5)*32))
  }
  function w(){
    let h=l.querySelector("[aria-pressed=true]");
    h.offsetTop<l.scrollTop?l.scrollTop=h.offsetTop:h.offsetTop+h.offsetHeight>l.clientHeight+l.scrollTop&&(l.scrollTop=h.offsetTop+h.offsetHeight-l.clientHeight)
  }
  function P(h){
    let g=Ut[o.kind];
    k(g[(g.indexOf(o)+h+g.length)%g.length],h),w()
  }
  _("prevProduct").onclick=()=>P(-1),_("nextProduct").onclick=()=>P(1),xe(_("preview"),P);
  function L(h,g=h?.kind??o?.kind??"deck",v=1){
    let K=Ut[g];
    o=h??d[g]??K.find(B=>Zt(t,B)==="ready")??K.find(B=>!t.owns(B.id))??K.find(B=>Zt(t,B)==="equipped")??K[0],T(v),l.scrollTop=0,w()
  }
  for(let h of f)h.onclick=()=>{
    let g=f.findIndex(v=>v.dataset.category===o.kind);
    h.dataset.category!==o.kind&&(L(null,h.dataset.category,f.indexOf(h)>g?1:-1),b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380))
  };
  return _("shopAction").onclick=()=>{
    let h=o,g=t.owns(h.id);
    if(g){
      if(h.kind==="track")return e(h.id);
      t.equip(h.id)
    }else t.buy(h.id)&&h.kind==="track"&&a(h.id);
    s(),T(0,t.owns(h.id)&&(g?"equip":"purchase")),w()
  },{open:L,refresh:T,frame:x}
}
var Q=t=>document.getElementById(t),tt=(t,e)=>{
  Q(t).textContent=e
},Rt=t=>t.toLocaleString("en-US"),A0={artist:["DJ PROFILE","VOLTAGE"],shop:["STORE","VOLTAGE"],board:["LEADERBOARDS","TOP 10 ON THIS DEVICE"],daily:["DAILY REWARDS","VOLTAGE"]};
function Zs({profile:t,discs:e,playable:n,refreshLibrary:s,bought:a,show:o,start:i,library:r,showcase:l,settings:c,tracks:f,selection:d,color:u,busy:p}){
  let S=Us({profile:t,library:r,discs:e,sync:L,bought:a}),b=Object.values(Ut).flat(),m=()=>we.find(M=>!t.owns(M.id));
  function y(M){
    return M.name+" \xB7 "+(t.fame<M.fame?Rt(M.fame-t.fame)+" MORE FAME":Rt(M.credits)+" CREDITS")+"  \u203A"
  }
  let x=Q("nameHint").textContent;
  function k(M){
    Q("playerName").setAttribute("aria-invalid",String(M)),tt("nameHint",M?"Enter a DJ name to save your profile.":x)
  }
  let T=f.map(M=>[M.id,M.title]),w="",P=0;
  function L(){
    t.refresh(),tt("nickname",t.name),tt("level","LVL "+t.level),Q("levelFill").style.width=t.levelProgress/t.levelSize*100+"%",tt("credits",Rt(t.credits)),tt("fame",Rt(t.fame));
    let M=b.filter(J=>Zt(t,J)==="ready").length;
    Q("readyCount").hidden=!M,tt("readyCount",M),tt("gemCount",Rt(t.gems)),Q("creditButton").setAttribute("aria-label",Rt(t.credits)+" credits. Earn more"),Q("gemButton").setAttribute("aria-label",Rt(t.gems)+" gems. Earn more"),Q("alertDot").hidden=!t.canClaim,Q("dailyButton").classList.toggle("claimed",!t.canClaim),Q("dailyButton").setAttribute("aria-label",t.canClaim?"Daily rewards available":"Daily rewards claimed");
    let V=k0.find(J=>J.id===t.equipped);
    u(V,t.deck,t.hand)
  }
  function h(M,V){
    if(!p()){
      w=M,L(),Q("lounge").dataset.tab=M,o("lounge");
      for(let J in A0)Q(J+"Panel").hidden=M!==J;
      tt("panelTitle",A0[M][0]),tt("panelTag",A0[M][1]),M==="artist"&&(g(),Q("playerName").value=t.name,k(!1)),M==="board"&&(P=T.findIndex(J=>J[0]===d()),B()),M==="shop"&&S.open(V),M==="daily"&&K()
    }
  }
  function g(){
    tt("passName",t.name),tt("profileLV","LEVEL "+t.level),tt("profileXP",Rt(t.fame)+" FAME"),document.querySelector(".xpTrack i").style.width=t.levelProgress/t.levelSize*100+"%";
    let M=we.filter(J=>t.owns(J.id)).length;
    tt("collection",M+" / "+we.length+" TRACKS  \xB7  "+(t.owned.length-M)+" / "+(b.length-we.length)+" STYLES");
    let V=m();
    tt("careerGoal",V?"NEXT  \xB7  "+y(V):"ALL TRACKS OWNED  \u203A"),Q("careerGoal").onclick=()=>V?h("shop",V):r()
  }
  function v(){
    w="",L(),o("menu")
  }
  Q("panelBack").onclick=v,Q("player").onclick=()=>h("artist"),Q("playerName").oninput=()=>k(!1),Q("artistPanel").onsubmit=M=>{
    M.preventDefault(),t.rename(Q("playerName").value)?v():(Q("playerName").value="",k(!0),Q("playerName").focus())
  },Q("menuPlay").onclick=()=>i(n()),Q("menuSettings").onclick=c,Q("openLibrary").onclick=()=>r(),Q("openStore").onclick=Q("rewardStore").onclick=()=>h("shop"),Q("openRanks").onclick=()=>h("board"),Q("dailyButton").onclick=Q("storeDaily").onclick=Q("creditButton").onclick=Q("gemButton").onclick=()=>h("daily");
  function K(M=!1){
    let V=t.canClaim;
    Q("dailyPanel").dataset.claimed=String(!V),Q("dailyPanel").classList.toggle("justClaimed",M),tt("dailyCredits","+"+Ae.credits),tt("dailyGems","+"+Ae.gems),Q("claim").hidden=!V,Q("tradeGems").hidden=!t.gems,tt("tradeGems","TRADE "+Rt(t.gems)+(t.gems===1?" GEM":" GEMS")+" FOR "+Rt(t.gems*v0)+" CREDITS"),Q("rewardStore").className=V?"link":"primary",tt("dailyStatus",V?"Collect your bonus once a day.":(M?"Rewards collected! ":"Already collected. ")+"Come back tomorrow."),tt("panelTag",V?"READY TO CLAIM":"CLAIMED TODAY")
  }
  Q("claim").onclick=()=>{
    let M=t.claim();
    L(),K(!!M)
  },Q("tradeGems").onclick=()=>{
    let M=t.exchange();
    L(),K(),M&&tt("dailyStatus","+"+Rt(M)+" credits added to your balance.")
  };
  function B(){
    let[M,V]=T[P];
    tt("boardAction",t.owns(M)?"PLAY TRACK":"VIEW IN LIBRARY"),Q("playBoard").querySelector("use").setAttribute("href",t.owns(M)?"#play":"#notesIcon"),tt("boardTitle",V.toUpperCase());
    let J=f[P];
    tt("boardMeta",J.genre.toUpperCase()+" \xB7 "+J.bpm+" BPM");
    let N=Q("boardVinyl").getContext("2d");
    N.clearRect(0,0,160,160),N.drawImage(e[P],0,0,160,160);
    let X=Q("boardPanel");
    X.dataset.track!==M&&(X.dataset.track=M,X.classList.toggle("alternateSide"));
    let q=t.runs.filter(D=>D.mode===M),j=Q("leaderList");
    j.replaceChildren(),j.hidden=!q.length,Q("noScores").hidden=q.length>0;
    for(let[D,st]of q.entries()){
      let vt=document.createElement("div");
      vt.style.setProperty("--place",D);
      for(let Kt of[String(D+1).padStart(2,"0"),st.name,(st.precision*100).toFixed(1)+"%",Rt(st.score)]){
        let At=document.createElement("span");
        At.textContent=Kt,vt.append(At)
      }
      j.append(vt)
    }
    j.scrollTop=0
  }
  let $=M=>{
    P=(P+M+T.length)%T.length,B()
  };
  Q("nextBoard").onclick=()=>$(1),Q("prevBoard").onclick=()=>$(-1),xe(Q("boardPanel").querySelector(".boardAlbum"),$),Q("playBoard").onclick=()=>{
    let M=T[P][0];
    t.owns(M)?i(M):r(M)
  };
  let C=[["LOWLINE","DEMO",l],["10 TRACKS","SUBSHIFT",()=>r()],["DJ SETS","IN STORE",()=>h("shop")]],E=0;
  function A(M){
    E=(E+M+C.length)%C.length;
    let[V,J,N]=C[E];
    Q("news").dataset.item=E,tt("newsTop",V),tt("newsBottom",J);
    for(let[X,q]of[...Q("newsDots").children].entries())q.classList.toggle("on",X===E);
    Q("readNews").onclick=N
  }
  Q("prevNews").onclick=()=>A(-1),Q("nextNews").onclick=()=>A(1),A(0);
  function Z(){
    let M=Q("stage").dataset.screen;
    M!=="menu"&&M!=="lounge"&&M!=="home"||(L(),M==="home"&&s(),M==="lounge"&&(w==="daily"&&K(),w==="board"&&B(),w==="shop"&&S.refresh(),w==="artist"&&g()))
  }
  return window.addEventListener("focus",Z),window.addEventListener("storage",M=>{
    (!M.key||M.key==="voltage.profile.v1")&&Z()
  }),document.addEventListener("visibilitychange",()=>{
    document.hidden||Z()
  }),setInterval(()=>{
    !document.hidden&&t.canClaim===Q("alertDot").hidden&&Z()
  },3e4),L(),{close:v,sync:L,frame(M,V){
    w==="shop"&&S.frame(M,V)
  },finish(M,V){
    let J=t.finish({mode:M,score:V.score,precision:V.precision,best:V.best});
    Q("earned").hidden=!J.fame,tt("earned","+"+J.fame+" FAME  \xB7  +"+J.credits+" CREDITS"+(J.gems?"  \xB7  +1 GEM":""));
    let N=J.newItems.find(X=>X.kind==="track")??J.newItems[0]??m();
    if(Q("nextUnlock").hidden=!N||!J.fame,N&&J.fame){
      let X=J.newItems.length-1;
      tt("nextUnlock",J.newItems.length?"NEW IN STORE  \xB7  "+N.name.toUpperCase()+(X>0?"  +"+X:"")+"  \u203A":"NEXT TRACK  \xB7  "+y(N)),Q("nextUnlock").onclick=()=>h("shop",N)
    }
  }}
}
var Js="assets/textures/disc-atlas.webp";
function Vs(t,e,n){
  function s(){
    let r=document.createElement("canvas");
    return r.className="disc",r.setAttribute("aria-hidden","true"),r.width=r.height=352,r
  }
  let a=Mt.map((r,l)=>{
    let c=document.createElement("button");
    c.className="album",c.setAttribute("aria-label",r.title),c.onclick=()=>n(l),c.innerHTML='<span class="jewel" aria-hidden="true"><i class="tray"></i><i class="hinge"></i><i class="hub"></i><i class="lid"></i></span><span class="caption"><small>'+String(l+1).padStart(2,"0")+"</small>"+r.title+"</span>";
    let f=s();
    return c.firstChild.children[0].after(f),t.append(c),f
  }),o=s();
  e.prepend(o);
  let i=new Image;
  return i.onload=()=>{
    a.forEach((r,l)=>{
      let c=[185,542,898][l%3],f=[185,545,905,1265][Math.floor(l/3)],d=r.getContext("2d");
      d.beginPath(),d.arc(176,176,175,0,Math.PI*2),d.moveTo(196,176),d.arc(176,176,20,0,Math.PI*2),d.clip("evenodd"),d.drawImage(i,c-176,f-176,352,352,0,0,352,352)
    }),o.getContext("2d").drawImage(a[0],0,0)
  },i.src=Js,a
}

function Qs(t,e,n){
  return t.notes.filter(s=>s.b>=e&&s.b<n).map(s=>({b:s.b,note:s,side:s.side,press:s.b*t.beat,time:te(s),n:3,tail:!!s.len,delta:0}))
}
var cn=class{
  constructor(e){
    this.timeline=[],this.heard=0,this.seen=0;
    for(let n of e)n.press!=null&&this.timeline.push({kind:"on",at:n.press,event:n}),this.timeline.push({kind:"grade",at:n.time,event:n});
    this.timeline.sort((n,s)=>n.at-s.at)
  }
  pump(e){
    for(;this.heard<this.timeline.length&&this.timeline[this.heard].at<e.now+.28;){
      let{kind:n,event:s,at:a}=this.timeline[this.heard++],o=Math.max(e.ctx.currentTime,e.t0+a);
      n==="on"?e.strike(s,o):e.grade(s,o)
    }
  }
  animate(e,n,s=null){
    for(;this.seen<this.timeline.length&&this.timeline[this.seen].at<=e;){
      let{kind:a,event:o}=this.timeline[this.seen++];
      a==="on"?(n(o.side),s&&o.note.len&&(s.active[o.side]=o)):s&&(o.tail&&(s.active[o.side]=null,o.n&&n(o.side)),s.commit({...o}))
    }
  }
};
var{sin:qn,PI:Yn,max:Fs}=Math,ve=t=>R(t)**2*(3-2*R(t));
function Ma(t,e){
  let n=[0,0,0,0];
  function s({side:a,press:o}){
    if(o==null||o>e)return;
    let i=(e-o)/.39;
    n[a]=Fs(n[a],R(1-i)**2.5)
  }
  for(let a of t.active)a&&s(a);
  for(let a=t.events.length-1;a>=0;a--){
    let o=t.events[a];
    if(o.time<e-.5)break;
    s(o)
  }
  return n
}
function Xs(t,e,n=0,s=Et){
  let{set:a,combo:o,energy:i,dropped:r}=t,l=n>0&&e<n*a.beat,c=e<n*a.beat||!s?Et:s,f=e/a.beat,d=a.record.look,[u,p,S,b]=l?[0,0,0,0]:Ma(t,e),m=l?-5:f-a.drop,y=ve((m+4)/4)*(1-ve(m/(r?.33:.85))),x=ve((m+3.8)/3.55)*(r&&m>=-1e-6?0:1-ve(m/.85)),k=[0,.3,.56,1][r]||0,T=m>=-1e-6&&m<8&&k>0,w=T&&r===3,P=T?k*ve((8-m)/1.35):0,L=T?k*R(1-m/1.65)**2:0,h=w&&m<1.4?R(m/1.4):0,g=Fs(o<5?0:R((o-4)/26),P),v=a.record.breaks.find(([C,E])=>f>=C&&f<E),K=v?ve(f-v[0])*ve(v[1]-f):0,B=R(.06+.31*i+.28*R(o/64)+.65*P+.3*c.level)*(1-.52*K),$=(qn(f*Yn*.5)*.72+qn(f*Yn*.25+.4)*.28)*(.62+B*.38)*(d==="drift"?.8:1);
  return{track:d,audio:c,time:e,b:f,age:m,kick:u,bass:p,clap:S,keys:b,build:y,dim:x,jump:P,lift:g,heat:B,wave:h,impact:L,perfect:w,sway:$,combo:o}
}
function qs(t,e){
  let{sway:n,heat:s,b:a,kick:o,build:i,impact:r,jump:l,track:c}=t,f=vn(t.audio,t.time,r),d=o*(c==="cross"?1.35:1),u=qn(a*Yn-.44)*(.005+.006*s)+d*.012-r*.026,p=n*(e?.029:.022)+f.x*.008,S=n*(e?3.6:2.2)+f.twist*.43,b=1.123+d*.022+.014*qn(a*Yn/2)+.154*i-.048*l-.072*r,m=(y,x)=>"translate3d("+(100*p*y).toFixed(3)+"cqw,"+(100*u*y).toFixed(3)+"cqh,0) rotate("+(S*y).toFixed(3)+"deg) scale("+x.toFixed(4)+")";
  return{room:m(1,b+.023*t.audio.punch),audience:m(1.48,1+(b-1)*1.24),venue:Ye(f),counter:Ye(f,.31)}
}
function Ys(t,e,n,s,a,o){
  let i=n-a*.146,r=e*(o?.489:.448),l=s*.865,c=i-r,f=o?.325:.364,d=a*.13,u=m=>l*(f+(1-f)*m*(1+.09*(1-m))),p=(m,y)=>t/2+(m/z-.5)*u(y),S=(m,y=z/2)=>r+c*m-d*(y/2-1)**2*m*m;
  return{w:t,h:e,strike:i,start:r,range:c,width:l,at:p,y:S,laneAt:(m,y)=>{
    if(y<r-.025*e)return null;
    if(y>=i)return R(Math.floor(((m-t/2)/s+.5)*z),0,z-1);
    let x=R((y-r)/c);
    for(let k=0;k<2;k++){
      let T=z*((m-t/2)/u(x)+.5);
      x=R(x+(y-S(x,T))/c)
    }
    return R(Math.floor(((m-t/2)/u(x)+.5)*z),0,z-1)
  },padWidth:s,padTop:n,padHeight:a,tall:o,extent:u,bow:d}
}
var{cos:_t,sin:it,PI:Ze}=Math,w0=Ze*2;
function Ns(t,e,n){
  let s=t.createShader(e);
  if(t.shaderSource(s,n),t.compileShader(s),!t.getShaderParameter(s,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(s));
  return s
}

// One transport for all fixtures. Times below are chart beats, not display frames.
class LightingDirector {
  constructor(){
    this.bands=new Float32Array(2);
    this.last=-Infinity;
  }
  update(show,game,flash){
    const {record,drop,duration}=game.set, b=show.b, age=b-drop;
    const seek=this.game!==game||b<this.last||b-this.last>1;
    if(this.game!==game){
      this.game=game;
      let end=duration;
      for(const [a,z] of record.breaks) if(z===duration)end=a;
      this.final=Math.max(drop+8,Math.floor((end-6)/4)*4);
      this.end=end;
      this.seed=Mt.indexOf(record);
    }
    const dt=seek?0:b-this.last;
    this.last=b;
    let rest=0,returnBeat=-100;
    for(const [a,z] of record.breaks){
      if(a>=drop-8&&z===drop)continue;
      if(b>=a&&b<z)rest=ve(b-a)*ve((z-b)*1.5);
      if(z<=b&&z-a>=4)returnBeat=z;
    }
    const build=ve((age+8)/8)*(1-ve(age/.45)), final=b-this.final;
    const climax=ve((final+.5)/.8)*(1-ve(b-this.end));
    const dropLevel=ve((age+.1)/.4)*(1-ve((age-6)/2));
    const intro=1-ve((b-record.intro+2)/2);
    this.phase=b<record.intro?'intro':age<0&&age>=-8?'build':rest>0?'breakdown':
      age>=0&&age<8?'drop':final>=0&&b<this.end?'final':'groove';
    const a=show.audio, bins=this.bands;
    const slow=seek?1:1-Math.exp(-dt*2);
    const strength=.28*game.livePrecision+.42*game.energy+.3*R(game.combo/48);
    this.skill=seek?strength:this.skill+(strength-this.skill)*slow;
    this.chain=seek?+!!(game.combo>=24):this.chain+(+(game.combo>=24)-this.chain)*slow;
    // Smooth the non-transient bed even with flashes disabled.
    this.bed=seek?a.level:this.bed+(a.level-this.bed)*slow;
    this.sub=(a.sub||0)*flash;
    this.kick=Math.max(show.kick,a.punch,a.pulse*.78)*flash;
    this.clap=Math.max(show.clap,a.snap||0)*flash;
    this.hat=a.high*flash;
    const bass=Math.max(a.low,show.bass), melody=Math.max(a.mid,show.keys);
    bins[0]+=(bass-bins[0])*(seek?1:1-Math.exp(-dt*5));
    bins[1]+=(melody-bins[1])*(seek?1:1-Math.exp(-dt*3));
    this.bass=bins[0];this.melody=bins[1];
    this.build=build;
    this.finale=climax;
    this.perfect=show.perfect?ve(age*3)*ve((8-age)/2):0;
    this.power=R((.35+.24*this.skill+.17*this.bass+.28*build+.32*dropLevel+.43*climax+
      .12*this.perfect)*(1-.68*intro)*(1-.72*rest));
    this.fog=.36+.43*this.power+.32*build+.12*this.sub;
    const cycle=b%16;
    const accent=b>=record.intro&&rest<.15&&cycle<4?cycle:-1;
    this.jet=age>=0&&age<6?age:final>=0&&final<5?final:b-returnBeat<5?b-returnBeat:accent;
    this.pressure=age>=0&&age<6?1.12+.28*this.perfect:final>=0&&final<5?1.18:.48+.35*this.power;
    this.burst=flash*Math.max(show.impact,final>=0?R(1-final/2)**2:0,age>=0?R(1-age/1.6)**2*.67:0);
    const velocity=(.24+.38*this.power+.24*this.bass+build*1.6+.38*this.perfect)*(show.track==='drift'?.77:1);
    this.spin=seek?b*.48+this.seed:this.spin+dt*velocity;
    this.pan=Math.sin(this.spin*.64+this.melody*.58);
    this.spot=.21+.15*this.pan;
    this.reflection=this.power*(.17+.28*this.kick+.14*this.clap)+.48*this.burst;
    // Keep the older room, decks and crowd on the same envelope.
    show.heat=.25*show.heat+.75*this.power;
    show.bass*=flash;show.keys*=flash;
    show.kick*=flash;show.clap*=flash;show.impact*=flash;show.wave*=flash;
    show.dim*=.68;
    show.audio={...a,pan:this.pan,pulse:a.pulse*flash,punch:a.punch*flash,high:this.hat,
      level:this.bed+(a.level-this.bed)*flash,low:this.bass+(a.low-this.bass)*flash,
      mid:this.melody+(a.mid-this.melody)*flash};
    show.director=this;
    return this;
  }
}

function faceShow(t,w,h,show,low){
  const d=show?.director;
  if(!d)return;
  const beat=show.b||0,drop=d.jet>=0&&d.jet<5.5,n=drop?16:low?8:11;
  const open=(.7+.45*(show.audio?.low||0)+(drop?.5:0))*((Math.floor(beat*2)%4)===1?.4:1);
  const oy=h*.14,far=h*.47,shape=Math.floor(beat*2)%4;
  t.save(),t.globalCompositeOperation="lighter",t.lineCap="round",t.shadowBlur=drop?22:14;
  for(let j=0;j<n;j++){
    const v=j/(n-1)-.5,cyan=j%3!==0;
    let spread=v*open;
    if(shape===2)spread=v*open*(j%2?1:-.5);
    const pulse=.6+.4*((.5+.5*Math.cos(beat*6.2832-j*.4))**2);
    const x0=w*(.5+v*.12+Math.sin(beat*6.2832)*.02),x1=w*(.5+spread),a=(drop?1:.72)*pulse;
    t.shadowColor=cyan?"#7ef6ff":"#ff2414";
    Te(t,x0,oy,x1,far,drop?14:9,cyan?"#7eefff":"#ff3a22",a*.35);
    Te(t,x0,oy,x1,far,drop?3.4:2.1,"#fff",a);
  }
  t.restore()
}
function panelLights(ctx,w,h,show,q){
  const d=show.director,step=Math.min(w,h)*.012;
  for(let side=-1;side<=1;side+=2){
    for(let i=0;i<14;i++){
      const v=i/13,x=w*(.5+side*(.04+v*.31)),y=h*(.194+.049*v*v);
      const chase=(.5+.5*Math.cos(v*6.28-show.b*1.57+side*d.pan))**4;
      ctx.globalAlpha=R(d.power*(.25+.49*chase+.33*d.hat+.37*d.clap));
      ctx.fillStyle=chase>.76?'#ffdbc4':'#ff2a13';
      ctx.fillRect(x-step*.36,y,step*.72,step*(.32+chase*.76));
      if(chase>.6&&q>0)U(ctx,ft.red,x,y,step*4,step*3,d.power*.35);
    }
  }
  for(let i=0;i<q*22;i++){
    const [x,y,z]=ft.dust[i%ft.dust.length],v=(y+show.time*(.019+.026*z)+1)%1;
    ctx.globalAlpha=R(Math.sin(v*Math.PI)*(.16+.48*d.hat+.22*d.power));
    ctx.fillStyle='#ffbaa1';
    const size=.5+z*step*.23;
    ctx.fillRect(w*x+h*.013*Math.sin(5*y+show.time*.67),h*(.36-.26*v),size,size);
  }
}

// Stage hardware sits at the root of each plume. Draw in ordinary alpha mode
// so metal housings stay legible in the haze instead of glowing as rectangles.
function smokeFixtures(ctx,w,h,show,q){
 const d=show.director
 if(!d)return
 const size=Math.min(w*.042,h*.045)
 for(const side of [-1,1]) for(const bank of (q>0?[.316,.18]:[.316])){
  const active=d.jet>=0&&d.jet<4.2
  const x=w*(.5+side*bank),y=h*.395
  ctx.save();ctx.translate(x,y);ctx.scale(size,size)
  // Mount the nozzle on a compact black steel truss anchored below the booth.
  const height=(h*.49-y)/size
  ctx.lineWidth=.11;ctx.strokeStyle='#1b1017'
  ctx.beginPath();ctx.moveTo(-.49,.44);ctx.lineTo(-.49,height);ctx.lineTo(.49,height);ctx.lineTo(.49,.44);ctx.stroke()
  ctx.strokeStyle='#563337';ctx.lineWidth=.045
  for(let j=.49;j<height-.4;j+=.55){
   ctx.beginPath();ctx.moveTo(-.49,j);ctx.lineTo(.49,j+.5);ctx.moveTo(.49,j);ctx.lineTo(-.49,j+.5);ctx.stroke()
  }
  ctx.fillStyle='#160b10';ctx.fillRect(-.67,height-.1,1.34,.16)
  if(active){
   ctx.save();ctx.globalCompositeOperation='screen'
   const age=d.jet-(bank===.18?.55:0)
   if(age>=0){
    const rise=1-Math.exp(-age*1.8),f=1-ve((age-1.1)/2.4);
    const hgt=(h*(.16+.7*rise))/size;
    ctx.globalAlpha=R(f*d.pressure*.9);
    const fire=ctx.createLinearGradient(0,.1,0,-hgt);
    fire.addColorStop(0,"#fff8e4");fire.addColorStop(.16,"#ffc15a");fire.addColorStop(.5,"#ff4a12bb");fire.addColorStop(1,"#ff160000");
    ctx.fillStyle=fire;ctx.beginPath();ctx.moveTo(-.55,.08);ctx.lineTo(-(2.4+rise*5),-hgt);ctx.lineTo(2.4+rise*5,-hgt);ctx.lineTo(.55,.08);ctx.closePath();ctx.fill();
    const count=q===0?5:9
    for(let i=0;i<count;i++){
     const a=age-i*.18
     if(a<0||a>3.6)continue
     const rise=1-Math.exp(-a*1.6),f=1-ve((a-1.6)/2)
     const px=side*(.14+Math.sin(i*2.7+a*2.8)*.16)*rise*size*3
     const py=-h*.22*rise/size
     const radius=.26+rise*(.42+.18*a)
     ctx.globalAlpha=R(f*d.pressure*.32)
     U(ctx,ft.mist,px/size,py,radius*1.9,radius*3.1,ctx.globalAlpha)
     if(a<.7)U(ctx,ft.warm,px/size,py,radius*.65,radius*1.65,.24*f)
    }
   }
   ctx.restore()
  }
  ctx.shadowColor='#030203';ctx.shadowBlur=size*.22
  ctx.fillStyle='#0c080d';ctx.fillRect(-.72,-.06,1.44,.67)
  ctx.shadowBlur=0
  const casing=ctx.createLinearGradient(0,-.17,0,.62)
  casing.addColorStop(0,'#817375');casing.addColorStop(.24,'#383036');casing.addColorStop(.57,'#171119');casing.addColorStop(1,'#29151b')
  ctx.fillStyle=casing;ctx.beginPath();ctx.roundRect(-.65,-.16,1.3,.65,.085);ctx.fill()
  ctx.strokeStyle='#7d4442';ctx.lineWidth=.024;ctx.stroke()
  ctx.fillStyle='#130b10';ctx.beginPath();ctx.ellipse(0,-.16,.41,.13,0,0,Math.PI*2);ctx.fill()
  ctx.strokeStyle=active?'#ff8b67':'#665855';ctx.stroke()
  ctx.fillStyle='#ad9391';for(let j=0;j<5;j++)ctx.fillRect(-.44+j*.17,.14,.08,.2)
  ctx.fillStyle=active?'#ff6944':'#822419';ctx.fillRect(.46,.13,.09,.075)
  ctx.restore()
 }
}

// Tiled turbulence, generated once. Two independent channels advect at different depths.
function cloudMap(){
  const data=new Uint8Array(256*256*2);
  let seed=213;
  for(let n=4;n<=128;n*=2){
    const grid=new Float32Array(n*n*2);
    for(let i=0;i<grid.length;i++)grid[i]=(seed=Math.imul(seed,16807)>>>0)/4294967296;
    for(let j=0;j<256;j++)for(let i=0;i<256;i++){
      const x=i*n/256,y=j*n/256,a=Math.floor(x),b=Math.floor(y);
      const u=ve(x-a),v=ve(y-b),w=111*Math.pow(4/n,.75);
      for(let k=0;k<2;k++){
        const left=2*a+k,right=2*((a+1)%n)+k,top=b*n*2,bottom=((b+1)%n)*n*2;
        data[(j*256+i)*2+k]+=w*((1-v)*(grid[top+left]*(1-u)+grid[top+right]*u)+
          v*(grid[bottom+left]*(1-u)+grid[bottom+right]*u));
      }
    }
  }
  return data;
}
const lightLevels=[
  // width cap, fog scale, laser pairs per bank, spot pairs, frame interval
  [480,.25,5,1,49],[720,.33,8,2,32],[1080,.45,12,3,23],[1600,.6,15,4,15]
];
class Atmosphere {
  constructor(canvas){
    this.canvas=canvas;
    this.data=new Float32Array(12*280);
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();this.gl=null});
    canvas.addEventListener('webglcontextrestored',()=>this.init());
    this.init();
  }
  init(){
    try{
      const g=this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false});
      if(!g)return;
      const program=(vert,frag,names)=>{
        const id=g.createProgram();
        g.attachShader(id,Ns(g,g.VERTEX_SHADER,vert));
        g.attachShader(id,Ns(g,g.FRAGMENT_SHADER,frag));
        g.linkProgram(id);
        if(!g.getProgramParameter(id,g.LINK_STATUS))throw Error(g.getProgramInfoLog(id));
        const p={id};
        for(const name of names.split(' '))p[name]=g.getUniformLocation(id,name);
        return p;
      };
      this.fog=program(`#version 300 es
      out vec2 uv;
      void main(){
        uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
        gl_Position=vec4(uv*2.-1.,0.,1.);
      }`,"#version 300 es\nprecision highp float;\nuniform sampler2D clouds;\nuniform vec4 flow; // seconds, aspect, detail, haze\nuniform vec3 jet; // beat age, pressure, second bank\nin vec2 uv;\nout vec4 density;\nfloat plume(vec2 p,float age,float side,float noise){\n float rise=.79-p.y;\n float head=.68*(1.-exp(-age*2.35));\n float spread=.017+.17*max(0.,rise)+.018*age;\n float dx=abs(p.x)-side+.075*rise+spread*(noise-.5)*2.1;\n float column=1.-smoothstep(.06,1.3,abs(dx)/spread);\n return column*smoothstep(-.01,.07,rise)*(1.-smoothstep(head-.07,head+.13,rise))\n   *smoothstep(-.12,.06,rise-max(0.,age-1.6)*.17)*(1.-smoothstep(2.,5.,age));\n}\nvoid main(){\n float t=flow.x;\n vec2 p=vec2(uv.x-.5,1.-uv.y);\n vec2 q=p*vec2(flow.y,1.);\n vec2 curl=texture(clouds,q*.43+vec2(t*.012,-t*.008)).rg-.5;\n vec2 adv=q+curl*.32;\n float farFog=texture(clouds,adv*.66-vec2(t*.016,0.)).r;\n float nearFog=texture(clouds,adv*1.25+vec2(t*.029,t*.014)).g;\n float f=mix(farFog,nearFog,.43);\n if(flow.z>=2.)f+=.24*(texture(clouds,adv*2.7+t*.021).r-.5);\n float steam=0.;\n if(jet.x>=0.&&jet.x<5.){\n   vec2 drift=q+vec2(.02*t,jet.x*.125);\n   float eddy=texture(clouds,drift*1.9+curl*.55).g;\n   float fine=texture(clouds,drift*3.1+eddy*.14).r;\n   steam=plume(p,jet.x,.316,eddy)+jet.z*plume(p,max(0.,jet.x-.63),.18,fine);\n   float detail=flow.z>=2.?texture(clouds,drift*6.8+curl*.52).g:.5;\n   steam*=jet.y*smoothstep(.13,.74,.55*eddy+.32*fine+.13*detail);\n }\n density=vec4(smoothstep(.12,.85,f)*flow.w,clamp(steam,0.,1.),nearFog,1.);\n}\n",'flow jet');
      this.beams=program("#version 300 es\nlayout(location=0) in vec4 ends;\nlayout(location=1) in vec4 profile; // radii in pixels, type, strength\nlayout(location=2) in vec4 tint;\nuniform vec2 size;\nout vec2 uv;\nout vec2 local;\nflat out vec4 paint;\nflat out float mode;\nvoid main(){\n float along=float(gl_VertexID/2);\n float edge=float(gl_VertexID%2)*2.-1.;\n vec2 axis=(ends.zw-ends.xy)*size;\n vec2 normal=vec2(-axis.y,axis.x)/max(.001,length(axis));\n float width=mix(profile.x,profile.y,along);\n vec2 xy=mix(ends.xy,ends.zw,along)+normal*edge*width/size;\n uv=vec2(xy.x,1.-xy.y);\n local=vec2(along,edge*width);\n paint=vec4(tint.rgb*profile.w,tint.a);\n mode=profile.z;\n gl_Position=vec4(uv*2.-1.,0.,1.);\n}\n","#version 300 es\nprecision highp float;\nuniform sampler2D haze;\nuniform vec4 pulse; // room, kick, sub, transient\nuniform vec2 size;\nin vec2 uv;\nin vec2 local;\nflat in vec4 paint;\nflat in float mode;\nout vec4 color;\nvoid main(){\n vec3 fog=texture(haze,uv).rgb;\n float x=local.x, d=abs(local.y);\n float mask=smoothstep(.09,.31,uv.y)*(1.-smoothstep(.91,1.,uv.y));\n // Protect the score and accuracy area on shallow landscape stages.\n float wide=smoothstep(2.,3.5,size.x/size.y);\n float corner=smoothstep(.22,.43,abs(uv.x-.5));\n mask*=1.-wide*(.65+.35*corner)*smoothstep(.59,.85,uv.y);\n vec3 rgb;\n if(mode<.5){\n   float glow=1.-smoothstep(.04,.55,abs(uv.y-.37));\n   float sides=smoothstep(.07,.46,abs(uv.x-.5));\n   rgb=vec3(.83,.083,.05)*(.14+.65*glow)*fog.r*(.28+.47*pulse.x+.23*pulse.z);\n   rgb+=vec3(.99,.69,.62)*fog.g*(.64+.18*pulse.y+.22*pulse.w);\n   rgb+=vec3(.6,.026,.008)*sides*glow*(.08+.28*pulse.y);\n }else{\n   float width=max(.1,paint.a);\n   float air=.43+1.30*fog.r+1.36*fog.g;\n   float fade=1.-smoothstep(.68,1.,x);\n   if(mode<1.5){\n     float r=d/(width*(.72+.65*x));\n     float core=1.-smoothstep(.04,1.24,r);\n     float halo=1./(1.+r*r*.32);\n     rgb=(paint.rgb*(.62*core+halo*.58+.104*exp(-r*.21))*air+\n       paint.rgb*vec3(.38,2.1,2.7)*core)*fade;\n   }else if(mode<2.5){\n     float r=d/(2.+width*x);\n     float cone=(1.-smoothstep(.52,1.,r))*.48+.52*exp(-3.*r*r);\n     rgb=paint.rgb*cone*air*fade*(.22+.78/(1.+8.*x));\n   }else{\n     float r=length(vec2((x-.5)*2.,d/width));\n     rgb=paint.rgb*(exp(-r*4.)+.91*exp(-r*24.))*(1.+fog.r);\n   }\n }\n color=vec4(rgb*mask,1.);\n}\n",'size pulse');
      this.buffer=g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
      g.bufferData(g.ARRAY_BUFFER,this.data.byteLength,g.DYNAMIC_DRAW);
      this.vao=g.createVertexArray();
      g.bindVertexArray(this.vao);
      for(let i=0;i<3;i++){
        g.enableVertexAttribArray(i);
        g.vertexAttribPointer(i,4,g.FLOAT,false,48,16*i);
        g.vertexAttribDivisor(i,1);
      }
      const texture=()=>{
        const id=g.createTexture();
        g.bindTexture(g.TEXTURE_2D,id);
        g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
        g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
        return id;
      };
      this.noise=texture();
      g.texImage2D(g.TEXTURE_2D,0,g.RG8,256,256,0,g.RG,g.UNSIGNED_BYTE,cloudMap());
      this.map=texture();
      this.target=g.createFramebuffer();
      this.gl=g;this.width=0;
    }catch(error){console.warn('Atmosphere fallback',error);this.gl=null}
  }
  add(x,y,z,w,r,s,type,power,green,blue,width,red=1){
    if(this.count>=this.data.length/12)return;
    const a=this.data;
    let i=this.count++*12;
    a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=w;
    a[i++]=r;a[i++]=s;a[i++]=type;a[i++]=power;
    a[i++]=red;a[i++]=green;a[i++]=blue;a[i]=width;
  }
  lamp(x,y,r,p,g,b){
    this.add(x-r/this.width,y,x+r/this.width,y,r,r,3,p,g,b,r);
  }
  plot(show,d,q){
    const {sin,cos}=Math, {spin,power,pan,perfect,chain,burst,finale}=d;
    const h=this.height,w=this.width,unit=Math.max(.78,Math.min(w,h)/420);
    this.count=0;
    this.add(0,.5,1,.5,h/2,h/2,0,1,0,0,1);
    const cold=show.track==='spectrum'||show.track==='tunnel';
    const cross=show.track==='cross'?1:.45+.4*sin(spin*.53);
    const energy=(power*(.88+.24*d.kick)+.35*burst)*(w>h*2?.77:1);
    // Perfect: sweep outwards, lock into a helix, then release on the second bar.
    const lock=perfect*ve((show.age-1.5)/1.5)*ve((7-show.age)/2);
    const rotation=spin+lock*Math.sin(show.age*Math.PI/2)*1.25;
    for(let side=-1;side<=1;side+=2){
      for(let j=0;j<lightLevels[q][3];j++){
        const sx=.5+side*(.118+.083*j),sy=.196+j*.039;
        const aim=j===0?side*d.spot:side*(.28*cos(spin*.7+j*1.7)+.09*pan);
        const white=j===0||j===2;
        const intensity=energy*(.61+.28*cos(spin+j)+.28*d.clap);
        const radius=h*(.077+.039*d.melody);
        this.add(sx,sy,.5+aim,.89,2,radius+2,2,intensity,white?.82:.095,white?.74:.042,radius);
        this.lamp(sx,sy,26*unit,intensity*1.8,.72,.56);
      }
      for(let bank=0;bank<4;bank++){
        const rear=bank===0, ceiling=bank===2, arch=bank===3;
        const gain=rear?1:arch?R(.28+.40*d.build+.35*finale+.55*perfect):ceiling?R(.34+.46*chain+.38*finale+.52*perfect):R(.35+power*.78);
        if(gain<.01)continue;
        const sx=.5+side*(rear?.123:arch?.24:ceiling?.31:.402),sy=rear?.675:arch?.077:ceiling?.24:.495;
        const count=rear?lightLevels[q][2]:Math.ceil(lightLevels[q][2]*(arch?.48:.73));
        const phase=rotation+bank*1.74;
        for(let j=0;j<count;j++){
          const v=j/(count-1),angle=phase+v*6.283;
          // Project a rotating ring towards the lens. Opposite trusses scan through it.
          const twist=R(.28+.26*sin(phase*.42)+perfect*.72+finale*.34);
          const z=1-.29*cos(angle)*twist;
          const fan=(v-.5)*(.62+.23*burst+.11*d.bass);
          const sweep=.11*sin(phase+v*2.3)+.075*d.melody;
          let dx=rear?.56+.17*sin(angle)*twist:arch?-.19+.32*cos(angle):ceiling?-.42+.23*cos(angle):-.69-.24*cross;
          let dy=rear?-.45+fan+sweep:arch?.54+fan*.45+.15*sin(angle):ceiling?.38+fan*.53:.04+fan+.17*cos(phase);
          dx+=perfect*.24*sin(show.age*Math.PI*.5+v*2);
          const x=sx+side*dx/z,y=sy+(dy+.16*twist*sin(angle))/z;
          const hot=(.5+.5*cos(angle*2+phase))**3;
          const pale=(ceiling||perfect>.1||cold||arch)&&j%4===0;
          const core=unit*(1.02+.55*hot+.35*burst);
          const intensity=gain*energy*(.42+.62*hot+.24*d.bass);
          this.add(sx,sy,x,y,core*7,core*11,1,intensity,pale?.63:.072,pale?(cold?.84:.47):.032,core);
        }
        this.lamp(sx,sy,49*unit,energy*gain*1.35,.17,.055);
        this.lamp(sx,sy,13*unit,energy*gain*2,.88,.71);
      }
    }
    const beat=show.b||0,kick=Math.max(d.kick||0,d.burst||0);
    const drop=d.jet>=0&&d.jet<5.5;
    const open=.55+.34*(d.bass||0)+(drop?.5:0)+kick*.12;
    const swing=Math.sin(beat*Math.PI*2)*.08;
    const rays=drop?16:11,shape=Math.floor(beat*2)%4;
    for(let j=0;j<rays;j++){
      const v=j/(rays-1)-.5;
      let spread=v*open;
      if(shape===1)spread*=.38;
      if(shape===2)spread=v*open*(j%2?1.05:-.55);
      const cyan=j%3!==0,core=unit*(drop?2.4:1.7);
      const x0=.5+spread*.16+swing*v,y0=.3,x1=.5+spread*1.65+swing,y1=.98;
      const power=energy*(drop?1.55:.95)*(.7+kick);
      this.add(x0,y0,x1,y1,core*10,core*28,1,power*.45,cyan?.8:.2,cyan?.9:.08,core*2.2,cyan?.15:1);
      this.add(x0,y0,x1,y1,core*2.2,core*7,1,power,cyan?1:.35,cyan?1:.12,core*.7,cyan?.45:1);
    }
    if(drop){
      const age=d.jet,rise=1-Math.exp(-age*2.1),fade=age<3.4?1:Math.max(0,1-(age-3.4)/1.6);
      for(const side of [-1,1])for(const bank of [.2,.36]){
        const x=.5+side*bank,wdt=unit*(12+26*rise)*fade;
        this.add(x,.92,x+side*.04*rise,.04+(1-rise)*.5,wdt*1.5,wdt*.22,2,fade*(d.pressure||1)*1.7,.78,.3,wdt,1);
        this.lamp(x,.9,40*unit,fade*2.4,.95,.4);
      }
    }
  }
  draw(p,show,q){
    const g=this.gl,d=show.director;
    if(!g)return false;
    const [cap,scale]=lightLevels[q],ratio=Math.min(devicePixelRatio||1,cap/p.w,840/(p.h*.5));
    const w=Math.round(p.w*ratio),h=Math.round(p.h*.5*ratio);
    if(w!==this.width||h!==this.height||q!==this.level){
      this.canvas.width=this.width=w;this.canvas.height=this.height=h;this.level=q;
      this.fw=Math.max(1,Math.round(w*scale));this.fh=Math.max(1,Math.round(h*scale));
      g.bindTexture(g.TEXTURE_2D,this.map);
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA,this.fw,this.fh,0,g.RGBA,g.UNSIGNED_BYTE,null);
      g.bindFramebuffer(g.FRAMEBUFFER,this.target);
      g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.map,0);
      if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE){this.gl=null;return false}
    }
    const f=this.fog,l=this.beams;
    g.bindFramebuffer(g.FRAMEBUFFER,this.target);
    g.viewport(0,0,this.fw,this.fh);
    g.disable(g.BLEND);g.bindVertexArray(null);g.useProgram(f.id);
    g.bindTexture(g.TEXTURE_2D,this.noise);
    g.uniform4f(f.flow,show.time,w/h,q,d.fog);
    g.uniform3f(f.jet,d.jet,d.pressure,q>0?.67:0);
    g.drawArrays(g.TRIANGLES,0,3);
    this.plot(show,d,q);
    g.bindFramebuffer(g.FRAMEBUFFER,null);
    g.viewport(0,0,w,h);g.useProgram(l.id);
    g.bindTexture(g.TEXTURE_2D,this.map);
    g.uniform2f(l.size,w,h);
    g.uniform4f(l.pulse,d.power,d.kick,d.sub,d.burst);
    g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    g.bindVertexArray(this.vao);
    g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
    g.bufferSubData(g.ARRAY_BUFFER,0,this.data,0,this.count*12);
    g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,this.count);
    return true;
  }
}

// One cached micro-surface tile. Keep all noise fixed in object space.
function studioMap(){
 const data=new Uint8Array(256*256*4)
 let seed=719
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let y=0;y<256;y++){
  const brush=noise()-.5
  for(let x=0;x<256;x++){
   const j=4*(y*256+x),r=Math.hypot((x-86)*1.5,y-94)
   const oil=r<40?(.5+.5*Math.sin(r*1.72+x*.12))*(1-r/40):0
   const nick=(x>90&&x<167&&Math.abs(y-168+.18*x)<.59)||noise()<.001
   data[j]=128+34*(noise()-.5)+oil*32
   data[j+1]=128+brush*91+22*(noise()-.5)+(nick?72:0)
   data[j+2]=58+noise()*62+oil*116+(nick?43:0)
   data[j+3]=224-90*oil+brush*41
  }
 }
 return data
}
class StudioFinish{
 constructor(){
  this.canvas=document.createElement('canvas')
  this.wall=document.createElement('canvas')
  for(const [id,c] of [['photo',this.wall],['booth',this.canvas]]){
   c.className='finish';c.hidden=true;document.getElementById(id).append(c)
  }
  const g=this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false})
  if(!g)return
  this.canvas.addEventListener('webglcontextlost',()=>{this.gl=null;this.hide()})
  const prog=g.createProgram()
  g.attachShader(prog,Ns(g,g.VERTEX_SHADER,`#version 300 es
  out vec2 uv;
  void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}`))
  g.attachShader(prog,Ns(g,g.FRAGMENT_SHADER,"#version 300 es\nprecision highp float;\nin vec2 uv;\nuniform sampler2D club, micro;\nuniform vec4 optics, cue;\nuniform vec3 dye;\nout vec4 color;\nvoid main(){\n vec2 d=uv-.5;\n vec2 p=.5+d*(1.-optics.y*.22*max(0.,.5-dot(d,d)));\n float wing=(1.-optics.x)*.5;\n float x=min(p.x,1.-p.x);\n float u=x<wing?.3*x/wing:.3+.4*(x-wing)/optics.x;\n vec2 st=vec2(p.x>.5?1.-u:u,p.y);\n vec3 base=texture(club,st).rgb;\n // Packed tangent normals, roughness and metallic variation.\n vec4 map=texture(micro,st*vec2(4.,3.));\n float edge=min(st.x,1.-st.x);\n float deck=(1.-smoothstep(.15,.26,edge))*smoothstep(.46,.61,p.y);\n float glass=(1.-smoothstep(.084,.102,edge))*smoothstep(.30,.36,p.y)*(1.-smoothstep(.43,.50,p.y));\n float rubber=deck*(1.-smoothstep(.042,.12,base.r));\n float plastic=deck*smoothstep(.22,.6,base.r);\n float metal=deck*map.a*(1.-rubber)*(1.-plastic);\n float rough=mix(.88,.39,deck)+map.b*.19-.16*metal+.21*rubber-.64*glass;\n rough=clamp(rough,.12,.98);\n vec3 N=normalize(vec3((map.rg-.5)*vec2(.34,.49)*(1.-glass),1.));\n vec3 V=normalize(vec3(-d,.78));\n vec3 L=normalize(vec3(cue.x-.5,.49-p.y,.54));\n vec3 H=normalize(V+L);\n float nh=max(dot(N,H),0.);\n float a=rough*rough;\n float D=a*a/pow(1.+(a*a-1.)*nh*nh,2.);\n vec3 F0=mix(vec3(.045),mix(base,dye,.62)+.09,metal);\n vec3 F=F0+(1.-F0)*pow(1.-max(dot(V,H),0.),5.);\n float beam=abs(abs(d.x)-(.09+.26*cue.x+.31*d.y)+N.x*.06);\n float line=exp(-beam*(24.+110.*metal));\n float led=exp(-abs(p.y-.525-.21*edge+N.y*.04)*54.);\n float ao=1.-.24*exp(-abs(p.y-.515)*60.)-.12*rubber;\n vec3 tinted=mix(base,dye,metal*.5+glass*.22);\n vec3 ambient=tinted*ao*(1.+.07*map.b)+vec3(.02,.016,.022)*max(N.y+.18,0.);\n vec3 R=reflect(-V,N);\n vec3 trace=vec3(0.);\n vec3 Lp=normalize(vec3(cue.x-.5,.62-p.y,.72));\n vec3 La=normalize(vec3(cue.x-1.15,.18-p.y,.42));\n vec3 Lb=normalize(vec3(.55-cue.x,.4-p.y,.5));\n float shine=mix(16.,160.,metal*(1.-rough));\n trace+=vec3(1.,.9,.82)*pow(max(dot(R,Lp),0.),shine);\n trace+=dye*pow(max(dot(R,La),0.),shine*.75);\n trace+=mix(vec3(1.,.16,.07),dye,.7)*pow(max(dot(R,Lb),0.),shine*.6);\n float platter=exp(-abs(length(vec2(d.x*1.7,p.y-.6))-.1)*90.);\n trace+=dye*platter*(.45+cue.y);\n vec3 spec=F*min(6.,D)*.32*(.22+cue.y)+trace*(.1+.62*metal+.28*glass)+dye*(line*cue.z+led*cue.y)*(.04+.28*deck+.16*glass);\n color=vec4(ambient+spec,1.);\n}\n"))
  g.linkProgram(prog)
  if(!g.getProgramParameter(prog,g.LINK_STATUS))throw Error(g.getProgramInfoLog(prog))
  g.useProgram(prog)
  const loc=k=>g.getUniformLocation(prog,k)
  this.opt=loc('optics');this.cue=loc('cue');this.dye=loc('dye')
  for(let j=1;j>=0;j--){
   g.activeTexture(g.TEXTURE0+j);g.bindTexture(g.TEXTURE_2D,g.createTexture())
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)
   g.uniform1i(loc(j?'micro':'club'),j)
   if(j)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,256,0,g.RGBA,g.UNSIGNED_BYTE,studioMap())
  }
  this.gl=g
 }
 hide(){if(this.flat)this.flat.hidden=true;this.canvas.hidden=this.wall.hidden=true}
 draw(p,show,level,deck){
  const g=this.gl

  const {w,h,tall}=p
  if(this.tall!==tall){
   this.hide();this.tall=tall;this.image=new Image()
   this.image.src=tall?'assets/textures/club-portrait.webp':'assets/textures/club-wide.webp'
   this.key=''
  }
  if(!this.image.naturalWidth)return
  if(!g||!level){
   this.hide()
   if(!H.lens)return
   if(!this.flat){
    this.flat=document.createElement('canvas');this.flat.className='finish'
    document.getElementById('booth').append(this.flat)
   }
   const stamp=[w,h,H.lens,'flat'].join('/')
   if(this.key!==stamp){
    this.key=stamp
    const a=this.wall,b=this.flat,im=this.image
    const W=a.width=b.width=Math.round(740*w/Math.max(w,h)),Hh=a.height=b.height=Math.round(740*h/Math.max(w,h))
    const ctx=a.getContext('2d'),wing=(1-(tall?R(.2226*h/w,.3,.49):R(.7111*h/w,.29,.52)))*.5
    for(let i=0;i<W;i++){
     const x=i/W-.5,k=1-H.lens*.0018*(.25-x*x),u=.5-Math.abs(x*k)
     const crop=u<wing?.3*u/wing:.3+.4*(u-wing)/(1-2*wing)
     ctx.drawImage(im,(x<0?crop:1-crop)*(im.width-2),im.height*(1-k)*.5,2,im.height*k,i,0,1,Hh)
    }
    b.getContext('2d').drawImage(a,0,0)
   }
   this.flat.hidden=this.wall.hidden=false
   return
  }
  if(this.flat)this.flat.hidden=true
  const key=[w,h,H.lens,level].join('/')
  const fresh=this.key!==key
  if(fresh){
   this.key=key
   const scale=Math.min(1.45,Math.sqrt([0,340000,780000,1450000][level]/(w*h)))
   this.canvas.width=this.wall.width=Math.round(w*scale)
   this.canvas.height=this.wall.height=Math.round(h*scale)
   g.viewport(0,0,this.canvas.width,this.canvas.height)
   g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,this.image)
   g.uniform4f(this.opt,tall?R(.2226*h/w,.3,.49):R(.7111*h/w,.29,.52),H.lens/100,0,0)
  }
  const dir=show?.director
  const dye={classic:[1,.13,.11],chrome:[.35,.96,1],venom:[.74,1,.15],plasma:[.99,.36,1],lux:[1,.82,.36]}[deck]||[1,.13,.11]
  g.uniform3f(this.dye,dye[0],dye[1],dye[2])
  g.uniform4f(this.cue,.5+.44*(dir?.pan||0),.24+.65*(dir?.reflection||0),.15+.6*(dir?.power||0),0)
  g.drawArrays(g.TRIANGLES,0,3)
  if(fresh)this.wall.getContext('2d').drawImage(this.canvas,0,0)
  this.canvas.hidden=this.wall.hidden=false
 }
}

// Three linked phalanges per free finger, mirrored in the palm's local frame.
function studioFingers(ctx,time,press,light,grip){
 ctx.save()
 ctx.lineCap='round'
 for(let j=2;j>=0;j--){
  ctx.save()
  const bend=.3+grip*.65+press*(.22+j*.08)+.085*Math.sin(time*2.2+j)
  ctx.translate(-79-j*20,39+j*11)
  ctx.rotate(-.97-j*.15+bindAngle(j,bend))
  for(let k=0;k<3;k++){
   const len=[24,17,13][k]*(1-.135*j)*(1-.14*bend*k)
   const size=19-j*1.35-k*1.8
   ctx.rotate(k?bend*(.46+.085*k):0)
   const skin=ctx.createLinearGradient(0,-size/2,0,size/2)
   skin.addColorStop(0,'#ff8366');skin.addColorStop(.24,'#ed3925')
   skin.addColorStop(.65,'#992019');skin.addColorStop(1,'#4e090b')
   ce(ctx,0,1,len,1,'#460a0b',size+1.6)
   ce(ctx,0,0,len,0,skin,size)
   ce(ctx,2,-size*.35,len*.85,-size*.35,'rgba(255,215,178,'+(.18+.45*R(light))+')',1.7)
   if(k===2){
    ctx.fillStyle='#ffae965c';ctx.beginPath();ctx.ellipse(len*.8,-1,5,3.8,0,0,Math.PI*2);ctx.fill()
   }
   ctx.translate(len,0)
  }
  ctx.restore()
 }
 ctx.restore()
}
function bindAngle(j,bend){return .12*bend-.04*j}
function studioHands(c,p,t,style,light){
 const {w,h,tall}=p, unit=Math.min(w/670,h/480)
 const rise=ve((t-2.8)/.7)*(1-ve((t-8.3)/.65))
 if(!rise)return
 const knob=ve((t-3.4)/1.2),slide=ve((t-4.8)/1.1),reach=ve((t-5.8)/.8)
 const x=w*.5,y=h*.648
 c.save();c.globalAlpha=rise;c.translate(x,y);c.scale(unit,unit)
 const panel=ae(c,0,-38,0,38,'#71666a','#25232a','#100d13')
 c.shadowColor='#000';c.shadowBlur=14
 c.fillStyle=panel;c.beginPath();c.roundRect(-103,-37,206,74,9);c.fill();c.shadowBlur=0
 for(let j=-8;j<=8;j++)W(c,j*6,7,1,j%4?4:8,'#ccbdb7')
 W(c,-52,18,104,4,'#050408')
 const f=-36+72*slide
 W(c,f-8,10,16,19,'#08060a');W(c,f-7,11,14,12,'#665c60');W(c,f-1,11,2,14,'#ffd9b9')
 for(const side of [-1,1]){
  c.save();c.translate(side*74,-11);c.rotate(side<0?knob*2-1:.6)
  Tt(c,19,'#060408');Tt(c,15,ae(c,-14,0,14,0,'#473f3e','#121118','#786c69'));W(c,-1,-15,2,9,'#ffd0ac');c.restore()
 }
 for(let j=0;j<13;j++)W(c,-31+j*5,-17,3,7,j<knob*13?'#ff643e':'#381716')
 c.restore()
 for(const b of [1,-1]){
  const disc=b===1?reach:0
  const touch=b===1?knob:slide
  const a=(t-6.6)*4
  const dx=(b===1?-74+Math.sin(knob*2-1)*10:f)*unit,dy=(b===1?-19:13)*unit
  const px=x+dx*(1-disc)+disc*(w*(tall?.09:.085)-x+Math.sin(a)*unit*28)
  const py=y+dy*(1-disc)+disc*(h*.604-y+Math.cos(a)*unit*10)
  c.save();c.globalAlpha=rise;c.translate(px,py+(1-rise)*h*.38)
  c.scale(b*unit*.86,unit*.86);c.rotate((touch-.5)*.24+disc*Math.sin(a)*.12)
  re(c,-39,45,91,55,'#050206bf')
  Ps(c,style,t,b,.62,light,.12,b===1?1-disc:.6)
  c.restore()
 }
}
let studioIntro=null
function studioStart(){
 return new Promise(resolve=>{
  const stage=I('stage'),skip=I('skipSet'),start=performance.now()
  const music=Y.createBufferSource(),filter=Y.createBiquadFilter(),gain=Y.createGain()
  music.buffer=yt.song.master;filter.type='lowpass';filter.frequency.value=310
  filter.frequency.exponentialRampToValueAtTime(3400,Y.currentTime+10)
  gain.gain.value=.0001;gain.gain.linearRampToValueAtTime(.42,Y.currentTime+3)
  gain.gain.linearRampToValueAtTime(.001,Y.currentTime+11.95)
  music.connect(filter).connect(gain).connect(Wt.input)
  const crowd=Y.createBufferSource(),band=Y.createBiquadFilter(),volume=Y.createGain()
  crowd.buffer=Y.createBuffer(1,Y.sampleRate*2,Y.sampleRate)
  const samples=crowd.buffer.getChannelData(0)
  for(let j=0;j<samples.length;j++)samples[j]=(Math.random()*2-1)*(.73+.15*Math.sin(j*12.566/Y.sampleRate)+.1*Math.cos(j*22/Y.sampleRate))
  crowd.loop=true;band.type='bandpass';band.frequency.value=780;band.Q.value=.85
  volume.gain.value=.018;volume.gain.linearRampToValueAtTime(.12,Y.currentTime+8.8)
  volume.gain.linearRampToValueAtTime(0,Y.currentTime+12)
  crowd.connect(band).connect(volume).connect(Wt.input)
  music.start();crowd.start()
  kt('game');O='intro';stage.classList.add('opening');skip.hidden=false
  const finish=ok=>{
   if(!studioIntro)return
   studioIntro=null;skip.hidden=true;skip.onclick=null
   for(const node of [gain,volume]){
    node.gain.cancelScheduledValues(Y.currentTime)
    node.gain.setTargetAtTime(0,Y.currentTime,.009)
   }
   music.stop(Y.currentTime+.05);crowd.stop(Y.currentTime+.05)
   stage.classList.remove('opening')
   for(const id of ['venue','room','fans','dance','lights','booth','field','game','emblem','hands','shade']){
    const el=I(id);el.style.opacity='';el.style.filter='';el.style.transform=''
   }
   lt.reset();lt.director=new LightingDirector()
   if(!ok)kt('home')
   resolve(ok)
  }
  skip.onclick=()=>finish(true)
  studioIntro={finish,start}
 })
}
function studioFrame(now){
 const t=(now-studioIntro.start)/1000
 if(t>=12)return studioIntro.finish(true)
 const approach=ve(t/3),desk=ve((t-3)/2.8),house=ve((t-6)/2.7),pull=ve((t-9)/3)
 const room=I('venue'),move=H.camera
 studioIntro.time=t
 lt.draw(now,nt,t,hn,false,null,0,Et)
 const p=lt.p,c=lt.field
 c.clearRect(0,0,p.w,p.h)
 room.style.transform=move?'translateY('+(-10*approach*(1-house))+'%) scale('+(1.02+.48*approach-.34*house-.16*pull)+')':'none'
 room.style.opacity=.48+.52*ve(t/2.95)
 I('room').style.opacity=.13+.87*house+.62*(1-approach)
 for(const id of ['fans','dance'])I(id).style.opacity=house
 I('booth').style.opacity=.14+.86*desk
 I('lights').style.opacity=desk
 I('shade').style.opacity=.7*(1-house)
 for(let j=0;j<4;j++){
  c.save();c.globalAlpha=ve((t-3-j*.43)/.66);Ws(c,p,j,lt.accent);c.restore()
 }
 studioHands(c,p,t,lt.hand,.24+.35*desk)
 studioEntrance(c,p.w,p.h,t)
 if(pull)Rs(c,p,[0,0,0,0],hn,now,false,null,lt.hand)
 for(const id of ['emblem','game','hands'])I(id).style.opacity=ve((t-10.6)/1.4)
}

// A short approach through the service corridor. The opening frames the live rig.
function studioEntrance(c,w,h,t){
 if(t>=3)return
 const progress=H.camera?ve(t/3):.28
 c.save()
 c.globalAlpha=1-ve((t-2.28)/.72)
 c.translate(w*.5,h*.39)
 const gate=Math.min(w*.17,h*.21)*(1+progress**3*5)
 const height=h*.26*(1+progress**3*4)
 c.beginPath();c.rect(-w,-h,2*w,2*h);c.rect(-gate,-height,2*gate,2*height)
 c.clip('evenodd')
 W(c,-w,-h,2*w,2*h,ae(c,0,-h*.35,0,h*.63,'#09060a','#351013','#100609','#07050a'))
 for(let j=0;j<7;j++){
  const scale=1+j*.28+j*j*.047,x=gate*scale,y=height*scale
  c.strokeStyle='#090409';c.lineWidth=11;c.strokeRect(-x,-y,x*2,y*2)
  c.shadowBlur=14;c.shadowColor='#ff240a'
  for(const b of [-1,1]){
   ce(c,b*x,-y,b*x,-y*.32,'#ff5538',3)
   ce(c,b*x,y,b*x*.45,y,'#b41b12',2)
   ce(c,b*x,y,b*x,y*1.35,'#eb211533',6)
  }
  c.shadowBlur=0
 }
 c.restore()
}

var xa="#version 300 es\nlayout(location=0) in vec3 p;\nlayout(location=1) in vec3 normal;\nlayout(location=2) in vec3 x;\nlayout(location=3) in vec3 y;\nlayout(location=4) in vec3 z;\nlayout(location=5) in vec4 pos;\nuniform vec2 size;\nuniform vec2 surge;\nout vec3 N;\nout vec3 V;\nout float kind;\nout float trail;\nvoid main(){\n vec3 m=pos.xyz+x*p.x+y*p.y+z*p.z;\n float lens=1000./(1000.-m.z);\n V=m;\n kind=pos.w;\n vec2 view=m.xy-vec2(size.x*.5,0.);\n // The first row moves past the lens faster than the dancers behind it.\n view.x+=surge.x*(m.z+28.)*.09;\n view*=lens;\n // Roll the projection off near the top edge of the fisheye in portrait.\n float cap=size.y*.74;\n float over=max(0.,view.y-cap);\n view.y=min(view.y,cap)+over/(1.+over/(size.y*.57));\n gl_Position=vec4(view*2./size+vec2(0.,-1.),-m.z/230.,1.);\n float radius=abs(view.x)/size.x*.44+clamp((72.-m.z)*.006,0.,.66);\n trail=surge.y>0.?1.-smoothstep(.02,.23,abs(radius-surge.y)):0.;\n N=normalize(mat3(x/dot(x,x),y/dot(y,y),z/dot(z,z))*normal);\n}",La="#version 300 es\nprecision highp float;\nin vec3 N;\nin vec3 V;\nin float kind;\nin float trail;\nuniform vec3 light;\nuniform vec4 rimLight;\nuniform vec4 sweep;\nuniform vec2 size;\nout vec4 color;\nvoid main(){\n vec3 n=normalize(N);\n float h=sin(V.x*.022+light.z)*.5+.5;\n vec3 src=normalize(vec3(.7-h*1.4,.51,-1.));\n float rim=pow(1.-clamp(n.z,0.,1.),2.);\n float back=pow(max(0.,dot(n,src)),1.35);\n float side=max(0.,dot(n,normalize(vec3(sin(V.x*.023-light.z)*.97,.41,-.27))));\n float beard=fract(sin(dot(floor(gl_FragCoord.xy),vec2(23.623,67.821)))*340.78);\n vec3 lightCol=vec3(1.,.112,.045)+vec3(.3,.48,.42)*light.y;\n float wash=light.x+.78*light.y+.25*h;\n float brightness=.17+.83*kind;\n float red=(.009+rim*.115+back*.86+side*side*.27)*wash*brightness;\n // A moving rim of reflected light keeps the front of the crowd in shadow.\n vec3 edge=vec3(1.,.165,.09)*trail*(.54*rim+.38*back);\n // A pair of moving spots grazing the shoulders, viewed in reflection.\n float lx=V.x/size.x-.5;\n float inBeam=1.-smoothstep(.012,.095,abs(abs(lx)-(.235+sweep.x*.19)));\n vec3 halfVec=normalize(vec3(.74*sweep.x,.95,.28));\n float glossy=pow(max(0.,dot(n,halfVec)),11.)*(.25+.75*kind);\n float intensity=(.35+.65*inBeam)*(sweep.y*.24+sweep.z*.84+.35*sweep.w);\n edge+=vec3(1.,.092,.047)*rim*intensity*.39\n      +vec3(1.,.64,.52)*glossy*intensity;\n float pool=1.-smoothstep(.015,.115,abs(abs(lx)-rimLight.x));\n float depth=smoothstep(-30.,45.,V.z);\n float response=rimLight.y*(.24+.32*rimLight.w)+rimLight.z;\n edge+=vec3(1.,.139,.065)*response*(.32*rim+.29*back)*(1.-.39*depth);\n edge+=vec3(1.,.78,.65)*pool*response*(.29*rim+.27*glossy+.19*back);\n color=vec4(vec3(.018,.006,.009)+(.016*beard-.007)+red*lightCol+vec3(.016,.004,.0)*kind+edge,1.);\n}",Ca={head:[[0,.16,.22,.07],[.09,.255,.305,.066],[.26,.315,.38,.045],[.55,.366,.408,0],[.77,.341,.405,-.015],[.9,.252,.324,-.022],[1,.048,.045,0]],body:[[-2,.87,.49],[0,.86,.46],[.55,.868,.5],[.7,1,.534],[.85,.918,.441],[.945,.61,.364],[1,.27,.25]],oval:[[0,.04,.04],[.09,.57,.57],[.28,.884,.884],[.5,1,1],[.72,.884,.884],[.91,.56,.56],[1,.03,.03]],arm:[[0,.51,.51],[.072,.95,.95],[.29,1,1],[.59,.879,.877],[.89,.7,.711],[1,.57,.57]],palm:[[0,.77,.71],[.31,.96,.93],[.8,1,1],[1,.83,.8]],hat:[[0,.96,.94],[.13,1,1],[.61,.91,.98],[.82,.73,.77],[1,.2,.26]]};
function Ta(t,e=12){
  let n=[],s=[];
  return t.forEach(([a,o,i,r=0],l)=>{
    let c=t[Math.max(0,l-1)],f=t[Math.min(t.length-1,l+1)];
    for(let d=0;d<e;d++){
      let u=w0*d/e,p=_t(u),S=it(u),b=(p*p*(f[1]-c[1])+S*S*(f[2]-c[2]))/(f[0]-c[0]);
      if(n.push(o*p,a,i*S+r,p,-b,S),l){
        let m=(l-1)*e+d,y=(l-1)*e+(d+1)%e;
        s.push(m,m+e,y,y,m+e,y+e)
      }
    }
  }),[new Float32Array(n),new Uint16Array(s)]
}
function Ka(t,e){
  let[n,s]=Ta(e),a=t.createVertexArray();
  t.bindVertexArray(a);
  function o(c,f,d=t.STATIC_DRAW){
    let u=t.createBuffer();
    return t.bindBuffer(c,u),t.bufferData(c,f,d),u
  }
  function i(c,f,d,u,p=0){
    t.enableVertexAttribArray(c),t.vertexAttribPointer(c,f,t.FLOAT,!1,d*4,u*4),t.vertexAttribDivisor(c,p)
  }
  o(t.ARRAY_BUFFER,n),i(0,3,6,0),i(1,3,6,3),o(t.ELEMENT_ARRAY_BUFFER,s);
  let r=new Float32Array(13*2048),l=o(t.ARRAY_BUFFER,r.byteLength,t.DYNAMIC_DRAW);
  return i(2,3,13,0,1),i(3,3,13,3,1),i(4,3,13,6,1),i(5,4,13,9,1),{data:r,k:0,draw(){
    t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,this.k),t.drawElementsInstanced(t.TRIANGLES,s.length,t.UNSIGNED_SHORT,0,this.k/13),this.k=0
  }}
}
function pt(t,e,n,s,a,o=0,i=0,r=0,l=1,c=1){
  let f=_t(o),d=it(o),u=_t(i),p=it(i),S=_t(r),b=it(r),m=e[0],y=e[1],x=e[2],k=t.data,T=f*u*s,w=d*u*s,P=p*s,L=t.k;
  return k[L++]=(f*S+d*p*b)*n,k[L++]=(-d*S+f*p*b)*n,k[L++]=-u*b*n,k[L++]=w,k[L++]=T,k[L++]=P,k[L++]=(f*b-d*p*S)*a,k[L++]=(-d*b-f*p*S)*a,k[L++]=u*S*a,k[L++]=m,k[L++]=y,k[L++]=x,k[L++]=l,t.k=L,[m+w*c,y+T*c,x+P*c]
}
var xt=(t,e=0,n=0,s=0)=>[t[0]+e,t[1]+n,t[2]+s],Nn=class{
  constructor(e){
    this.canvas=e;
    let n=e.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,stencil:!1,powerPreference:"low-power"});
    if(!n)return;
    this.gl=n;
    let s=n.createProgram();
    if(n.attachShader(s,Ns(n,n.VERTEX_SHADER,xa)),n.attachShader(s,Ns(n,n.FRAGMENT_SHADER,La)),n.linkProgram(s),!n.getProgramParameter(s,n.LINK_STATUS))throw Error(n.getProgramInfoLog(s));
    n.useProgram(s),this.size=n.getUniformLocation(s,"size"),this.rim=n.getUniformLocation(s,"rimLight"),this.light=n.getUniformLocation(s,"light"),this.sweep=n.getUniformLocation(s,"sweep"),this.surge=n.getUniformLocation(s,"surge"),n.enable(n.DEPTH_TEST),this.mesh=Object.fromEntries(Object.entries(Ca).map(([i,r])=>[i,Ka(n,r)]));
    let a=127,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;
    this.people=[];
    for(let i=0;i<3;i++)for(let r=0;r<26;r++){
      let l=r>=16,c=l?r-16:r,f=i*390+(c+o()*.36)*390/(l?10:16),d=Math.abs(f%390-195)/195,u=(l?32:16)+o()*5+d*(l?6:1),p=l&&c===5;
      this.people.push({id:r,x:f,base:(l?37:56)+d*d*6+o()*10,h:u,z:l?34+c:-25+c,lead:p,phase:o()*w0,speed:o()*.49+.42,right:o(),left:o(),hair:o(),profile:o()*1.25-.625,edge:d})
    }
    e.addEventListener("webglcontextlost",()=>{
      this.gl=null,e.hidden=!0
    })
  }
  person(e,n,s,a){
    let o=this.mesh,{h:i,id:r,z:l,phase:c,base:f}=e,d=this.loop?c+it(n*Ze*.5+c)*1.13:n*e.speed+c,u=n*w0+c*.28,p=_t(u*.5)*.11+it(d)*.17,S=(.44+.69*s)*(.2*_t(u+.95)+.09*it(u/2)+s*.3*Math.max(0,it(u+1))**2),b=0;
    if(a){
      let{track:L,jump:h,build:g,kick:v}=a,K=L==="drift"?.5:L==="cross"?1:.75;
      p+=(1-K)*it(n*Ze*.5+c*.2)*.38;
      let B=n-(l>0?0:.08)-c*.017,$=B-Math.floor(B),C=e.speed>.64||!(Math.floor(B)&1)?1:.38,E=R($/(.56+e.speed*.21));
      b=4*E*(1-E)*h*C;
      let A=h*C*it(R(($-.72)/.28)*Ze);
      S=S*(.55+K*.45)*(1-h*.65)+b*(.48+.28*K)-.19*A-g**2*.27-v*.055-(a.audio?.punch??0)*.083,S=Math.min(S,(88-f)/i-.49*s)
    }
    let m=it(d)*.079+.074*it(u*.25+c),y=[e.x+p*i,f+i*(S+s*.49),l],x=xt(y,0,-1.12*i,0),k=.74+.16*e.edge;
    pt(o.body,xt(x,-m*1.8*i,-1.32*i),k*i,1.53*i,i*.83,m,0,e.profile,.15),pt(o.arm,xt(x,0,-.18*i),.24*i,.72*i,.276*i,m,.09,0,.7);
    let T=.14*_t(u+.9)+.09*it(d*1.5),w=xt(x,m*.71*i,.29*i,.12*i),P=pt(o.head,w,i,i,i,m*1.58,T,e.profile,.52,.62);
    if(e.hair>.88)pt(o.hat,P,.39*i,.433*i,.43*i,m,T,e.profile,.18),pt(o.oval,xt(P,.32*i*it(e.profile),-.038*i,.321*i),.43*i,.092*i,.425*i,m,.073,e.profile,.25);else if(pt(o.oval,xt(P,0,-.086*i,-.099*i),.39*i,i*(.58+e.hair*.1),.43*i,m,T,e.profile,.21),e.hair<.33)pt(o.arm,xt(P,i*.07*it(d),-.946*i,-.185*i),.486*i,1.04*i,.393*i,m+.042*_t(d-.39),T,e.profile,.1),r%3===0&&pt(o.oval,xt(P,-.123*i,.28*i,-.083*i),.25*i,.433*i,.211*i,m,0,0,.22);else if(e.hair<.61)for(let L=0;L<6;L++)pt(o.oval,xt(P,i*.25*_t(L),i*.077*it(L),i*.25*it(L)),.186*i,i*(.45+.06*_t(3*L)),.179*i,-.16+it(L)*.45,T,0,.16);
    for(let L of[-1,1]){
      let h=e.lead&&L===1?.75:(L===1?e.right:e.left)*(l>0?.76:.95),g=it(.46*d+.5*L+r),v=a?.42*a.lift+.28*a.jump+b*.15-.13*a.build:0,K=e.lead&&L===1?.98:R(2.4*(h+.4*s+.09*g+v-.58));
      if(K<.02)continue;
      let B=xt(x,L*.69*i,0,.01*i),$=it(d+L)*.217+it(u*.5+.52*L)*.068-(e.lead?.17:0),C=L*(2.18-1.88*K+.111*g-.14*b)+$,E=.58*g+.15+b*(.51*R((g+.55)*2)-.25),A=pt(o.arm,B,i*.217,i*1.23,i*.179,C,E,0,.68,.94);
      pt(o.oval,xt(B,0,-.176*i),.22*i,.41*i,.209*i,C,E,0,.29),C=C*.38-L*(.91-.63*K)+$*.85;
      let Z=pt(o.arm,A,i*.158,i*1.13,i*.143,C,E*.6+.32,0,.9,.95);
      (r+L)%3===0&&pt(o.palm,xt(Z,0,-.127*i),i*.136,i*.102,i*.137,C,E*.6+.32,0,.15);
      let M=C*.64+it(n*(this.loop?Ze*.5:2)+c)*.134,V=(r*3+L+2)%7,J=e.lead||V<4,N=V===4,X=pt(o.palm,Z,.195*i,i*(J?.36:.384),.094*i,M,.13,.48*L,.98,.89);
      pt(o.oval,xt(Z,-L*.104*i,.07*i),.066*i,.244*i,.068*i,M-L*.514,.04,.1,.84);
      for(let q=0;q<4;q++){
        let j=J||N&&q>0,D=xt(X,L*(q-1.5)*.071*i,0,.01*i*(q-1)),st=M+(q-1.5)*L*(j?.042:.159),vt=pt(o.palm,D,.041*i,i*(j?.113:.156),.046*i,st,j?.84:.08,0,.96,.9);
        pt(o.oval,vt,.032*i,i*(j?.096:q===3?.116:.168),.037*i,st+.027,j?1.712:.37,0,.98)
      }
    }
  }
  draw(e,n,s,a,o=null){
    let{gl:i,canvas:r}=this;
    if(!i||r.hidden)return;
    let l=r.width,c=r.height;
    i.viewport(0,0,l,c);
    let f=l/c>4,d=f?1170:390;
    i.uniform2f(this.size,d,f?209:155),i.uniform2f(this.surge,o?.sway??0,o?.wave??0);
    let u=o?.audio;
    const dmx=o?.director;
    i.uniform4f(this.rim,dmx?.spot??0,dmx?.power??0,dmx?.reflection??0,dmx?.skill??0);
    i.uniform4f(this.sweep,u?.pan??0,u?.high??0,o?.impact??0,u?.punch??0),i.uniform3f(this.light,s,a,this.loop?it(e*Ze*.5):e*.36),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT);
    for(let p of this.people){
      if(!f&&p.x>=390)break;
      this.person(p,e,n,o)
    }
    for(let p of Object.values(this.mesh))p.draw()
  }
};

var Ds="assets/textures/crowd-sheet-1.webp";
var Os="assets/textures/crowd-sheet-2.webp";
var Gs="assets/textures/crowd-sheet-3.webp";
var rt=t=>document.getElementById(t),{min:Pt,max:Ft,round:Dn,sin:Gn,PI:U0}=Math,Pa=(t,e,n)=>t+(e-t)*n;
function Je(t,e,n,s=1){
  let a=t.canvas;
  a.width!==Dn(e*s)&&(a.width=Dn(e*s)),a.height!==Dn(n*s)&&(a.height=Dn(n*s)),t.setTransform(s,0,0,s,0,0)
}
function le(t,e,n,...s){
  let a=t.createLinearGradient(0,e,0,n);
  for(let[o,i]of s)a.addColorStop(o,i);
  return a
}
function ce(t,e,n,s,a,o,i=1){
  t.beginPath(),t.moveTo(e,n),t.lineTo(s,a),t.lineWidth=i,t.strokeStyle=o,t.stroke()
}
function re(t,e,n,s,a,o){
  t.save(),t.translate(e,n),t.scale(s,a);
  let i=t.createRadialGradient(0,0,0,0,0,1);
  i.addColorStop(0,o),i.addColorStop(1,"#ff0c0300"),t.fillStyle=i,t.fillRect(-1,-1,2,2),t.restore()
}
function jn(t){
  return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296
}
function Aa(t,e,n,s){
  let a=jn(1026),o=Pt(e,n)*.0015,i=e*.5,r=s?4:8;
  t.clearRect(0,0,e,n);
  for(let l=0;l<6e3;l++){
    let c=l%2,f=a(),u=(c?e:n)*f,S=o*(.7+r*Math.pow(2*f-1,8)+Gn(u*.14)*.3)*a()**2,b=l%4<2?S:(c?n:e)-S;
    t.fillStyle=a()>.44?"#ffe2d444":"#170b0b99",t.fillRect(c?u:b,c?b:u,(.3+a()**4*2.7)*o,(.3+a()**3*1.55)*o)
  }
  for(let l=0;l<550;l++){
    let c=a()<.5?-1:1,f=a()<.5,d=i+c*e*(.5-.06*a()**3),u=(f?0:n)+(f?1:-1)*n*a()**3*.13;
    ce(t,d,u,d+o*(a()-.48)*14,u+o*(a()-.48)*9,"#efcaad46",o*a())
  }
}
function fn(t,e,n,s,a){
  for(let o=0;o<=12;o++){
    let i=Pa(s,a,o/12);
    t.lineTo(e.at(n,i),e.y(i,n))
  }
}
function Ve(t,e,n,s,a,o){
  t.beginPath(),fn(t,e,n,a,o),fn(t,e,s,o,a),t.closePath()
}
function Lt(t,e,n){
  t.strokeStyle=e,t.lineWidth=n,t.stroke()
}
function wa(t,e){
  let{w:n,h:s,at:a,y:o,start:i,padHeight:r}=e,l=e.padTop+r*.3,c=(l-i)/e.range,f=Ft(.9,Pt(n,s)*.0023);
  t.save(),Ve(t,e,0,z,0,c),t.fillStyle=le(t,i,l,[0,"#050204de"],[.2,"#0e0406d0"],[.64,"#0d0305a0"],[1,"#080204cc"]),t.fill(),t.clip();
  for(let p=0;p<z;p++){
    let S=p+.5;
    t.save(),t.globalCompositeOperation="screen",re(t,a(S,1),o(1,S),e.width*.138,e.range*.92,"#c5151624"),t.restore();
    for(let b of[-1,1]){
      let m=S+b*.42;
      Ve(t,e,m,m+b*.08,0,c),t.fillStyle=le(t,i,l,[0,"#18040700"],[.35,"#0500036a"],[1,"#020002bd"]),t.fill()
    }
  }
  let d=jn(130);
  for(let p=0;p<n*5;p++){
    let S=d(),b=d()*4;
    t.fillStyle=d()>.56?"#ffb9ac11":"#0000004a",t.fillRect(a(b,S),o(S,b),.6+d(),d()*2)
  }
  t.restore();
  let u=le(t,i,l,[0,"#ffb5a535"],[.3,"#ecaa9854"],[.7,"#ffcec1a8"],[.92,"#ffb4ad"],[1,"#ff857819"]);
  for(let p=0;p<=z;p++)t.beginPath(),fn(t,e,p,0,c),Lt(t,"#190002dd",f*3.1),Lt(t,u,p===0||p===4?f*1.55:f);
  t.save(),t.beginPath();
  for(let p=0;p<=48;p++)t.lineTo(a(p/12,1),o(1,p/12));
  t.shadowBlur=r*.21,t.shadowColor="#ff0514",Lt(t,"#fa0006aa",r*.088),Lt(t,"#ff3029",r*.064),Lt(t,"#ffece0",Ft(1.35,r*.032)),t.restore()
}
function _s(t,e,n,s,a,o,i,r){
  let l=e-s*.5,c=l+s,f=l+o-s*i/2,d=c+o+s*i/2,u=n+a;
  t.beginPath(),t.moveTo(l+r,n),t.lineTo(c-r,n),t.quadraticCurveTo(c,n,c+(d-c)*.15,n+r),t.lineTo(d-(d-c)*.15,u-r),t.quadraticCurveTo(d,u,d-r,u),t.lineTo(f+r,u),t.quadraticCurveTo(f,u,f-(f-l)*.15,u-r),t.lineTo(l+(f-l)*.15,n+r),t.quadraticCurveTo(l,n,l+r,n),t.closePath()
}
function Ws(t,e,n,s,a=0){
  let o=e.padWidth/z,i=(n-1.5)/1.5,r=o*.18*i,l=o*.88,c=e.padHeight*.745,f=Pt(l*.08,c*.122),d=s??"#ff1012";
  t.save(),t.translate(e.w/2+(n-1.5)*o,e.padTop-e.bow*.76*i*i),t.rotate(-i*.074);
  let u=(b,m,y,x,k)=>{
    _s(t,-r/2,b,l+m,c,r,.11,f),t.fillStyle=y,t.fill(),x&&Lt(t,x,k)
  },p=Ft(.8,Pt(l,c)*.027);
  if(a){
    t.globalAlpha=a,u(0,0,le(t,0,c,[0,d+"2a"],[1,d+"ed"]),"#ffd8b9",p*1.5),re(t,r/2,c,l*.66,c*.56,"#fff2e3"),t.restore();
    return
  }
  t.shadowColor="#000";t.shadowBlur=c*.18
  u(c*.33,3*p,"#060306","#120204",p);t.shadowBlur=0
  u(c*.29,2*p,le(t,0,c*1.25,[0,"#282129"],[.65,"#14070b"],[1,"#390407"]),"#594048",p*.75)
  t.shadowColor=d;t.shadowBlur=c*.23
  u(c*.245,p,d,d,p*1.55)
  t.shadowBlur=0
  u(c*.19,0,"#21080d","#f94b36",p*.7)
  u(c*.11,0,le(t,0,c,[0,"#493c40"],[.6,"#21191e"],[1,"#5a2926"]),"#a85d55",p)
  u(0,-p*1.6,le(t,0,c,[0,"#2e292e"],[.28,"#18151a"],[.68,"#30232a"],[1,"#69413a"]),s??"#e96456",p*1.1)
  t.save(),t.clip(),re(t,r*.1,c*.18,l*.58,c*.9,"#d5a39a36"),re(t,r/2,c*.88,l*.56,c*.35,d+"70");
  let S=jn(680+n);
  for(let b=0;b<l*10;b++)t.fillStyle=S()<.4?"#ffe2ce1a":"#10000555",t.fillRect(l*(S()-.5),S()*c,S()*1.7,S()*1.9);
  t.restore(),re(t,r/2,c*1.2,l*.56,c*.15,d+"ee"),ce(t,r/2-l*.41,c,r/2+l*.41,c,"#ffddd9ca",p*.76),ce(t,r/2-l*.36,c*1.183,r/2+l*.36,c*1.183,"#ffefddc9",p*.79),t.restore()
}
// Cached 3D-looking note sprites: bevel, sidewalls and separate luminous base.
function js(hit){
  const c=document.createElement("canvas").getContext("2d");
  c.canvas.width=440;c.canvas.height=182;c.translate(220,79);c.lineJoin="round";
  function shape(y,scale=1){
    c.beginPath();c.moveTo(-92*scale,y-26);c.lineTo(92*scale,y-26);
    c.lineTo(132*scale,y+26);c.lineTo(-132*scale,y+26);c.closePath()
  }
  shape(22,1.05);c.shadowColor="#ff070d";c.shadowBlur=28;
  c.fillStyle="#270006";c.fill();Lt(c,"#f00716",12)
  c.shadowBlur=0;shape(18,1.02);
  c.fillStyle=le(c,-10,47,[0,"#472329"],[.65,"#160308"],[1,"#ff2518"]);c.fill();Lt(c,"#ff8370",4);
  shape(8);c.fillStyle="#592322";c.fill();Lt(c,"#9e403b",4)
  shape(0);c.fillStyle=le(c,-26,26,[0,hit?"#de524a":"#492326"],[.36,hit?"#722020":"#24161e"],[1,"#9a3931"]);c.fill();Lt(c,hit?"#fff0d9":"#ff8b79",6);
  shape(-2,.90);c.fillStyle=le(c,-27,25,[0,"#33252c"],[.5,"#5c3736"],[1,hit?"#b65b44":"#532425"]);c.fill();Lt(c,"#ffb9a2",2);
  ce(c,-89,-25,89,-25,"#fff9e7",3.5);ce(c,-127,26,127,26,"#fff0d9",4.2);ce(c,-126,49,126,49,"#ff8864",3);
  c.save();shape(-2,.9);c.clip();const rng=jn(679);for(let i=0;i<800;i++){c.fillStyle=i%2?"#ffe1c81b":"#00000030";c.fillRect((rng()-.5)*250,(rng()-.5)*54,1+rng()*4,.8)}c.restore();
  return c.canvas
}
function Ua(t,e,n,s,a,o,i){
  if(s<=0)return;
  let r=n.side+.5,l=e.at(r,s),c=e.y(s,r),f=e.extent(s)/z*(n.len?.73:.69),d=Pt(e.padHeight*.32,e.width*.053)*(.34+.66*s);
  if(t.save(),t.globalAlpha=R((s-.023)*17)*R((1.12-s)*11),n.len&&s>a){
    let u=e.y(a,r);
    if(Ve(t,e,r-.204,r+.204,a,s),t.fillStyle=le(t,u,c,[0,a===0?"#ff080500":"#ee0514a3"],[.33,"#f4000ca6"],[.85,o?"#ff4a38":"#ff0811"],[1,"#ffaea1"]),t.fill(),Ve(t,e,r-.09,r+.09,a,s),t.fillStyle=le(t,u,c,[0,"#ff030300"],[.67,"#ff463221"],[1,"#fff1c8b7"]),t.fill(),a>.02){
      let p=e.extent(a)/z*.42;
      ce(t,e.at(r,a)-p/2,u,e.at(r,a)+p/2,u,"#fff2ea",Ft(1.7,d*.193))
    }
  }
  t.translate(l,c),t.rotate(-.048*(r-2)*s),t.save(),t.globalAlpha*=.23,t.translate(0,d*.9),t.scale(1,-.48),t.drawImage(i[o?1:0],-f*.84,-d*1.75,f*1.68,d*3.5),t.restore(),t.drawImage(i[o?1:0],-f*.84,-d*1.75,f*1.68,d*3.5),t.restore()
}
function Za(t,e,n,s,a,o){
  let i=1-Math.sqrt(a),r=jn(353+o);
  t.save(),t.translate(e,n),t.globalAlpha=a**.39,t.globalCompositeOperation="lighter";
  for(let l=0;l<21;l++){
    let c=(r()-.5)*2.76,f=s*(.12+r()**2*.78)*(.55+i*1.7),d=Gn(c)*f,u=-Math.cos(c)*f+s*.34*i*i,p=.5+r()*.45;
    ce(t,d*p,u*p,d,u,l%3?"#ff442bbf":"#ffddd4cc",Ft(.72,r()*s*.023))
  }
  re(t,0,0,s*.68,s*.35,"#ffe7c0e0"),t.restore()
}
function Ja(t,e,n){
  let s=1-n,a=e.padHeight*(.28+.58*s);
  t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=Math.sin(n*U0)**.52;
  for(let o of[0,z]){
    let i=o?1:-1,r=e.at(o,s),l=e.y(s,o);
    re(t,r+i*a*.48,l,a*2.7,a*1.16,"#ff0c049c"),re(t,r,l,a*1.3,a*.16,"#ffc399e0"),t.beginPath(),fn(t,e,o,Ft(0,s-.07),Pt(1,s+.11)),Lt(t,"#ff3217",a*.101),Lt(t,"#ffede3",a*.034)
  }
  t.restore()
}
function Va(t,e,n,s,a,o,i,r,l,c){
  let{at:f,padHeight:d}=e,u=e.padWidth/z;
  if(n){
    let p=n.set.beat*(e.tall?3.85:4.15)*(n.set.travel||1),S=b=>{
      let m=1+(s-b)/p;
      return m>1?1+1.18*(m-1):R(m)**1.17
    };
    for(let b=n.set.notes.length-1;b>=0;b--){
      let m=n.set.notes[b];
      if(n.grade.has(m.id)||m.b*n.set.beat-s>p)continue;
      let y=n.active[m.side]?.note.id===m.id,x=y?1:S(m.b*n.set.beat);
      Ua(t,e,m,x,m.len?S(te(m)):x,y,l)
    }
  }
  for(let p=0;p<z;p++){
    let S=n?.active[p],b=Ft(a[p],S?.92:o[p]?.45:0),m=f(p+.5,1),y=e.y(1,p+.5);
    if(b>.003&&(t.save(),t.globalAlpha=b*(i?.5:1),n&&(c[p]||S)&&(re(t,m,y,u*.75,d*.45,r??"#ff271c"),ce(t,m-u*.31,y,m+u*.31,y,"#fff3ed",Ft(1.6,d*.046))),t.restore(),Ws(t,e,p,r,b)),!n)continue;
    !i&&a[p]>.003&&c[p]&&Za(t,m,y,d,a[p],p);
    let x=n.feedback;
    if(x&&x.side===p&&x.n>=3&&s-x.time<.45){
      t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=R(1-(s-x.time)/.45)*.55,re(t,m,y,u*.9,d*1.4,"#ff2418"),t.restore()
    }else if(x&&!x.n&&x.side===p&&s-x.time<.21){
      t.save(),t.globalAlpha=R(1-(s-x.time)/.21),ce(t,m-u*.4,y,m+u*.4,y,"#fc2419",d*.065),t.restore()
    }
    if(x&&x.n===3&&x.side===p){
      let age=R((s-x.time)/.34);
      if(age>=0&&age<1){
        t.save(),t.translate(m,y),t.globalCompositeOperation="lighter",t.globalAlpha=(1-age)*.9;
        t.strokeStyle="#fff3d6",t.lineWidth=d*.018*(1-age+.22),t.beginPath(),t.arc(0,0,u*.12+u*.85*age,0,U0*2),t.stroke();
        for(let ray=0;ray<12;ray++){
          let angle=ray*U0*2/12,dist=u*.18+u*.42*age;
          t.fillStyle=ray%3?"#ff281d":"#fff7dc",t.beginPath();
          t.arc(Math.cos(angle)*dist,Math.sin(angle)*dist,d*.018*(1-age)+.8,0,U0*2),t.fill()
        }
        t.restore()
      }
    }
  }
}
function Qa(t,e,n,s,a,o){
  let{w:i,h:r,range:l,start:c,at:f,y:d,padHeight:u}=e,{red:p,warm:S}=Ot(),{pan:b,pulse:m,punch:y,level:x,high:k}=n.audio,T=(.31+.22*n.director.reflection+.46*x+.21*n.heat+.16*m)*(1-.89*n.dim),w=R(n.impact+.35*n.jump+.4*y+.26*n.clap+.23*k);
  t.save(),t.globalCompositeOperation="lighter",t.save(),Ve(t,e,0,z,0,1),t.clip(),t.translate(i*.5,c),t.scale(1,-1);
  let P=o?1:38;
  for(let B=0;B<P;B++){
    let $=B/P,C=(B+1)/P,E=e.extent(o?.31:($+C)*.5)*1.46,A=s.height*(.846-.78*C),Z=s.height*.78/P,M=(b*.04+n.sway*.1)*E*(.36+$);
    t.globalAlpha=R((.093+T*.29+w*.06)*(o?.72:1-.61*$)),t.drawImage(s,0,A,s.width,Z,M-E*.5,-C*l,E,l/P+.12)
  }
  t.restore();
  let L=n.b-Math.floor(n.b),h=Ft(.8,Pt(i,r)*.00165),g=n.b/4%1;
  for(let B=0;B<=4;B++){
    let $=B===0||B===4,C=B<2?-1:1,E=.52+.423*Gn(g*U0*2+C*1.03+B*.72),A=f(B,E),Z=d(E,B),M=u*(.4+.88*E),V=R(T*($?.82:.4)+w*.26);
    if(t.globalAlpha=V,t.beginPath(),fn(t,e,B,Ft(0,E-.11),Pt(.99,E+.11)),Lt(t,"#ee28189e",h*($?3.15:1.55)),Lt(t,"#ffecdb",h*.76),U(t,p,A,Z,M*.32,M*.34,V*.71),U(t,S,A,Z,M*.49,M*.018,V),!o||$){
      let J=1-L*.94,N=f(B,J),X=d(J,B),q=T*(.24+m*.57+.22*n.jump);
      U(t,p,N,X,M*.19,l*.24,q*.67),U(t,S,N,X,M*.21,h*1.35,q)
    }
  }
  let v=e.padWidth/4;
  for(let B=0;B<4;B++){
    let $=B+.5,C=a[B],E=f($,1),A=d(1,$),Z=(B-1.5)/1.5,M=i*.5+(B-1.5)*v,V=e.padTop-e.bow*.76*Z**2,J=R(.19*T+.47*w+.21*m+.37*C);
    U(t,p,E,A,v*.78,u*.49,J),C>.015&&(t.save(),Ve(t,e,B+.09,B+.91,.05,1),t.clip(),t.translate(E,A),t.rotate(Math.atan2(E-i*.5,l+e.extent(0)*l/(e.width-e.extent(0)))*-1),U(t,p,0,0,v*.48,l*(1-C*.42),C*.66),U(t,S,0,0,v*.15,l*.45,C*.38),t.restore());
    let N=R(1.7*b-1.05*(B-1.5),-1.18,1.18),X=J*(1.12-.63*Math.abs(N)),q=v*.18*Z;
    if(t.save(),t.translate(M,V),t.rotate(-Z*.074),U(t,p,q*.32,u*1.028,v*.75,u*.31,.22+J*.88),U(t,S,q*.5,u*.91,v*.5,u*.05,J*.69),U(t,S,v*.34*N-q*.5,u*.015,v*.44,u*.045,X),!o){
      _s(t,-q/2,0,v*.83,u*.745,q,.11,Pt(v*.066,u*.09)),t.clip();
      let j=v*(N*.48-.19)-q/2,D=t.createLinearGradient(j,0,j+v*.34,u*.14);
      D.addColorStop(0,"#ff8a7600"),D.addColorStop(.38,"#ffcccc28"),D.addColorStop(.43,"#ffedcd8c"),D.addColorStop(.45,"#ffd3c52f"),D.addColorStop(.7,"#ffd0cd42"),D.addColorStop(1,"#ffb19400"),t.fillStyle=D,t.globalAlpha=R(.31*T+.58*X),t.fillRect(-v*.6,0,v*1.2,u*.8)
    }
    t.restore()
  }
  let K=2+1.89*b;
  if(U(t,S,f(K,1),d(1,K),e.width*.32,u*.036,R(.41*T+.79*w)),n.impact>.02||y>.15)for(let B of[-1,1]){
    let $=i*(.5+.49*B);
    U(t,p,$,r*.55,i*.21,r*.68,.14*y+.28*n.impact)
  }
  t.restore()
}
var On=class{
  constructor(){
    this.director=new LightingDirector();
    try{this.finish=new StudioFinish()}catch(error){console.warn(error.message)}
    this.auto=this.level=2;this.fast=0;
    this.atmosphere=new Atmosphere(rt("atmosphere"));
    this.rig=rt("rig").getContext("2d"),this.back=rt("lights").getContext("2d"),this.field=rt("field").getContext("2d"),this.static=document.createElement("canvas").getContext("2d"),this.fallback=rt("dance").getContext("2d"),this.edge=rt("edge").getContext("2d"),this.bpm=126,this.sheets=[],this.tiles=[js(!1),js(!0)],this.reset();
    try{
      this.crowd=new Nn(rt("fans"))
    }catch(n){
      console.warn("3D",n.message)
    }
    this.resize();
    let e=new ResizeObserver(()=>this.resize());
    e.observe(rt("stage")),e.observe(rt("hands"))
  }
  reset(){
    this.heat=.35,this.glow=Array(z).fill(-1e3),this.scored=Array(z).fill(!1),this.pressure=Array(z).fill(.65),this.lastLight=this.lastCrowd=this.lastFrame=-100,this.layer=null
  }
  quality(e){
    this.low!==e&&(this.low=e,this.resize())
  }
  strike(e,n=!1){
    this.scored[e]=n,this.glow[e]=performance.now()
  }
  resize(){
    let e=rt("stage").getBoundingClientRect(),n=rt("hands").getBoundingClientRect();
    if(!n.width||!e.width)return;
    let{width:s,height:a}=e,o=matchMedia("(max-aspect-ratio:11/10)").matches;
    this.p=Ys(s,a,n.top-e.top,n.width,n.height,o);
    let i=Pt(devicePixelRatio||1,this.low?1.2:2,Math.sqrt(235e4/(s*a)));
    Je(this.rig,s,a*.5,Pt(this.low?.75:1.65,i)),Je(this.back,s,a*.83,Pt(this.low?.85:1,i)),Je(this.field,s,a,i),Je(this.static,s,a,i),Je(this.edge,s,a,i),Aa(this.edge,s,a,o);
    let r=rt("fans");
    r.width=o?600:1040,r.height=o?214:169,Je(this.fallback,o?468:936,o?175:151),this.reset()
  }
  laneAt(e,n){
    let s=rt("stage").getBoundingClientRect();
    return this.p.laneAt(e-s.left,n-s.top)
  }
  crowdDraw(e,n,s,a,o){
    let i=this.low||!this.crowd?.gl;
    if(rt("fans").hidden!==i&&(rt("fans").hidden=i,rt("dance").hidden=!i),!i){
      this.crowd.draw(e,n,s,a,o);
      return
    }
    this.sheets.length||(this.sheets=[Ds,Os,Gs].map(c=>{
      let f=new Image;
      return f.src=c,f
    })),rt("dance").hidden=!1;
    let r=this.fallback;
    r.clearRect(0,0,r.canvas.width,r.canvas.height);
    let l=this.sheets[n<.28?0:n<.73?1:2];
    if(l.naturalWidth)for(let c=0;c<(this.p.tall?1:3);c++){
      let f=((Math.floor(e*8)+c*8)%32+32)%32;
      r.drawImage(l,468*(f%8),204*Math.floor(f/8),468,204,c*316,r.canvas.height-(this.p.tall?188:136)-(o?.jump??0)*11*Ft(0,Gn(e*2*U0-c*.56)),this.p.tall?468:322,this.p.tall?204:142)
    }
  }
  draw(e,n,s,a,o=!1,i=null,r=0,l=null){
    let{w:c,h:f}=this.p,d=n?s/n.set.beat:i??e*this.bpm/6e4,u=n&&!o?Xs(n,s,r,l):null,p=e-this.lastFrame;
    this.lastFrame=e;
    if(u)this.director.update(u,n,H.flashes/100).quality=this.level;
    if(e-this.lastLight>=lightLevels[this.level][4]){
      const gpu=!!u&&!this.canvasOnly&&this.atmosphere.draw(this.p,u,this.level);
      this.atmosphere.canvas.hidden=!gpu;
      hs(this.rig,this.p,u,this.low,gpu,this.level);
      this.back.clearRect(0,0,c,f*.83);
      Ts(this.back,this.p,d,u,this.low,this.disc,this.deck);
      if(u)smokeFixtures(this.back,c,f,u,this.level);
      this.finish?.draw(this.p,u,this.canvasOnly?0:this.level,this.deck)
      this.lastLight=e;
    }
    let S=u?.heat??(n?.18+n.energy*.46:.44);
    this.heat+=R(p/350)*(S-this.heat);
    let b=this.glow.map(y=>R(1-(e-y)/244)**2),m=u&&H.camera&&qs(u,this.p.tall);
    const target=(b[3]+b[2]-b[0]-b[1])*.35
    this.follow=(this.follow||0)+(target-(this.follow||0))*R(p/125)
    if(m){
      const breath=Math.sin(s*1.52),bass=u.audio.low||0
      m.venue+=' translate('+this.follow.toFixed(3)+'%,'+(.18*breath+.21*bass).toFixed(3)+'%) scale('+(1.014+.009*bass+.006*u.heat+.017*u.impact).toFixed(4)+')'
    }
    if(rt("venue").style.transform=m?.venue??"none",rt("judge").style.transform="none",rt("room").style.transform=m?.room??"none",rt("fans").style.transform=rt("dance").style.transform=m?.audience??"none",rt("shade").style.opacity=u?(u.dim*.82).toFixed(3):"0",e-this.lastCrowd>=(this.low?55:29)&&(this.crowdDraw(o?d*.22:d,this.heat,.63+this.heat*.59,u?u.impact*.8+u.clap*.17+u.audio.high*.11+u.audio.punch*.14+(u.jump||0)*.95+(u.perfect?.6:0):0,u),this.lastCrowd=e),this.layer!==!!n){
      this.static.clearRect(0,0,c,f),n&&wa(this.static,this.p);
      for(let y=0;y<z;y++)Ws(this.static,this.p,y,this.accent);
      this.layer=!!n,this.dirty=!0
    }
    if(n||this.dirty||b.some(y=>y>0)||a.some(Boolean)){
      let y=this.field;
      y.clearRect(0,0,c,f),y.drawImage(this.static.canvas,0,0,c,f)
      if(u&&!this.finish?.gl){
        const pan=u.director.pan
        for(const sign of [-1,1])re(y,c*(.5+sign*(.39+.055*pan)),f*.61,c*.095,f*.025,'rgba(255,118,79,'+(.07+.23*u.director.reflection)+')')
      }
      if(!o)for(let k=0;k<4;k++){
        const depth=Math.max(b[k],a[k]?1:0)
        if(depth>.03){y.save();y.translate(0,depth*this.p.padHeight*.055);Ws(y,this.p,k,this.accent);y.restore()}
      }
      u&&(Qa(y,this.p,u,this.rig.canvas,b,this.low),u.wave&&Ja(y,this.p,u.wave)),Va(y,this.p,n,s,b,a,o,this.accent,this.tiles,this.scored),n&&Rs(y,this.p,b,a.map((x,k)=>x||!!n.active[k]),e,o,u,this.hand,this.pressure),this.dirty=b.some(x=>x>0)||a.some(Boolean)
    }
  }
};

var I=t=>document.getElementById(t),so="voltage.four.v6",H={camera:true,lens:30,cinema:true,volume:94,muted:!1,music:!0,offset:0,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches,lite:!1,graphics:-1,flashes:70,difficulty:"Normal",tutorialSeen:!1,track:Mt[0].id,playable:Mt[0].id,...Object.fromEntries(Mt.map(t=>[t.id,0]))};
try{
  let t=JSON.parse(localStorage.getItem(so))||JSON.parse(localStorage.getItem("voltage.basement.v4"))||{};
  for(let e of Object.keys(H))typeof t[e]==typeof H[e]&&(H[e]=t[e])
}catch{}
if(H.lite)H.graphics=0;
if(![-1,0,1,2,3].includes(H.graphics))H.graphics=-1;
if(![0,35,70,100].includes(H.flashes))H.flashes=70;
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
    t.classList.remove("hold"),F(t.querySelector("span"),Z0[e]),t.setAttribute("aria-label","Play "+Z0[e])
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
for(const id of ['camera','cinema','lens'])I(id).onchange=e=>{
  H[id]=id==='lens'?+e.target.value:e.target.checked;Dt()
}
function Dt(){
  for(const id of ['camera','cinema'])I(id).checked=H[id]
  I('lens').value=H.lens
  I("sound").querySelector("use").setAttribute("href",H.muted?"#silent":"#speaker"),I("sound").setAttribute("aria-label",H.muted?"Unmute":"Mute"),I("volume").value=H.muted?0:H.volume,I("volume").style.setProperty("--value",I("volume").value+"%"),F(I("volValue"),I("volume").value+"%"),I("offset").value=H.offset,I("offset").style.setProperty("--value",(H.offset+150)/5.5+"%"),F(I("offValue"),(H.offset>0?"+":"")+H.offset+" ms"),I("musicEnabled").checked=H.music,I("reduce").checked=H.reduce,I("lite").value=H.graphics,I("flashes").value=H.flashes,lt.level=H.graphics<0?lt.auto:H.graphics,I("stage").toggleAttribute("data-reduce",H.reduce),I("stage").toggleAttribute("data-lite",H.lite||Be),H.reduce&&e0.stopMotion(),lt.quality(H.lite||Be),Wt&&Wt.level.gain.setTargetAtTime(H.muted?0:H.volume/100,Y.currentTime,.012),Bt(),s0()
  document.querySelectorAll("[data-difficulty]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.difficulty===H.difficulty)))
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
  e.buffer=yt.snap,n.gain.value=t,e.connect(n),n.connect(Wt.input),e.start()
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
    ct.strike(e),lt.strike(e.side,!0);
    e.n==null&&spawnPadEffect(e.side,"touch");
    return
  }
  ct.grade(e),e.tail&&e.n&&lt.strike(e.side,!0)
  if(e.n&&e.side!=null)spawnPadEffect(e.side,e.n===3?"perfect":e.n===2?"great":"good")
}
function V0(){
  ct&&gt&&gt.pump(ct)
}
function spawnPadEffect(side,quality="touch"){
  if(H.reduce||O!=="game")return;
  let pad=Me[side],stage=I("stage").getBoundingClientRect(),rect=pad.getBoundingClientRect();
  let layer=I("feedbackLayer");
  let burst=document.createElement("div");
  burst.className="pad-impact "+quality;
  burst.style.left=(rect.left-stage.left+rect.width*.5)+"px";
  burst.style.top=(rect.top-stage.top+rect.height*.5)+"px";
  layer.append(burst);
  let count=quality==="perfect"?10:quality==="great"?6:quality==="good"?3:0;
  for(let i=0;i<count;i++){
    let particle=document.createElement("i");
    let angle=(i/count)*Math.PI*2+(side-1.5)*.11;
    let distance=18+(i%3)*7;
    let dx=Math.cos(angle)*distance,dy=Math.sin(angle)*distance*.65;
    burst.animate([
      {transform:"scale(.2)",opacity:1},
      {transform:"scale("+ (quality==="perfect"?1.55:1.15) +")",opacity:.85,offset:.32},
      {transform:"scale(.72)",opacity:0}
    ],{duration:quality==="perfect"?520:360,easing:"cubic-bezier(.16,.72,.28,1)",fill:"forwards"});
    particle.animate([
      {transform:"translate(0,0) scale(.2)",opacity:0},
      {transform:"translate("+dx*.48+"px,"+dy*.48+"px) scale(1)",opacity:1,offset:.22},
      {transform:"translate("+dx+"px,"+(dy+10)+"px) scale(.15)",opacity:0}
    ],{duration:430+i*18,easing:"cubic-bezier(.12,.65,.32,1)",fill:"forwards"});
    burst.append(particle)
  }
  let cleanup=setTimeout(()=>burst.remove(),700);
  burst.addEventListener("animationcancel",()=>{clearTimeout(cleanup);burst.remove()},{once:true})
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
    let guide=!1;
    if(!e&&tutorialPending.guide)guide=!0,tutorialPending.guide=!1;
    let a=e?nt.set:g0(t,n,H.difficulty,guide);
    if(yt?.song?.id!==a.mode&&fe("Loading "+a.record.title+"\u2026",2e4),await c0(a),s!==zt||document.hidden)return;
    Xt=t,e?nt.restart(Fe):(nt=new qe(a,Ya),Fe=0);
    if(!e&&!a.practice&&H.cinema&&!H.reduce){
      if(!await studioStart()||s!==zt||document.hidden)return
    }
    let o=nt.set.beat;
    Yt=Fe,ct=new Ne(Y,yt,Wt.input,nt.set,Yt),ct.begin(Y.currentTime+(.055+4*o)-Yt*o),kt("game"),F(I("modeLabel"),a.record.title+" / "+(a.guide?"GUIDE":a.practice?"PRACTICE":a.bpm+" BPM")),I("hud").querySelector("#progress i").style.left=100*nt.set.drop/nt.set.duration+"%",co(),Qe=0,zn=0,po(performance.now())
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
function Oa(t){
  if(gt)return;
  let e=!t.set.practice&&t.events.length>0&&t.livePrecision<wt/100;
  I("liveAccuracy").classList.toggle("below",e),F(I("accuracyNow"),t.events.length?N0(t.livePrecision):"\u2014"),F(I("accuracyGoal"),t.set.practice?"":"\xB7 TARGET "+wt+"%")
}
function Ga(){
  if(gt){
    fo();
    return
  }
  let t=nt,e=t.set,n=e.practice;
  t0={set:e,events:t.events.slice()},I("listen").hidden=!t.events.some(o=>o.press!=null);
  let s=!n&&t.score>(H[Xt]??0);
  s&&(H[Xt]=t.score,s0()),F(I("endmode"),e.record.title+(n?"  /  PRACTICE":"")),F(I("rank"),t.oneTake?"ONE TAKE":t.clean?"FULL COMBO":t.precision>=.92?"HEADLINER":t.precision>=.72?"RESIDENT DJ":t.precision>=.48?"WARM UP":n?"PRACTICE OVER":"SET COMPLETE"),F(I("finalScore"),un(t.score)),F(I("best"),n?"PRACTICE SCORE":s?"NEW BEST":"BEST  "+un(H[Xt]??0)),F(I("percent"),t.oneTake?"100%":N0(t.precision)),F(I("streak"),t.best+"\xD7"),I("breakdown").replaceChildren();
  for(let o=3;o>=0;o--){
    let i=document.createElement("div"),r=document.createElement("b");
    i.append(In[o],r),r.textContent=t.counts[o],I("breakdown").append(i)
  }
  let a=t.extras?t.extras+(t.extras===1?" extra tap.":" extra taps."):t.oneTake?"Every hit was perfect!":t.dropped===3?"Perfect Drop! You nailed both cues.":t.dropped?"You hit the drop! Aim for perfect timing.":"Release KEYS and hit KICK at the same time.";
  F(I("endtip"),a),gn.finish(n?"practice":Xt,t),I("trainAgain").hidden=!n,I("replay").innerHTML=n?'<svg class="icon"><use href="#play"/></svg>START SET':'<svg class="icon"><use href="#retryIcon"/></svg>PLAY AGAIN',F(I("endHome"),"MAIN MENU"),St(),kt("result")
}
function ja(t){
  if(gt)return"";
  const g=nt.set.guide;
  if(g&&t<=g.oneUntil+.2)return"Tap the left pad";
  if(g&&t<=g.twoUntil+.2)return"Now two pads, left then next";
  const hold=nt.set.notes.find(n=>n.len&&!nt.grade.has(n.id)&&n.b>t&&n.b-t<3);
  if(hold)return"Hold "+Z0[hold.side]+", then lift";
  if(t<Yt-.16)return Yt?"Resuming from the start of the bar":Xa?"Tap when the note hits the line":"Tap the pad on the red line";
  let{practice:e,drop:n}=nt.set;
  return t>n-5.8&&t<n-.04?t<n-1.6?"Hold the KEYS pad":"Lift KEYS and tap KICK":!e&&nt.maxPrecision<(wt+8)/100&&nt.livePrecision<wt/100?"Aim for Perfect to stay in the set":e&&t<7.5?"Watch all four lanes":e&&t>=8&&t<15?"Follow the beat":e&&t>=15&&t<18.5?"Match each lane":""
}
function po(t){
  V0();
  let e=f0(),n=e/nt.set.beat,s=nt;
  if(gt?gt.animate(e,d=>lt.strike(d,!0),s):s.update(e),!gt&&s.failed)return ho();
  if(Oa(s),n>s.set.duration+.9){
    Ga();
    return
  }
  lt.draw(t,s,e,hn,H.reduce,null,Yt,H.reduce?null:ct.audioFrame()),F(I("score"),un(s.score)),I("done").style.transform="scaleX("+R(n/s.set.duration)+")";
  let a=I("combo"),o=I("feedback"),i=s.feedback,r=n<Yt-.06,l=!r&&s.dropped!=null&&n<s.set.drop+3.46&&n>=s.set.drop-1e-6,c=i&&e-i.time<.51;
  I("judge").classList.toggle("count",r),l?(F(a,In[s.dropped]),F(o,"DROP")):r?(F(a,R(Math.ceil(Yt-n),1,4)),F(o,ge?"DEMO":gt?"REPLAY":"GET READY")):(F(a,s.combo+"\xD7"),F(o,c?In[i.n]:s.active.some(u=>u&&u.note.len)?"HOLD":s.active.some(Boolean)?"FILTER":as(s.set,n)));
  const call=I("hitCall");
  if(call){
    const show=!r&&!l&&!!(c&&i&&i.n===3);
    call.hidden=!show;
    if(show)F(call.querySelector("b"),s.combo+"×")
  }
  let f=r?n-Math.floor(n):i?e-i.time:1;
  F(I("directions"),ja(n)),za(H.reduce,f);
  for(let d=0;d<z;d++){
    let u=s.active[d],p=Me[d],g=s.set.guide,coach=!!(g&&n<=g.twoUntil&&(n<=g.oneUntil?d===0:d<=1));
    p.classList.toggle("hold",!!u),p.classList.toggle("coach",coach),F(p.querySelector("span"),u?te(u.note)-e<.15?"LIFT":"HOLD":Z0[d])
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
  studioIntro?studioFrame(t):O==="game"?po(t):O!=="calibration"&&t-eo>(H.lite||Be?48:29)&&(Na(t),eo=t),requestAnimationFrame(mo)
}
function D0(t,e,n){
  if(gt||O!=="game"||pn.has(t)||hn[e])return;
  Me[e].classList.add("pressed");
  lt.pressure[e]=Math.min(1,Math.max(.35,n?.pressure||.65));
  spawnPadEffect(e,"touch");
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
  if(studioIntro){
    if(["Escape","Space","Enter"].includes(t.code)){t.preventDefault();studioIntro.finish(true)}
    return
  }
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
  studioIntro?.finish(false)
  be=!0,go(),Bt()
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
I("sound").onclick=async()=>{
  if(Ct&&St(),H.muted=!H.muted,!H.muted&&!H.volume&&(H.volume=94),Dt(),!H.muted)try{
    await c0(),q0(.32)
  }catch{}
};
var tutorialPending={practice:!1,track:null};
function startSet(practice=!1){
  tutorialPending={practice,track:Nt()};
  if(!H.tutorialSeen){kt("tutorial");return}
  qt(Nt(),!1,practice)
}
I("go").onclick=()=>startSet(!1);
I("failPractice").onclick=I("trainAgain").onclick=()=>startSet(!0);
I("practice").onclick=()=>startSet(!0);
I("tutorialStart").onclick=()=>{
  H.tutorialSeen=!0;s0();
  tutorialPending.guide=!0;
  qt(tutorialPending.track||Nt(),!1,tutorialPending.practice)
};
I("tutorialSkip").onclick=()=>{
  H.tutorialSeen=!0;s0();kt("home")
};
document.querySelectorAll("[data-difficulty]").forEach(t=>{
  t.onclick=()=>{
    if(!["Easy","Normal","Hard"].includes(t.dataset.difficulty))return;
    H.difficulty=t.dataset.difficulty;s0();Dt()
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
  (lt.skin!==t.id||lt.deck!==e||lt.hand!==n)&&(lt.deck=e,lt.hand=n,lt.skin=t.id,lt.accent=t.id==="red"?null:t.color,lt.reset())
},start(t){
  if(bt)return;
  t!==Nt()&&ke(mt.findIndex(e=>e.id===t));
  tutorialPending={practice:!1,track:t};
  if(!H.tutorialSeen){kt("tutorial");return}
  qt(t)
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

})();
