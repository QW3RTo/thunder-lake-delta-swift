(()=>{
var ot=t=>document.getElementById(t),$o="cubic-bezier(.16,.86,.27,1)",$over="cubic-bezier(.16,1.18,.28,1)",Io={
  menu:["#player,#wallet","#menuPlay","#openLibrary","#openStore","#openCareer","#openRanks","#dailyButton,#news,#menuSound"],
  home:["#release","#crate .caption","#selection .trackIdentity,#selection .facts","#actions"],
  artist:["#panelTitle",".passColumn",".passEditor","#careerChallenges > div"],
  career:["#panelTitle",".careerHero",".careerNext",".careerLadderHead",".careerLadder"],
  board:["#panelTitle",".boardHead",".liveChart","#playBoard"],
  daily:["#panelTitle",".rewardVault",".rewardContent",".rewardDay"],
  shop:["#panelTitle,#shopBalance","#categories","#shelf","#boothShop .boothSummary","#boothShop .boothPart"],
  settings:[".mixHead",".faders",".switches","#settingsDone"],
  pauseView:[".pauseHero",".pauseActions"],
  calibration:[".calInfo","#calSave,#calRetry"],
  result:[".ticket",".receipt",".resultActions"],
  gameOver:["#failTrack","#failStats","#failTip","#failRetry","#failNav"]
},yo=new Set(["panelBack","libraryBack","backHome","failHome","endHome","cancelCal","settingsDone","closeSettings","calSave"]),vo="#sample,#menuSound,#sound,#pause,#go,#calTap,#menuPlay,#resume,#retry,#practice,#replay,#listen,#trainAgain,#failPractice,#failRetry,#playBoard,#calibrate,#calRetry,#readNews",W0="#buyTrack,#tradeGems,#claim",h0="button:not([data-pad]),input[role=switch],input[type=checkbox]";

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
  let s=ot("signal"),a=ot("stage"),o=ot("feedbackLayer"),i=()=>t.reduce||!s.animate,r=()=>a.hasAttribute("data-lite"),noFlash=()=>t.flashes===0,l=new Set,c,f=1,d,u,p,S,b,countRafs=new Map;
  let MAX_ANIMS=28;

  function m(h,g,v,K=0,B=$o){
    if(!h||i()||l.size>=MAX_ANIMS)return;
    let $=h.animate(g,{duration:v,delay:Number.isFinite(K)?K:0,easing:B,fill:"backwards"});
    return l.add($),$.onfinish=$.oncancel=()=>l.delete($),$
  }

  function y(){
    for(let h of l)h.cancel();
    l.clear(),o.replaceChildren(),clearTimeout(b),delete a.dataset.entering,delete a.dataset.dir,cancelAnimationFrame(S),ot("finalScore").removeAttribute("data-tally");
    for(let id of countRafs.values())cancelAnimationFrame(id);
    countRafs.clear();
  }

  function x(){
    u&&(delete u.dataset.down,u=null,clearTimeout(p))
  }

  // Smooth count-up for currency/fame counters without layout thrash
  function countUp(id,dur=420){
    if(i())return;
    let el=ot(id);
    if(!el)return;
    let raw=el.textContent||"";
    let target=Number(raw.replace(/[^0-9]/g,""));
    if(!target||target<2)return;
    let prev=countRafs.get(id);
    if(prev)cancelAnimationFrame(prev);
    let from=Math.round(target*.72);
    let start=performance.now();
    let step=now=>{
      let u0=Math.min(1,(now-start)/dur);
      let ease=1-(1-u0)*(1-u0)*(1-u0);
      let val=Math.round(from+(target-from)*ease);
      el.textContent=val.toLocaleString("en-US");
      if(u0<1)countRafs.set(id,requestAnimationFrame(step));
      else{el.textContent=target.toLocaleString("en-US");countRafs.delete(id);}
    };
    countRafs.set(id,requestAnimationFrame(step));
  }

  // Sliding neon underline for store #categories tabs
  function syncCatBar(){
    let cats=ot("categories");
    if(!cats)return;
    let active=cats.querySelector('[aria-pressed="true"]');
    if(!active)return;
    let rail=cats.querySelector(".tabGlide");
    if(!rail){
      rail=document.createElement("span");
      rail.className="tabGlide";
      rail.setAttribute("aria-hidden","true");
      cats.append(rail);
    }
    let x=active.offsetLeft,w0=active.offsetWidth;
    if(w0>0){
      rail.style.transform="translate3d("+x+"px,0,0)";
      rail.style.width=w0+"px";
      rail.style.opacity="1";
    }
  }

  // Subtle GPU-only pointer parallax on the main menu poster & live-fx
  let menuEl=ot("menu");
  if(menuEl){
    let px=0,py=0,rafP=0;
    let applyP=()=>{
      rafP=0;
      if(i()||c!=="menu")return;
      menuEl.style.setProperty("--px",px.toFixed(3));
      menuEl.style.setProperty("--py",py.toFixed(3));
    };
    menuEl.addEventListener("pointermove",ev=>{
      if(i()||c!=="menu"||ev.pointerType==="touch")return;
      let rect=menuEl.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      px=((ev.clientX-rect.left)/rect.width-.5)*2;
      py=((ev.clientY-rect.top)/rect.height-.5)*2;
      if(!rafP)rafP=requestAnimationFrame(applyP);
    },{passive:!0});
  }

  // Press ripple + celebratory sparks
  function k(h,g=!1){
    if(i())return;
    while(o.childElementCount>6)o.firstChild.remove();
    let v=document.createElement("div");
    v.className=g?"spark complete":"spark",v.style.left=h[0]+"px",v.style.top=h[1]+"px",o.append(v);
    let K=m(v,[{scale:".32",opacity:noFlash()?.45:1},{scale:g?"1.55":"1.12",opacity:0}],g?560:340,0,"cubic-bezier(.14,.62,.34,1)");
    if(K)K.onfinish=K.oncancel=()=>{v.remove(),l.delete(K)};else v.remove();
    if(!g||r()||noFlash())return;
    let B=document.createElement("div");
    B.className="sparks",B.style.left=v.style.left,B.style.top=v.style.top,o.append(B);
    for(let C=0;C<14;C++){
      let E=document.createElement("i");
      B.append(E);
      let A=2*Math.PI*C/14,Z=Math.cos(A)*(3+Math.random()*5.5),M=Math.sin(A)*(2+Math.random()*3.8)-2.8;
      m(E,[{transform:"scale(0)",opacity:0},{transform:"translate("+Z*.45+"em,"+M*.56+"em) rotate("+C*30+"deg)",opacity:1,offset:.22},{transform:"translate("+Z+"em,"+(M+2)+"em) rotate("+C*54+"deg) scale(.35)",opacity:0}],440+Math.random()*200,0,"cubic-bezier(.16,.67,.4,.96)")
    }
    let $=m(B,[{opacity:1},{opacity:.99}],680);
    if($)$.onfinish=$.oncancel=()=>{B.remove(),l.delete($)};else B.remove();
  }

  function T(h,g){
    x(),u=h,h.dataset.down="",p=setTimeout(x,1100),!h.closest("#products,#crate,#boothParts")&&h.id!=="calTap"&&k(Sn(h,g))
  }

  a.addEventListener("pointerdown",h=>{
    if(h.button!==0)return;
    let g=h.target.closest(h0);
    !g||g.disabled||T(g,h)
  },{passive:!0,capture:!0});
  for(let h of["pointerup","pointercancel","blur","keyup"])window.addEventListener(h,x,!0);
  a.addEventListener("keydown",h=>{
    !h.repeat&&(h.code==="Space"||h.code==="Enter")&&h.target.matches(h0)&&T(h.target)
  });

  a.addEventListener("click",h=>{
    let g=h.target.closest(h0);
    if(!g||g.disabled||(f=yo.has(g.id)?-1:1,g.matches(vo)||e(g.matches(W0)),g.matches("#calTap")))return;
    let v=Sn(g,h.detail?h:void 0);
    if((g.closest("#products,#crate,#boothParts")||h.detail===0)&&k(v),d=v,setTimeout(()=>{
      d===v&&(d=null)
    },90),g.id==="shopAction"&&ot("display").dataset.state==="ready"||g.matches(W0)||g.classList.contains("boothBuy")||g.classList.contains("cosmBtn")){
      let $=Sn(g),C=ot("credits").textContent,E=c;
      requestAnimationFrame(()=>{
        c===E&&ot("credits").textContent!==C&&k($,!0)
      })
    }
    // Slide category tab underline + animate booth cards on tab click
    if(g.closest("#categories")){
      requestAnimationFrame(()=>{
        syncCatBar();
        if(g.dataset.category==="cosmetics"&&!i()){
          let cards=ot("cosmeticsShop")?.querySelectorAll(".cosmCard")||[];
          cards.forEach((card,idx)=>m(card,[{transform:"translateY(10px) scale(.97)",opacity:.88},{transform:"translateY(0) scale(1)",opacity:1}],180,Math.min(idx*18,90),$over));
        }
        if(g.dataset.category==="booth"&&!i()){
          let cards=ot("boothParts")?.querySelectorAll(".boothPart")||[];
          cards.forEach((card,idx)=>m(card,[{transform:"translateY(12px) scale(.97)",opacity:.25},{transform:"translateY(0) scale(1)",opacity:1}],210,Math.min(idx*26,110),$over));
        }
      });
    }
    let B=g.querySelector("svg");
    if(B&&m(B,[{scale:".78"},{scale:"1.24",offset:.42},{scale:"1"}],260,0,$over),g.closest("#news")&&g.id!=="readNews"){
      let $=g.id==="nextNews"?1:-1;
      m(ot("readNews"),[{translate:$*16+"% 0",opacity:.22},{translate:"0 0",opacity:1}],320,0,$over)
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
    d=null;
    // Reduced motion: simple clean fade on the entering screen
    if(i()){
      if(h!=="game"){
        let C=ot(h);
        if(C&&C.animate)C.animate([{opacity:.25},{opacity:1}],{duration:160,easing:"ease-out"});
        if(h==="lounge"&&g==="shop")requestAnimationFrame(syncCatBar);
      }
      return;
    }
    // PS2 red-neon diagonal wipe + scanline sweep across #signal
    if(!v&&h!=="gameOver"&&h!=="calibration"){
      $&&h!=="game"&&k($);
      let A=h==="game"?220:360,Z=[...s.children];
      let opPeak=noFlash()?.42:.94;
      for(let[M,V]of Z.entries()){
        if(r()&&M!==1)continue;
        m(V,[
          {transform:"translateX("+-B*94+"%) skew(-19deg)",opacity:.35},
          {opacity:M===1?opPeak:opPeak*.72,offset:.34},
          {transform:"translateX("+B*98+"%) skew(-19deg)",opacity:0}
        ],A,M*26,"cubic-bezier(.18,.68,.39,.99)");
      }
    }
    if(h==="game")return;
    a.dataset.entering=h;
    a.dataset.dir=B>0?"fwd":"back";
    let C=ot(h);
    // Staggered overshoot entrances for every element group on the target screen
    let key=h==="lounge"?g:h;
    (Io[key]||[]).forEach((A,Z)=>{
      let nodes=C.querySelectorAll(A);
      let cap=0;
      for(let M of nodes){
        if(M.hidden||cap>=8)continue;
        cap++;
        let isMenu=h==="menu";
        let tx=isMenu?(Z%2?-10:10)*B+"%":(B*14)+"px";
        let ty=isMenu?"0px":(Z?14:-10)+"px";
        m(M,[
          {transform:"translate3d("+tx+","+ty+",0) scale(.95)",opacity:.12},
          {transform:"translate3d(0,0,0) scale(1)",opacity:1}
        ],v?420:300,Math.min(Z*(v?44:32)+(cap-1)*18,260),$over);
      }
    });
    if(h==="menu"){
      m(ot("cover"),[{transform:"scale("+(v?1.08:1.04)+")",opacity:.68},{transform:"scale(1)",opacity:1}],v?760:420);
      m(ot("levelFill"),[{transform:"scaleX(0)"},{transform:"scaleX(1)"}],540,120);
      countUp("credits",420);
      countUp("gemCount",360);
      countUp("fame",460);
    }
    if(h==="home"){
      for(let[A,Z]of[...ot("crate").children].entries()){
        if(A>7)break;
        m(Z.firstChild,[{transform:"perspective(500px) rotateY("+-22*B+"deg) scale(.86)",opacity:.2},{transform:"perspective(500px) rotateY(0deg) scale(1)",opacity:1}],320,Math.min(A*24,160),$over);
      }
    }
    if(h==="lounge"&&g==="shop"){
      requestAnimationFrame(syncCatBar);
      countUp("shopCredits",380);
      countUp("shopFame",420);
    }
    if(h==="lounge"&&g==="artist"){
      m(C.querySelector(".xpTrack i"),[{transform:"scaleX(0)"},{transform:"scaleX(1)"}],520,100);
    }
    if(h==="result"){
      w();
      ot("earned").hidden||k(Sn(ot("earned")),!0);
    }
    if(h==="gameOver"){
      m(ot("lostSignal"),[{transform:"scale(1,.12)",opacity:.32},{transform:"scale(1.04,1.07)",offset:.58},{transform:"scale(1,1)",opacity:1}],320,0,$over);
    }
    b=setTimeout(()=>{
      delete a.dataset.entering,delete a.dataset.dir,n()
    },v?720:460)
  }

  function L(h,g){
    let v=ot("crate").children[h];
    m(v.firstChild,[{transform:"scale(.91)"},{transform:"scale(1.045)",offset:.55},{transform:"scale(1)"}],310,0,$over),
    m(ot("selection").querySelector(".trackIdentity"),[{opacity:.4,transform:"translateX("+Math.sign(g)*18+"px)"},{opacity:1,transform:"translateX(0)"}],250,0,$over),
    m(ot("selection").querySelector(".facts"),[{opacity:.25},{opacity:1}],220),
    n()
  }

  window.addEventListener("resize",syncCatBar,{passive:!0});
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

var Mt=[{id:"lowline",title:"LOWLINE",genre:"Deep Tech House",bpm:128,difficulty:"Easy",look:"drift",duration:80,intro:8,drop:64,breaks:[[24,32],[48,52],[60,64],[66,68],[78,80]],rows:[".SC..SC.","C.C.SC..","K.X.K.X.","K.KBK.X.","K.X.KBK.","KSK.K.XS","..C..S..",".....SCC","K.X.KBXS","KBK.K.XS","KBX.KBKS","KSKBK.X.",".S......","KBX.K.X.","K.XSKBK.","H-------","KBXS....","KBX.KBXS","KSKBKBX.","KBX....."]},{id:"redline",title:"REDLINE",genre:"Peak Time Techno",bpm:132,difficulty:"Hard",look:"bunker",duration:88,intro:4,drop:72,breaks:[[24,32],[48,52],[64,72]],rows:["C.CSCSC.","KBK.KBX.","K.XSK.X.","KBXSK.X.","KBKSKBY.","KBX.KBXS","S.......","CSCC.SC.","KBXSKBX.","KSKBKBX.","KBXSKBKS","KBXSK.XS","SCSCS...","KBKSK.X.","K.XSKBXS","KBXSKBX.","..C.CSC.","H-------","KBXSKBX.","KBY.KBXS","KBXSKBXS","KBXSKBXB"]},{id:"ivory",title:"IVORY",genre:"Piano House",bpm:125,difficulty:"Easy",look:"spectrum",duration:80,intro:8,drop:64,breaks:[[32,40],[56,64],[78,80]],rows:["S.S..S..","S.S...CC","K.X.K.X.","K.X.KSK.","KBK.K.X.","K.X.KSKS","KBX.KSK.","K.X.K.XS","S.S..S.S","S.S.C.C.","K.X.KSKS","KBK.Y.X.","K.X.KSKS","KBX.K.X.","S.S..S.S","H-------","K.X.KSKS","KBX.Y.K.","KBK.KSXS","K.XS...."]},{id:"sidewinder",title:"SIDEWINDER",genre:"Acid House",bpm:128,difficulty:"Medium",look:"tunnel",duration:64,intro:4,drop:48,breaks:[[20,24],[40,48],[63,64]],rows:[".B.B.S..","K.X.K.X.","KBKSK.X.","KSKBK.XS","K.XSKBXC","S.......","KBX.KBXS","KSKSKBX.","KBXSK.KS","KBX.KSXC",".S.C.SCC","H-------","KSKBKBXS","KBXSKSKB","KBXSKBXS","K.XSKB.."]},{id:"shutter",title:"SHUTTER",genre:"Bass House",bpm:132,difficulty:"Medium",look:"cross",duration:88,intro:8,drop:48,breaks:[[24,28],[40,48],[64,68]],rows:["C.C.C.C.","CSCSC...","KBX.K.X.","KSKBK.X.","K.XSKBK.","KBX.K.XS",".C.S.SC.","KBXSK.X.","KSX.KBKB","KBX.KBXS",".S.CS.C.","H-------","KBXBKSKS","KSKBKBXS","KBXBKSKS","KSXBKBX.","S.......","KBX.K.X.","KSKBKBX.","KBXSKBKS","KBXBK.X.","KBX.K.XS"]},{id:"bongo",title:"BONGO",genre:"Tribal Tech House",bpm:125,difficulty:"Medium",look:"cross",duration:64,intro:8,drop:48,breaks:[[24,28],[40,48]],rows:[".S.S...S","CSC.C...","K.X.K.X.","KBX.KSXS","KSXBK.X.","KBXSK.XB","CSCSC...","KSX.KBXS","KBXSK.XS","KSXBKBX.","SSS..SCC","H-------","KSXSKBX.","KBXBK.XS","KSXSKBXS","KBX.KSX."]},{id:"nightbus",title:"NIGHTBUS",genre:"UK Garage House",bpm:128,difficulty:"Hard",look:"drift",duration:96,intro:8,drop:80,breaks:[[24,32],[48,56],[72,80]],rows:[".S.S.SCS",".SCC....","KBX.K.X.","K.XBK.XB","KBXSKBX.","K.XBKBXS","..C...C.","..C.....","KSXSKBX.","KBXBK.XB","KSX.KBXS","KBXSKBXB","SSCS.SCS",".SCC....","KSXSKBXS","KBXBKBX.","KSX.KBXS","K.XBKBXB","S.SS....","H-------","KBXSKBXS","KSXBKBX.","YBXSKBXB","KBXBKBXS"]},{id:"blackice",title:"BLACKICE",genre:"Minimal Techno",bpm:135,difficulty:"Medium",look:"bunker",duration:72,intro:8,drop:60,breaks:[[24,28],[40,44],[56,60]],rows:["C..S....","....CSCC","K.K.K.K.","KBK.K.X.","KBK.KBK.","KBX.KBK.","CCSCC...","KSKSK.X.","KBKSK.XB","KBXSKBK.","C.......","KSKSKBKB","KBKSK.X.","KBXSKBKB","H-------","KBKSKBXS","KBXSKBKS","KSKSKBXS"]},{id:"afterhours",title:"AFTERHOURS",genre:"Deep House",bpm:128,difficulty:"Easy",look:"spectrum",duration:80,intro:8,drop:68,breaks:[[24,32],[48,52],[64,68]],rows:["S.S.S..S","...S.SC.","K.X.K.X.","KBK.KSK.","KSK.K.X.","K.X.KSK.","...SS...",".C.C....","KSX.K.KB","KBK.KSX.","KSKBKBK.","KBX.K.X.","...S.S..","K.X.KSK.","KSK.K.XB","KBX.KSK.","H-------","KBX.KSK.","KSKBKBX.","KBX.K.X."]},{id:"overdrive",title:"OVERDRIVE",genre:"Rave Tech House",bpm:128,difficulty:"Hard",look:"tunnel",duration:96,intro:4,drop:48,breaks:[[18,24],[40,48],[64,68],[80,84],[94,96]],rows:["CSCSC...","K.XSK.XS","KBKSKBXS","KBXSKBKS","KBXSCSCC","...S..SS","KBXSKBXS","KBY.KBXS","KSKBKBXS","KBXSKBKC","S.SSS.SS","H-------","KBXSKBXS","KSXBKBXS","KBXSKBXS","KBYBKBXC","...S....","KBXSK.XS","KBKSKBXS","KBXSKBKS","SCSC....","KBXSKBXS","KSXBKBXS","KBXSCS.."]},{id:"velvet",title:"VELVET",genre:"Deep House",bpm:125,difficulty:"Medium",look:"spectrum",tier:2,tierRank:1,creditMult:1.3,color:"#ff5e8a",synth:{root:41,scale:[0,3,5,7,10,12],style:"deep",acid:0,cutoff:950},duration:80,intro:8,drop:64,breaks:[[24,32],[48,52],[60,64],[76,80]],rows:["S.S..S..",".SC.S.C.","K.X.K.X.","KBK.K.XS","K.X.KSK.","KBX.K.XS","..S..C..",".S..CSCC","K.X.KBXS","KBK.KSX.","KBX.KBKS","KSX.K.XS","..S.....","KBX.K.XS","K.XSKBK.","H-------","KBX.KBXS","KSX.KBX.","KBXSKBXS","K.X....."]},{id:"submerge",title:"SUBMERGE",genre:"Tech House",bpm:127,difficulty:"Medium",look:"drift",tier:2,tierRank:2,creditMult:1.38,color:"#ff7a2e",synth:{root:45,scale:[0,3,5,7,10,12],style:"tech",acid:.25,cutoff:1150},duration:80,intro:8,drop:64,breaks:[[24,32],[48,52],[60,64],[76,80]],rows:[".C.S.C..","C.C.S.CC","K.X.KBX.","KBKSK.X.","K.XSKBXS","KBX.KBKS","..C..S..","...CS.CC","KBX.KBXS","KSKBK.XS","KBXSKBKS","KSKBKBX.",".C......","KBXSK.XS","KSKBKBX.","H-------","KBXSKBXS","KSKBKBXS","KBXSKBX.","KBX....."]},{id:"acidrain",title:"ACIDRAIN",genre:"Acid Techno",bpm:132,difficulty:"Hard",look:"tunnel",tier:2,tierRank:3,creditMult:1.45,color:"#9aff2e",synth:{root:43,scale:[0,3,5,6,7,10],style:"acid",acid:.92,cutoff:1450},duration:84,intro:4,drop:68,breaks:[[24,32],[48,52],[64,68],[80,84]],rows:["C.CS.SC.","KBK.KBX.","KBXSK.X.","KSKBKBXS","KBX.KBXS","KSKBK.XS","..S.C...","CSCC.SCC","KBXSKBX.","KSKBKBXS","KBXSKBKS","KSKBKBX.","..C.....","KBXSKBXS","KSKBKBX.","KBXSKBKS","H-------","KBXSKBXS","KBY.KBXS","KBXSKBXS","KBX....."]},{id:"monolith",title:"MONOLITH",genre:"Minimal Techno",bpm:130,difficulty:"Medium",look:"bunker",tier:2,tierRank:4,creditMult:1.52,color:"#56e8ff",synth:{root:38,scale:[0,2,3,7,8,10],style:"minimal",acid:.35,cutoff:1050},duration:80,intro:8,drop:64,breaks:[[24,28],[44,48],[60,64],[76,80]],rows:["C..S..C.","..C.CSCC","K.K.KBX.","KBK.KSX.","KBXSKBK.","KBX.KBXS","CCSCC...","KBXSK.XS","KSKBKBX.","KBXSKBKS","KSKBKBXS","..C.....","KBXSKBXS","KSKBKBX.","KBXSKBKS","H-------","KBXSKBXS","KSKBKBXS","KBXSKBKS","KBX....."]},{id:"horizon",title:"HORIZON",genre:"Progressive House",bpm:126,difficulty:"Medium",look:"spectrum",tier:2,tierRank:5,creditMult:1.6,color:"#ffbf38",synth:{root:36,scale:[0,2,3,5,7,10],style:"prog",acid:0,cutoff:1600},duration:84,intro:8,drop:68,breaks:[[24,32],[52,56],[64,68],[80,84]],rows:["S.S..S.S","S.S.CSCC","K.X.KBX.","KBX.KSXS","K.XSKBXS","KBXSKBKS",".S..C.S.",".S.CCSCC","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSXSKBXS","KBXSKBKS","..S.....","KBXSKBXS","KSKBKBXS","H-------","KBXSKBXS","KSY.KBXS","KBXSKBXS","K.XS...."]},{id:"motorcity",title:"MOTORCITY",genre:"Detroit Techno",bpm:134,difficulty:"Hard",look:"cross",tier:2,tierRank:6,creditMult:1.68,color:"#7c8eff",synth:{root:40,scale:[0,3,5,7,10,14],style:"detroit",acid:.3,cutoff:1500},duration:88,intro:4,drop:72,breaks:[[24,32],[52,56],[68,72],[84,88]],rows:["C.CSCSC.","KBX.KBXS","KBXSK.XS","KSKBKBXS","KBXSKBKS","KSKBKBXS","..S.C...","CSCC.SCC","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSKBKBXS","KBXSKBKS","..C.....","KBXSKBXS","KSKBKBXS","KBXSKBKS","H-------","KBXSKBXS","KBY.KBXS","KBXSKBXS","KBX....."]},{id:"twostep",title:"TWOSTEP",genre:"Garage House",bpm:128,difficulty:"Hard",look:"drift",tier:2,tierRank:7,creditMult:1.75,color:"#ff68d4",synth:{root:46,scale:[0,3,5,7,10,12],style:"garage",acid:.15,cutoff:1400},duration:88,intro:8,drop:72,breaks:[[24,32],[52,56],[68,72],[84,88]],rows:[".S.S.SCS",".SCC.S..","KBX.K.XB","K.XBK.XB","KBXSKBXS","KSXBKBXS","..C...C.",".SC.CSCC","KSXSKBXS","KBXBKBXS","KSXSKBXS","KBXSKBXB","KSXSKBXS",".SCC....","KBXSKBXS","KSXBKBXS","KBXSKBXB","H-------","KBXSKBXS","YBXSKBXB","KBXBKBXS","KBX....."]},{id:"solstice",title:"SOLSTICE",genre:"Melodic Techno",bpm:133,difficulty:"Hard",look:"spectrum",tier:2,tierRank:8,creditMult:1.82,color:"#c864ff",synth:{root:42,scale:[0,2,3,7,8,10],style:"melodic",acid:.2,cutoff:1750},duration:88,intro:8,drop:72,breaks:[[24,32],[52,56],[68,72],[84,88]],rows:["S.S.CS.S","S.CSCSCC","KBX.KBXS","KSXSKBXS","KBXSKBKS","KSKBKBXS","..S.S...","CSCC.SCC","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSXSKBXS","KBXSKBXS","..S.....","KBXSKBXS","KSKBKBXS","KBXSKBKS","H-------","KBXSKBXS","KSY.KBXS","KBXSKBXS","KBX....."]},{id:"turbine",title:"TURBINE",genre:"Peak Time Techno",bpm:137,difficulty:"Hard",look:"bunker",tier:2,tierRank:9,creditMult:1.9,color:"#ff3222",synth:{root:37,scale:[0,1,5,7,8,10],style:"peak",acid:.55,cutoff:1850},duration:92,intro:4,drop:76,breaks:[[24,32],[52,56],[72,76],[88,92]],rows:["CSCSCSCC","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSKBKBXS","KBXSKBXS","..C.C...","CSCCCSCC","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSKBKBXS","KBXSKBXS","..S.....","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSKBKBXS","H-------","KBXSKBXS","KBY.KBXS","KBXSKBXS","KBX....."]},{id:"hyperdrive",title:"HYPERDRIVE",genre:"Hard Techno",bpm:140,difficulty:"Hard",look:"tunnel",tier:2,tierRank:10,creditMult:2.0,color:"#ff1454",synth:{root:39,scale:[0,1,3,6,7,10],style:"hard",acid:.8,cutoff:2100},duration:96,intro:4,drop:80,breaks:[[24,32],[56,60],[76,80],[92,96]],rows:["CSCSCSCC","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSKBKBXS","KBXSKBXS","..C.C...","CSCCCSCC","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSKBKBXS","KBXSKBXS","KSKBKBXS","..C.....","KBXSKBXS","KSKBKBXS","KBXSKBKS","KSKBKBXS","H-------","KBXSKBXS","YBXSKBXB","KBXSKBXS","KBX....."]},{id:"sahara",title:"SAHARA",genre:"Afro House",bpm:123,difficulty:"Medium",look:"drift",tier:3,tierRank:1,creditMult:2.10,color:"#ffb347",synth:{root:43,scale:[0,2,3,5,7,9,10],style:"afro",acid:0.08,cutoff:1200},duration:84,intro:8,drop:60,breaks:[[24,32],[48,56],[80,84]],rows:["C...C.S.","S.....C.","KBK.KBBC","K.BSKSB.","BCB.KSKS","KBK.BSBS","C.C.C.C.","C.S.S.C.","KBBXKSK.","K.K.BSBS","BSBSKSK.","BCKCBSKS","S.C.C.C.","....C.S.","H-------","K.X.K.XS","K.XBBSBC","K.X.BSBC","KSK.KSB.","XXX.BSBX","KBX....."]},{id:"circuit",title:"CIRCUIT",genre:"Electro",bpm:128,difficulty:"Medium",look:"cross",tier:3,tierRank:2,creditMult:2.20,color:"#3dffb0",synth:{root:40,scale:[0,2,3,5,7,8,10],style:"electro",acid:0.2,cutoff:1600},duration:84,intro:8,drop:60,breaks:[[24,28],[48,56],[80,84]],rows:["C...C...","C.C.C...","KCBSKSKC","KCKSKBBS","B.BSK.B.","KCK.B.BX","C..BC.S.","K.KSBSBC","BCB.K.BC","KBKBKSKS","B.BXKSKS","BCBXBCBS","C.C.S...","S...S.C.","H-------","K.X.K.XS","BCKXBCKC","BCXXBSKX","BSKSBSBS","KSXXBSBS","KBX....."]},{id:"southloop",title:"SOUTHLOOP",genre:"Chicago House",bpm:122,difficulty:"Medium",look:"spectrum",tier:3,tierRank:3,creditMult:2.30,color:"#ffd23d",synth:{root:41,scale:[0,2,4,5,7,9,11],style:"chicago",acid:0,cutoff:1500},duration:88,intro:8,drop:64,breaks:[[24,32],[52,60],[84,88]],rows:["..C...C.","C...S.C.","KYBYKXKX","BBBYBSKY","KCB.KXB.","K.K.B.BB","S.SBC...","S..BS.C.","B.BSKYK.","B.BCKCBS","KSKSKSK.","KBBCK.KC","KCK.B.KS","S.CB..S.","S.SBC.S.","H-------","K.X.K.XS","XCKCKXBB","XYBYBBXS","XXBYBSKS","BSBSBSBC","KBX....."]},{id:"dubline",title:"DUBLINE",genre:"Dub Techno",bpm:124,difficulty:"Medium",look:"bunker",tier:3,tierRank:4,creditMult:2.40,color:"#4ecbff",synth:{root:38,scale:[0,2,3,5,7,8,10],style:"dub",acid:0.12,cutoff:780},duration:88,intro:8,drop:64,breaks:[[28,36],[52,60],[84,88]],rows:["....C.C.",".C....C.","KSKCKXKB","KXKCKSKC","KSK.KSBS","K.BBKCBC","K.BXKSBX",".C.B...S",".C.BC.C.","KCKYBSBB","BCBYBCBY","KYBBK.KY","KYBSBSKY",".C....CS",".C.SS.C.","H-------","KSX.K.XS","BCXXKCBY","KXBSBSBY","BYKXKCKS","XCXCBBXX","KBX..S.."]},{id:"stampede",title:"STAMPEDE",genre:"Hardgroove",bpm:136,difficulty:"Hard",look:"cross",tier:3,tierRank:5,creditMult:2.50,color:"#ff8a3d",synth:{root:36,scale:[0,1,3,5,7,8,10],style:"hardgroove",acid:0.35,cutoff:1400},duration:92,intro:4,drop:68,breaks:[[24,32],[52,56],[64,68],[88,92]],rows:["C.S.....","K.KSK.KS","KCKCKXBC","BSKYXXKY","KSKSBSKS","KCB.KSKC","SSS.S.CS","C.SS..S.","XYKXKYK.","BSXYK.XS","BSBXKYBX","KXKYXBKY","KYXCXXKX","S.SSC.S.","XXXSKYKS","KSXSKBXS","H-------","K.X.KSXS","XSXYKBKS","BBXSKSXS","XSXSKSKS","KSBSXXXC","KBXS...."]},{id:"industria",title:"INDUSTRIA",genre:"Industrial Techno",bpm:138,difficulty:"Hard",look:"bunker",tier:3,tierRank:6,creditMult:2.60,color:"#c8ff3d",synth:{root:35,scale:[0,1,3,6,7,8,10],style:"industrial",acid:0.7,cutoff:1900},duration:92,intro:4,drop:72,breaks:[[24,32],[56,60],[68,72],[88,92]],rows:["....S.C.","KCKSXXKC","KSKBKSXC","KSKBKBX.","BSKSBSK.","BXKSKCBY","C.SBC...","C.CBSS..","KSBBKCBX","B.XSKXXX","KYXCBCBS","XXBSBCXB","K.KCXCKX","BCK.KSXX","CSC.S.CS","KYKCKSKC","XYKYKSX.","H-------","X.XSX.XS","XXBYKCXX","YSXSXCXC","XCXSKYKS","XBX..S.."]},{id:"bassline",title:"BASSLINE",genre:"Bass House",bpm:130,difficulty:"Hard",look:"tunnel",tier:3,tierRank:7,creditMult:2.70,color:"#ff4fd8",synth:{root:34,scale:[0,3,5,6,7,10],style:"basshouse",acid:0.45,cutoff:900},duration:92,intro:4,drop:68,breaks:[[24,28],[48,56],[64,68],[88,92]],rows:["S...S.C.","KCKSKBKX","BSKYBCKB","KSB.BYXC","KXXXKYKS","XYXSXYKS","C.SBCYC.","XYKXBYKX","B.KSKYXS","KXKYBCXC","KSKCXSKX","KYKCKBKS","C.SBSY..","SY..C..Y","KYKYKSK.","KXKSKBXS","H-------","K.XYK.XS","XSXSXSXS","XSKYXCKC","XSXYXXXC","XXXYXSKS","XBX....Y"]},{id:"skytrace",title:"SKYTRACE",genre:"Trance Techno",bpm:138,difficulty:"Hard",look:"spectrum",tier:3,tierRank:8,creditMult:2.80,color:"#8f7dff",synth:{root:45,scale:[0,2,3,5,7,8,10],style:"trance",acid:0.1,cutoff:2200},duration:96,intro:8,drop:72,breaks:[[24,32],[56,64],[68,72],[92,96]],rows:["..C.C...","S.....C.","KSKSBCKY","KSKXKXBC","XSXCBBKS","BCKSKCBS","S.CB..C.","CYCB.YCY","XBKYXXXY","XCKXXSXS","XXKSKSBS","BSKSKBKC","KXXCKYKY","KCBYBSXB","..S.S.S.",".YCBCYCY","KYX.BYBY","H-------","X.X.X.XS","KXXXXSXS","XSXYYYXX","KYXYKYXX","XSXXXSXX","KYXY.Y.Y"]},{id:"jackpot",title:"JACKPOT",genre:"Jackin House",bpm:126,difficulty:"Hard",look:"drift",tier:3,tierRank:9,creditMult:2.90,color:"#ff6b4a",synth:{root:42,scale:[0,2,3,5,7,9,10],style:"jackin",acid:0.18,cutoff:1350},duration:96,intro:8,drop:72,breaks:[[24,32],[52,60],[68,72],[92,96]],rows:["........","C.S.S...","XSKSXSKY","XSKSBXKS","KXXCXYBC","BSBCKSKS","SYSBCYSY","C.CBC.C.","KXKYBXKS","BSKSKCKS","KSXYBXKS","BSX.KCKC","XYKYKCXY","C.S.S.C.","CYSB.YSY","KXKYKCKS","KCKXKCKX","H-------","XYXYXYXS","XXKXXXXX","XXXSYXYS","KYXXKYXX","XSXXXXXX","KYX....."]},{id:"breakbeat",title:"BREAKBEAT",genre:"Breaks Techno",bpm:134,difficulty:"Hard",look:"tunnel",tier:3,tierRank:10,creditMult:3.00,color:"#ff2f6d",synth:{root:37,scale:[0,1,3,5,6,7,10],style:"breaks",acid:0.4,cutoff:1700},duration:96,intro:4,drop:76,breaks:[[24,32],[56,64],[72,76],[92,96]],rows:["S...C.S.","KYKCXSXY","KSKYBCKX","XCKXKSKS","KXXXBYKX","KSKYKSKS","S...S.S.","SY.YCYCY","KYKSKCKC","KCKCBCKX","XYXXXCKC","KCKYKSXX","BXKYKSKC","XYKSXSKS","C.CBC.S.",".Y.Y.YSY","KYKYKXKC","KYBSXCBC","H-------","KYXYKYXS","XSXSY.XX","XSXSKXXY","XYXXXSYS","KYXY.Y.Y"]},{id:"driftwood",title:"DRIFTWOOD",genre:"Lo-Fi House",bpm:114,difficulty:"Easy",look:"drift",tier:1,tierRank:1,creditMult:1.1,color:"#f4a261",duration:64,intro:8,drop:48,breaks:[[24,28],[40,44]],synth:{root:38,scale:[0,2,3,7,9,12],style:"lofi",acid:0.12,cutoff:950},rows:["S...S...",".S......","K.B.K...","K.B.K.C.","K.C.K.S.","K.S.K.B.","..S.....","K.B.K.C.","K.S.K.B.","K.C.K.S.","S.......","H-------","K.X.K.C.","K.X.K.S.","K.X.K.B.","KBK.K.X."]},{id:"mirrorball",title:"MIRRORBALL",genre:"Nu-Disco",bpm:118,difficulty:"Easy",look:"spectrum",tier:1,tierRank:2,creditMult:1.15,color:"#ff7eb6",duration:64,intro:8,drop:48,breaks:[[24,28],[40,44]],synth:{root:41,scale:[0,2,4,7,9,12],style:"nudisco",acid:0.15,cutoff:1350},rows:[".C...S..","..C.....","K...K...","K.X.K...","K.X.K...","K.S.K...","..C..S..","K...K.X.","K.B.K...","K...K.X.",".S...S..","H-------","K.X.K.B.","K.X.K.C.","K.X.K.B.","K.X.KSK."]},{id:"mistline",title:"MISTLINE",genre:"Ambient Techno",bpm:112,difficulty:"Easy",look:"drift",tier:1,tierRank:3,creditMult:1.2,color:"#64dfdf",duration:64,intro:8,drop:48,breaks:[[24,28],[40,44]],synth:{root:36,scale:[0,3,5,7,10,12],style:"ambient",acid:0.1,cutoff:900},rows:[".C...S..","..C.....","K...K.C.","K.S.K.B.","K...K.S.","K...K.S.","S.......","K.C.K.S.","K.S.K.B.","K...K...","S.......","H-------","K.X.K.S.","K.S.K.X.","K.X.K.B.","K.X.K.C."]},{id:"sundeck",title:"SUNDECK",genre:"Balearic House",bpm:116,difficulty:"Easy",look:"spectrum",tier:1,tierRank:4,creditMult:1.25,color:"#ffd166",duration:68,intro:8,drop:52,breaks:[[24,28],[44,48]],synth:{root:43,scale:[0,2,4,7,9,11],style:"balearic",acid:0.14,cutoff:1280},rows:["S...S...",".S......","K.S.K...","K.S.K.B.","K...K.C.","K...K.S.","S.......","K...K.S.","K.S.K...","K.C.K.S.","K...K.X.","S.......","H-------","K.X.K.C.","K.B.K.X.","K.X.K.C.","KBK.K.X."]},{id:"softpulse",title:"SOFTPULSE",genre:"Chill Minimal",bpm:120,difficulty:"Easy",look:"bunker",tier:1,tierRank:5,creditMult:1.3,color:"#a8dadc",duration:68,intro:8,drop:52,breaks:[[24,28],[44,48]],synth:{root:40,scale:[0,3,5,7,10,12],style:"chillmin",acid:0.18,cutoff:1150},rows:["S...S...","K.......","K.S.K.B.","K.B.K...","K.B.K...","K.S.K...","S.......","K.S.K.B.","K.X.K...","K.X.K...","K.S.K.B.","..C..S..","H-------","K.B.K.X.","K.B.K.X.","K.X.K.S.","K.S.K.X."]},{id:"nightmist",title:"NIGHTMIST",genre:"Deep Dub House",bpm:115,difficulty:"Easy",look:"tunnel",tier:1,tierRank:6,creditMult:1.35,color:"#9b5de5",duration:72,intro:8,drop:56,breaks:[[28,32],[48,52]],synth:{root:37,scale:[0,3,5,7,10,12],style:"deepdub",acid:0.2,cutoff:1020},rows:["K.......",".C...S..","K.C.K.S.","K.B.K...","K.B.K.C.","K...K.X.","K.B.K...",".S...S..","K.B.K.C.","K.B.K.C.","K...K.X.","K...K...","S.......","H-------","K.X.K.C.","K.X.K.C.","K.X.K.B.","K.S.K.X."]},{id:"glidepath",title:"GLIDEPATH",genre:"Organic House",bpm:122,difficulty:"Easy",look:"spectrum",tier:1,tierRank:7,creditMult:1.4,color:"#80ed99",duration:72,intro:8,drop:56,breaks:[[28,32],[48,52]],synth:{root:42,scale:[0,2,5,7,9,12],style:"organic",acid:0.16,cutoff:1220},rows:["S...S...",".C...S..","K...K.C.","K...K...","K.B.K...","K.S.K.B.","K.C.K.S.","....C...","K...K...","K.S.K.B.","K...K...","K...K...","..C..S..","H-------","K.X.K.C.","K.X.K.S.","K.B.K.X.","K.X.KSK."]},{id:"totem",title:"TOTEM",genre:"Tribal House",bpm:126,difficulty:"Medium",look:"cross",tier:2,tierRank:5,creditMult:1.5,color:"#ff9f1c",duration:76,intro:8,drop:56,breaks:[[24,28],[48,52]],synth:{root:38,scale:[0,3,5,7,10,12],style:"tribal",acid:0.28,cutoff:1350},rows:["K.S.C.S.","S.S..CS.","KSKBK.X.","K.X.KBX.","KBXSK.X.","KBK.K.XS","C.S.SC..","KBXSK.X.","KBXSK.X.","KSKBK.X.","KSX.KBK.","K.X.KBX.","C.S.SC..","H-------","KBX.KBXS","KBXSKBKS","KSKBKBXS","KBY.KBXS","KBXSKBKS"]},{id:"neonwave",title:"NEONWAVE",genre:"Synthwave Techno",bpm:128,difficulty:"Medium",look:"tunnel",tier:2,tierRank:6,creditMult:1.62,color:"#ff4d94",duration:76,intro:8,drop:56,breaks:[[24,28],[48,52]],synth:{root:41,scale:[0,2,3,7,8,12],style:"synthwave",acid:0.25,cutoff:1550},rows:["S.S..CS.",".S.CS.C.","KBX.KSK.","KBK.K.XS","KBKSK.X.","K.X.KBX.","..C..S..","KBK.K.XS","K.XBK.XS","KBK.K.XS","KBX.KBXS","KBXSK.X.","S.S...CC","H-------","KSXSKBXS","KBXSKBX.","KBXBKBX.","KSXSKBXS","KBXSKBX."]},{id:"static",title:"STATIC",genre:"Minimal Groove",bpm:131,difficulty:"Medium",look:"bunker",tier:2,tierRank:7,creditMult:1.75,color:"#72efdd",duration:80,intro:8,drop:60,breaks:[[24,28],[52,56]],synth:{root:39,scale:[0,1,5,7,10,12],style:"mingroove",acid:0.36,cutoff:1480},rows:["K.S.C.S.","K.S.C.S.","KSX.KBK.","K.X.KBX.","K.XBK.XS","K.XSKBK.",".S.C.SC.","KBX.KBXS","KBX.KBXS","K.XBK.XS","K.X.KBX.","KSX.KBK.","KBK.K.XS",".S.C.SC.","H-------","KBY.KBXS","KBY.KBXS","KBXSKBKS","KBXSKBX.","KBY.KBXS"]},{id:"pumphouse",title:"PUMPHOUSE",genre:"Hard House",bpm:135,difficulty:"Medium",look:"cross",tier:2,tierRank:8,creditMult:1.88,color:"#ff595e",duration:80,intro:4,drop:60,breaks:[[24,28],[52,56]],synth:{root:40,scale:[0,3,5,7,10,12],style:"hardhouse",acid:0.42,cutoff:1680},rows:[".SC..SC.","KBKSK.X.","KSX.KBK.","KBX.KSK.","K.X.KBX.","K.X.KBX.",".S.C.SC.","KSKBK.X.","KBX.KBXS","KBX.KBXS","K.XSKBK.","KBKSK.X.","KBK.K.XS","C.S.SC..","H-------","KSXSKBXS","KBXBKBX.","KBXBKBX.","KSKBKBXS","KBX.KBXS"]},{id:"prism",title:"PRISM",genre:"Euphoric Trance",bpm:138,difficulty:"Hard",look:"spectrum",tier:2,tierRank:9,creditMult:2.02,color:"#4cc9f0",duration:84,intro:8,drop:64,breaks:[[28,32],[56,60]],synth:{root:45,scale:[0,2,3,7,8,10],style:"euphoric",acid:0.3,cutoff:1800},rows:[".S.CS.C.",".S.CS.C.","KBXSK.X.","KBX.KBXS","KSKBK.X.","KBK.K.XS","KBX.KBXS","C.S.SC..","KSKBK.X.","K.XBK.XS","KBX.KBXS","K.XBK.XS","K.XBK.XS","KBKSK.X.","S.S...CC","H-------","KBXBKBX.","KSKBKBXS","KBXBKBX.","KBXSKBX.","KSKBKBXS"]},{id:"shadowrun",title:"SHADOWRUN",genre:"Dark Tech House",bpm:130,difficulty:"Hard",look:"bunker",tier:2,tierRank:10,creditMult:2.16,color:"#b5179e",duration:84,intro:4,drop:64,breaks:[[28,32],[56,60]],synth:{root:36,scale:[0,1,3,7,8,12],style:"darktech",acid:0.48,cutoff:1520},rows:[".SC..SC.","KBX.KSK.","KSKBK.X.","K.XBK.XS","KSX.KBK.","KBX.KBXS","K.XSKBK.","S.S...CC","KBKSK.X.","K.XSKBK.","KBKSK.X.","K.XBK.XS","KSKBK.X.","K.XSKBK.",".S.C.SC.","H-------","KSXSKBXS","KBX.KBXS","KBXBKBX.","KBY.KBXS","KBXBKBX."]},{id:"kinetic",title:"KINETIC",genre:"Acid Breaks",bpm:134,difficulty:"Hard",look:"tunnel",tier:2,tierRank:10,creditMult:2.3,color:"#caffbf",duration:88,intro:4,drop:68,breaks:[[28,32],[60,64]],synth:{root:38,scale:[0,3,6,7,10,12],style:"acidbreaks",acid:0.65,cutoff:1750},rows:[".SC..SC.","KSX.KBK.","KBKSK.X.","KSKBK.X.","KBKSK.X.","KBXSK.X.","KBKSK.X.",".S.C.SC.","K.X.KBX.","KSX.KBK.","K.X.KBX.","K.XSKBK.","K.XSKBK.","KBXSK.X.","K.XSKBK.","S.S...CC","H-------","KBXSKBX.","KBX.KBXS","KSKBKBXS","KBXSKBKS","KBY.KBXS"]},{id:"neuro",title:"NEURO",genre:"DnB Techno",bpm:148,difficulty:"Hard",look:"tunnel",tier:4,tierRank:1,creditMult:2.5,color:"#00f5d4",duration:88,intro:4,drop:64,breaks:[[28,32]],synth:{root:36,scale:[0,1,3,6,7,10],style:"dnbtech",acid:0.58,cutoff:1950},rows:["CSXSCBXS","XBYBKBXS","KSXBXBXS","XBXSYBXS","XBXSYBKS","XBXSYBKS","KSXBXBXS","X.XSYBXC","XBYBKBXS","XBXSYBKS","XBXSYBXS","XBYBKBXS","XSXBXBXS","KSXBXBXS","KSXBXBXS","H-------","XBXSYBYB","XYXBXBXS","XYXBXBXS","XBXSYBXY","XYXBXBXS","XSXSYBXS"]},{id:"ironclad",title:"IRONCLAD",genre:"Raw Hardstyle",bpm:150,difficulty:"Hard",look:"bunker",tier:4,tierRank:2,creditMult:2.7,color:"#ff6b35",duration:92,intro:4,drop:68,breaks:[[32,36]],synth:{root:38,scale:[0,2,3,7,8,10],style:"hardstyle",acid:0.52,cutoff:2050},rows:["X.XSYBXS","XBYBKBXS","XSXBXBXS","XBYBKBXS","KSXBXBXS","XBXSYBXS","XBXSYBKS","XSXBXBXS","SSXSYXCC","KSXBXBXS","KSXBXBXS","XBXSYBXS","XSXBXBXS","XBXSYBXS","XBXSYBKS","XBYBKBXS","H-------","XBXSYBXY","XSXSYBXS","XBXSYBXY","XBXSYBYB","XSXSYBXS","XBYBXBXS"]},{id:"voltstorm",title:"VOLTSTORM",genre:"Psytrance Techno",bpm:146,difficulty:"Hard",look:"spectrum",tier:4,tierRank:3,creditMult:2.9,color:"#f72585",duration:92,intro:4,drop:68,breaks:[[32,36]],synth:{root:40,scale:[0,1,4,5,7,8,10],style:"psytrance",acid:0.72,cutoff:2200},rows:["X.XSYBXS","XBXSYBXS","XSXSYBXS","XBXSYBXS","XBXSYBXY","XBYBXBXS","XSXSYBXS","XBYBXBXS","SSXSYXCC","XBYBXBXS","XBXSYBXS","XBXSYBXS","XSXSYBXS","XBXSYBXS","XBXSYBXS","XSXBXBXS","H-------","XYXSYBXS","XYXSYBXS","XSXSYBXY","XBYBXBXY","XYXBXBXY","XYXSYBXS"]},{id:"schranz",title:"SCHRANZ",genre:"Schranz Techno",bpm:154,difficulty:"Hard",look:"bunker",tier:4,tierRank:4,creditMult:3.1,color:"#e63946",duration:96,intro:4,drop:72,breaks:[[36,40]],synth:{root:35,scale:[0,1,5,6,7,10],style:"schranz",acid:0.64,cutoff:2100},rows:["XBXSCYXS","XBXSYBXY","XBXSYBXY","XYXSYBXS","XBYBXBXY","XSXBXBXY","XBXSYBXS","XBXSYBXY","XSXBXBXY","CSXSYCSC","XBYBXBXY","XYXSYBXS","XBYBXBXY","XSXBXBXY","XSXBXBXY","XYXSYBXS","XBXSYBXY","H-------","XYXSYBYB","XBYBXYXY","XYXSYBYB","XYXBXBXY","XBYBXYXY","XBYBXYXY"]},{id:"overclock",title:"OVERCLOCK",genre:"Gabber-Lite",bpm:160,difficulty:"Hard",look:"cross",tier:4,tierRank:5,creditMult:3.3,color:"#ffbe0b",duration:96,intro:4,drop:72,breaks:[[36,40]],synth:{root:37,scale:[0,1,3,7,8,10],style:"gabber",acid:0.68,cutoff:2300},rows:["CSXSCBXS","XSXBXBXY","XBYBXYXS","XBYBXYXS","XYXSYBXY","XYXSYBXY","XSXBXBXY","XBYBXYXS","XYXSYBXY","X.XSYBXC","XSXBXBXY","XBXSYBXY","XBXSYBXY","XBXSYBXY","XSXBXBXY","XBXSYBXY","XBXSYBXY","H-------","XYXSYBYB","XYXYXBXY","XYXSYBXY","XYXYXBXY","XYXSYBYB","XYXSYBXY"]},{id:"singularity",title:"SINGULARITY",genre:"Hypercore Techno",bpm:168,difficulty:"Hard",look:"tunnel",tier:4,tierRank:6,creditMult:3.5,color:"#d0f4de",duration:100,intro:4,drop:76,breaks:[[36,40]],synth:{root:41,scale:[0,1,4,6,7,10,12],style:"hypercore",acid:0.78,cutoff:2450},rows:["CSXSCBXS","XYXSYBXY","XBYBXYXY","XYXSYBXY","XYXSYBXY","XYXSYBXY","XBXSYBXY","XBYBXYXY","XBXSYBXY","SSXSYXCC","XYXSYBXY","XYXSYBXY","XYXSYBXY","XYXSYBXY","XYXSYBXY","XBXSYBXY","XYXSYBXY","XYXBXBXY","H-------","XYXSYBXY","XYXBYBXY","XYXYXBXY","XYXSYBXY","XYXBYBXY","XYXYXBXY"]}];
function ns(t){
  let e=Mt.findIndex(n=>n.id===t.id)+1;
  return String(e).padStart(2,"0")+"-"+t.title+".mp3"
}
var m0={C:"C",S:"S",X:"C",Y:"S",H:"H"};
function ss(t){
  let{id:e,rows:n,bpm:s,drop:a,duration:o}=t,i=60/s,r=[];
  return n.forEach((l,c)=>{
    for(let f=0;f<l.length;f++){
      let d=l[f],u=c*4+f/2,p=d==="X"||d==="Y",S=(b,m,y=0)=>{
        r.push({id:r.length,side:b,b:u,beat:i,sound:m,len:y,chord:p,drop:u===a||d==="H"})
      };
      (d==="K"||p)&&S(0,"kick"),d==="B"&&S(1,"B"),m0[d]&&S(m0[d]==="C"?2:3,m0[d],d==="H"?4:0)
    }
  }),{mode:e,record:t,beat:i,bpm:s,practice:!1,drop:a,notes:r,parts:n,duration:o}
}
var z=4,Ce=60/124,R=(t,e=0,n=1)=>Math.min(n,Math.max(t,e));
// Easier charts are subsets of the full chart. Original note ids stay intact,
// because audio slices are indexed by those ids and always built from the full chart.
function thinChart(chart,difficulty){
  if(difficulty!=="Easy"&&difficulty!=="Normal")return chart.notes;
  const easy=difficulty==="Easy",first=easy&&chart.record.id===Mt[0].id;
  const tier=chart.record.tier||1,rank=chart.record.tierRank||0;
  const tier3=tier>=3,tier4=tier>=4;
  const groups=[];
  for(const note of chart.notes){
    const last=groups.at(-1);
    if(last&&last[0].b===note.b)last.push(note);
    else groups.push([note]);
  }
  const kept=[];
  let previous=null,seen=0,offSeen=0;
  for(const group of groups){
    const b=group[0].b,onBeat=Math.abs(b-Math.round(b))<1e-6;
    const essential=group.some(n=>n.len||n.drop);
    let include=essential||onBeat;
    if(easy&&!essential){
      if(tier>=2){
        // Tier-2 Easy: all on-beats + gradually more off-beats across the 10 songs
        const offStride=tier4?2:tier3?(rank>=7?2:3):(rank>=9?3:rank>=6?4:5);
        include=onBeat||(!onBeat&&b>=chart.record.intro&&(offSeen%offStride===0));
        if(!onBeat)offSeen++;
      }else{
        include=onBeat&&(!first||b<chart.record.intro||Math.round(b)%2===0);
      }
    }else if(!easy&&!onBeat&&!essential){
      const gi=groups.indexOf(group),next=groups[gi+1];
      if(tier>=2){
        // Tier-2 Normal: keep most off-beats, gently thinning only the densest bursts on early tracks
        const keepRatio=tier4?8:tier3?(rank>=6?6:5):(rank>=8?4:rank>=5?3:2);
        const crowded=previous&&b-previous.b<.55&&next&&next[0].b-b<.55;
        include=!crowded||(offSeen%keepRatio!==0);
        offSeen++;
      }else{
        const crowded=previous&&b-previous.b<.75&&next&&next[0].b-b<.75;
        include=!crowded;
      }
    }
    if(!include)continue;
    let chosen=group.find(n=>n.len)||group.find(n=>n.drop)||group[0];
    if(!chosen.len&&!chosen.drop&&previous&&group.length>1){
      chosen=group.reduce((best,n)=>Math.abs(n.side-previous.side)<Math.abs(best.side-previous.side)?n:best,chosen);
    }
    // Tier-2 Easy adds occasional late-song doubles; Tier-2 Normal ramps chord density
    const lateDouble=easy&&tier>=2&&(tier3||rank>=4)&&b>=chart.duration*(tier4?.28:tier3?.42:.55)&&group.length>1&&seen%(tier4?2:tier3?3:4)===0;
    const chord=lateDouble||(!easy&&group.length>1&&(tier4?seen%6!==5:tier3?seen%4!==3:tier>=2&&rank>=6?seen%3!==2:seen%2===0));
    if(chord){
      for(const n of group)kept.push(n);
    }else kept.push(chosen);
    previous={b,side:chosen.side};
    seen++;
  }
  // If thinning removed every drop marker, retain the original drop notes.
  if(!kept.some(n=>n.drop))for(const n of chart.notes)if(n.drop&&!kept.includes(n))kept.push(n);
  return kept.sort((a,b)=>a.b-b.b||a.id-b.id);
}
function g0(t=Mt[0].id,e=!1,difficulty="Normal"){
  let n=Mt.find(s=>s.id===t);
  if(!n)throw Error("Unknown SUBSHIFT track");
  const chart=ss(n);
  return{...chart,audioNotes:chart.notes,notes:thinChart(chart,difficulty),practice:e,difficulty:difficulty}
}
function as(t,e){
  return e<t.record.intro?"INTRO":e>=t.drop-4&&e<t.drop?"BUILD":t.record.breaks.some(([n,s])=>e>=n&&e<s)?"BREAK":e>=t.drop&&e<t.drop+8?"DROP":"GROOVE"
}
var te=t=>(t.b+t.len)*(t.beat??Ce),os=(t,e=.14)=>Math.abs(t)<=e*.36?3:Math.abs(t)<=e*.65?2:Math.abs(t)<=e?1:0,In=["MISS","GOOD","GREAT","PERFECT"],$n=[0,400,750,1e3],wt=60,qe=class{
  constructor(e,n=()=>{}){
    this.set=e,this.callback=n,this.window=({Easy:.20,Normal:.14,Hard:.10}[e.difficulty]??.14)*(1+(typeof H!=="undefined"?(H.difficultyAssist||0)*.2:0)),this.events=[],this.restart(0)
  }
  restart(e){
    let n=this.events.filter(s=>s.b<e-1e-5);
    this.events=[],this.active=Array(z).fill(null),this.lastPress=Array(z).fill(-99),this.grade=new Map,this.combo=this.best=this.score=this.extras=this.energy=0,this.counts=[0,0,0,0],this.cursor=0,this.dropped=null,this.feedback=null,this.shields=this.shields??0,this.shieldsUsed=0;
    for(let s of n)this.commit(s,!1)
  }
  commit(e,n=!0){
    let{note:s,n:a,time:o}=e;
    if(this.events.push(e),s?(this.grade.set(s.id,a),this.counts[a]++):this.extras++,a?(this.combo++,this.score+=$n[a],this.best=Math.max(this.combo,this.best),this.energy=R(this.energy+.025+(a===3?.008:0))):(!this.set.practice&&this.shields>0&&this.combo>0?(this.shields--,this.shieldsUsed++,e.shielded=!0):(this.combo=0,this.energy=R(this.energy-(this.set.difficulty==="Easy"?.045:s?.chord?.06:.11)))),s?.drop){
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
    return $n[3]*(this.set.notes.length+this.extras)
  }
  get precision(){
    return this.targetScore?this.score/this.targetScore:0
  }
  get livePrecision(){
    let e=this.grade.size+this.extras;
    return e?this.score/($n[3]*e):0
  }
  get possibleScore(){
    return this.score+$n[3]*(this.set.notes.length-this.grade.size)
  }
  get maxPrecision(){
    return this.targetScore?this.possibleScore/this.targetScore:0
  }
  get failed(){
    return!this.set.practice&&this.possibleScore*100<wt*this.targetScore
  }
  hit(e,n,s){
    if(!Number.isInteger(e)||e<0||e>=z||(this.update(n),this.active[e]||n<-this.window||n>te(this.set.notes.at(-1))+this.window))return;
    let a=-1;
    for(let l=this.cursor;l<this.set.notes.length;l++){
      let c=this.set.notes[l];
      if(c.b*this.set.beat-n>this.window+1e-6)break;
      let f=Math.abs(c.b*this.set.beat-n);
      if(c.side===e&&!this.grade.has(c.id)&&f<=this.window+1e-6){
        a=l;
        break
      }
    }
    if(a<0){
      if(n-this.lastPress[e]<.045)return;
      this.lastPress[e]=n,this.commit({note:null,b:Math.max(0,n/this.set.beat),side:e,n:0,time:n,extra:!0});
      return
    }
    let o=this.set.notes[a],i=n-o.b*this.set.beat,r={note:o,time:n,press:n,ptr:s,n:os(i,this.window),side:e,b:o.b,delta:i};
    this.lastPress[e]=n,o.len&&(this.active[e]=r),this.callback("strike",r),o.len||this.commit(r)
  }
  release(e,n,s=!1){
    let a=this.active.findIndex(l=>l&&l.ptr===e);
    if(a<0)return;
    let o=this.active[a];
    this.active[a]=null;
    let i=n-te(o.note),r=s?0:Math.min(o.n,os(i,this.window));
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
  e={...e,notes:e.audioNotes??e.notes};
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
function renderSynthTrack(ctx,chart){
  let sr=ctx.sampleRate||44100,dur=chart.duration*chart.beat,len=Math.max(1,Math.round(dur*sr));
  let buf=ctx.createBuffer(2,len,sr),L=buf.getChannelData(0),R0=buf.getChannelData(1);
  let rec=chart.record,syn=rec.synth||{root:40,scale:[0,3,5,7,10,12],style:"tech",acid:.3,cutoff:1300};
  let beatS=chart.beat*sr,midiHz=m=>440*Math.pow(2,(m-69)/12);
  let seed=0;for(let c of rec.id)seed=(seed*31+c.charCodeAt(0))>>>0;
  let rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  let isBreak=b=>rec.breaks.some(([a,z0])=>b>=a&&b<z0);
  // Pre-build a deterministic bass & arp pattern per track
  let bassPat=Array.from({length:16},(_,i)=>syn.scale[(i*3+Math.floor(rnd()*3))%syn.scale.length]);
  let arpPat=Array.from({length:16},(_,i)=>syn.scale[(i*2+Math.floor(rnd()*4))%syn.scale.length]+12);
  let hard=syn.style==="hard"||syn.style==="peak"||["dnbtech","hardstyle","psytrance","schranz","gabber","hypercore","hardhouse"].includes(syn.style);
  let deep=syn.style==="deep"||syn.style==="prog"||syn.style==="melodic"||["lofi","ambient","balearic","chillmin","deepdub","organic","euphoric"].includes(syn.style);

  // 1. Render per-beat drums (909 kick, crisp clap/snare, offbeat open/closed hats)
  for(let b=0;b<chart.duration;b++){
    let inBrk=isBreak(b),inIntro=b<rec.intro,inBuild=b>=rec.drop-4&&b<rec.drop,inDrop=b>=rec.drop;
    let start=Math.round(b*beatS);
    // Four-on-the-floor kick (skip during breaks except buildup rolls)
    if((!inBrk&&!inIntro)||inBuild){
      let kLen=Math.min(len-start,Math.round(sr*.28));
      let f0=hard?168:142,fEnd=hard?44:48,drive=hard?1.9:1.35;
      let ph=0;
      for(let i=0;i<kLen;i++){
        let t=i/sr,env=Math.exp(-t*(hard?11:13));
        let f=fEnd+(f0-fEnd)*Math.exp(-t*38);
        ph+=2*Math.PI*f/sr;
        let v=Math.tanh(Math.sin(ph)*drive)*env*(inDrop?.68:.56);
        L[start+i]+=v;R0[start+i]+=v;
      }
    }
    // Snare/clap on beats 2 & 4 (plus buildup 8th/16th snare roll)
    let clapHits=(!inBrk&&b%2===1)?[0]:inBuild?[0,.5,.75]:[];
    for(let off of clapHits){
      let s0=Math.round((b+off)*beatS),cLen=Math.min(len-s0,Math.round(sr*.16));
      let lp=0;
      for(let i=0;i<cLen;i++){
        let t=i/sr,env=Math.exp(-t*28)*(1+.35*Math.exp(-Math.abs(t-.012)*420));
        let n=(rnd()*2-1);lp+=(n-lp)*.42;
        let v=(n-lp)*.34*env*(inBuild?.75:1);
        L[s0+i]+=v*.95;R0[s0+i]+=v*1.05;
      }
    }
    // Crisp offbeat hi-hats (every 8th & 16th groove)
    for(let sub=0;sub<4;sub++){
      if(inBrk&&sub%2===1)continue;
      let s0=Math.round((b+sub*.25)*beatS),open=sub===2;
      let hLen=Math.min(len-s0,Math.round(sr*(open?.11:.042)));
      let prev=0;
      for(let i=0;i<hLen;i++){
        let t=i/sr,env=Math.exp(-t*(open?24:75));
        let n=(rnd()*2-1),hp=n-prev;prev=n;
        let g=(open?.18:.09)*(inDrop?1.15:.9);
        L[s0+i]+=hp*g*env*(sub%2?.85:1.1);
        R0[s0+i]+=hp*g*env*(sub%2?1.1:.85);
      }
    }
  }

  // 2. Render driving bassline / 303 acid line on 16th grid
  let lpL=0,lpR=0,resL=0;
  let totalSteps=chart.duration*4,stepS=beatS/4;
  for(let st=0;st<totalSteps;st++){
    let b=st/4;
    if(isBreak(b)&&b<rec.drop-4)continue;
    let s0=Math.round(st*stepS),sLen=Math.min(len-s0,Math.round(stepS*.94));
    let note=syn.root+bassPat[st%16]+(st%8===6&&syn.acid>.4?12:0);
    let hz=midiHz(note),inDrop=b>=rec.drop;
    let ph=0,ac=syn.acid||0;
    let cutBase=syn.cutoff*(inDrop?1.35:1)*(1+.55*Math.sin(b*.35));
    for(let i=0;i<sLen;i++){
      let t=i/sr,env=Math.min(1,t*280)*Math.exp(-t*(ac>.4?9.5:6.5));
      ph=(ph+hz/sr)%1;
      let saw=ph*2-1,sub=Math.sin(ph*Math.PI*2);
      let raw=ac>.4?(saw*.72+sub*.28):(sub*.58+saw*.42);
      let fc=Math.min(sr*.42,Math.max(120,cutBase*(.35+1.4*env)));
      let alpha=1-Math.exp(-2*Math.PI*fc/sr);
      // Resonant lowpass for acid squelch
      let fb=ac*1.35*(lpL-resL);
      lpL+=alpha*(raw-fb-lpL);resL+=alpha*.6*(lpL-resL);
      let v=Math.tanh(lpL*(1.2+ac*1.5))*env*(inDrop?.36:.28);
      // Sidechain duck on kick beats
      let beatFrac=b-Math.floor(b)+(i/beatS);
      let duck=Math.min(1,Math.pow(beatFrac%1,.32)*1.15);
      L[s0+i]+=v*duck;R0[s0+i]+=v*duck;
    }
  }

  // 3. Render house/techno chord stabs, pads & arps for stereo width and musical identity
  let chordSteps=deep?4:2;
  for(let b=0;b<chart.duration;b+=chordSteps){
    let s0=Math.round(b*beatS),inBuild=b>=rec.drop-4&&b<rec.drop,inDrop=b>=rec.drop;
    let cLen=Math.min(len-s0,Math.round(beatS*(deep?3.6:1.4)));
    let deg=(Math.floor(b/chordSteps)%4);
    let rootN=syn.root+12+syn.scale[deg%syn.scale.length];
    let freqs=[midiHz(rootN),midiHz(rootN+3),midiHz(rootN+7),midiHz(rootN+10)];
    let phs=[0,0,0,0];
    for(let i=0;i<cLen;i++){
      let t=i/sr,env=Math.min(1,t*(deep?12:120))*Math.exp(-t*(deep?1.1:4.2));
      let sL=0,sR=0;
      for(let f=0;f<4;f++){
        phs[f]=(phs[f]+freqs[f]*(1+(f-1.5)*.0025)/sr)%1;
        let w=deep?Math.sin(phs[f]*Math.PI*2)*.65+(phs[f]*2-1)*.35:(phs[f]*2-1);
        if(f%2===0)sL+=w;else sR+=w;
      }
      let amp=(inDrop?.16:inBuild?.19:.13)*env;
      L[s0+i]+=sL*amp;R0[s0+i]+=sR*amp;
    }
  }

  // 4. Melodic/progressive/techno 8th-note synth arp + build riser
  for(let st=0;st<chart.duration*2;st++){
    let b=st/2,inDrop=b>=rec.drop,inBuild=b>=rec.drop-4&&b<rec.drop;
    if(!inDrop&&!inBuild&&b<rec.intro)continue;
    let s0=Math.round(b*beatS),aLen=Math.min(len-s0,Math.round(beatS*.44));
    let hz=midiHz(syn.root+arpPat[st%16]+(inDrop?12:0));
    let ph=0;
    for(let i=0;i<aLen;i++){
      let t=i/sr,env=Math.min(1,t*200)*Math.exp(-t*11);
      ph=(ph+hz/sr)%1;
      let v=((ph<.5?1:-1)*.35+Math.sin(ph*Math.PI*2)*.65)*env*(inDrop?.14:.09);
      let pan=.5+.35*Math.sin(st*.7);
      L[s0+i]+=v*(1-pan*.5);R0[s0+i]+=v*(.5+pan*.5);
    }
  }

  // Tier-3 style signatures layered onto the shared house/techno engine.
  const style=syn.style;
  const tier3=["afro","electro","chicago","dub","hardgroove","industrial","basshouse","trance","jackin","breaks"].includes(style);
  if(tier3){
    const add=(at,dur,fn)=>{
      const s0=Math.max(0,Math.round(at*beatS));
      const n=Math.min(len-s0,Math.round(dur*sr));
      for(let i=0;i<n;i++){const v=fn(i/sr,i); if(!v) continue; L[s0+i]+=v[0]; R0[s0+i]+=v[1];}
    };
    if(style==="afro"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop) continue;
        for(const [off,tone] of [[.5,190],[1.5,150],[2.5,210],[3.25,170]]){
          add(b+off,.16,(t)=>{const env=Math.exp(-t*18); const v=Math.sin(2*Math.PI*tone*t)*env*.16; return [v*.8,v];});
        }
        add(b+.75,.08,(t)=>{const env=Math.exp(-t*40); const nse=(rnd()*2-1)*env*.08; return [nse,nse*.6];});
      }
    }else if(style==="electro"){
      for(let b=0;b<chart.duration;b+=.5){
        if(isBreak(b)&&b<rec.drop-4) continue;
        const hz=midiHz(syn.root+12+(Math.floor(b*2)%4===3?7:0));
        add(b,.18,(t)=>{const env=Math.exp(-t*16); const ph=(hz*t)%1; const v=(ph<.5?1:-1)*env*.12; return [v,v*.7];});
      }
    }else if(style==="chicago"){
      for(let b=0;b<chart.duration;b+=2){
        if(b<rec.intro) continue;
        const rootN=syn.root+12+syn.scale[Math.floor(b/2)%syn.scale.length];
        const freqs=[0,4,7,11].map(iv=>midiHz(rootN+iv));
        add(b+.5,beatS/sr*1.1,(t)=>{
          const env=Math.min(1,t*80)*Math.exp(-t*3.2);
          let sL=0,sR=0;
          freqs.forEach((f,k)=>{const w=Math.sin(2*Math.PI*f*t); if(k%2) sR+=w; else sL+=w;});
          return [sL*env*.07,sR*env*.07];
        });
      }
    }else if(style==="dub"){
      for(let b=2;b<chart.duration;b+=4){
        const rootN=syn.root+12+syn.scale[Math.floor(b/4)%syn.scale.length];
        for(let echo=0;echo<4;echo++){
          const amp=.12*Math.pow(.55,echo);
          add(b+echo*.75,beatS/sr*1.6,(t)=>{
            const env=Math.min(1,t*30)*Math.exp(-t*1.6);
            const v=(Math.sin(2*Math.PI*midiHz(rootN)*t)+.5*Math.sin(2*Math.PI*midiHz(rootN+7)*t))*env*amp;
            return echo%2?[v*.4,v]:[v,v*.4];
          });
        }
      }
    }else if(style==="hardgroove"){
      for(let st=0;st<chart.duration*4;st++){
        const b=st/4;
        if(isBreak(b)&&b<rec.drop) continue;
        if(st%2===1) add(b,.05,(t)=>{const env=Math.exp(-t*55); const nse=(rnd()*2-1)*env*.07; return [nse*.7,nse];});
        if(st%4===2) add(b,.09,(t)=>{const env=Math.exp(-t*30); const v=Math.sin(2*Math.PI*180*t)*env*.12; return [v,v*.85];});
      }
    }else if(style==="industrial"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop-4) continue;
        add(b+.5,.12,(t)=>{const env=Math.exp(-t*22); const nse=Math.tanh((rnd()*2-1)*3)*env*.14; return [nse,nse*.9];});
        if(b%4===3) add(b+.75,.2,(t)=>{const env=Math.exp(-t*12); const v=Math.tanh(Math.sin(2*Math.PI*(90-t*40)*t)*2)*env*.1; return [v*.8,v];});
      }
    }else if(style==="basshouse"){
      for(let st=0;st<chart.duration*2;st++){
        const b=st/2;
        if(isBreak(b)&&b<rec.drop-4) continue;
        const hz=midiHz(syn.root+(st%4===3?12:0));
        add(b+.5,.22,(t)=>{
          const env=Math.min(1,t*200)*Math.exp(-t*7);
          const wob=.5+.5*Math.sin(2*Math.PI*(b>=rec.drop?6:3)*t);
          const v=Math.tanh(Math.sin(2*Math.PI*hz*t)*2.2)*env*(.16+.16*wob);
          return [v,v];
        });
      }
    }else if(style==="trance"){
      for(let st=0;st<chart.duration*4;st++){
        const b=st/4;
        if(b<rec.intro) continue;
        const hz=midiHz(syn.root+24+arpPat[st%16]);
        add(b,.12,(t)=>{
          const env=Math.exp(-t*14);
          let v=0;
          for(let d=-2;d<=2;d++) v+=((hz*(1+d*.006)*t)%1)*2-1;
          v=v/5*env*(b>=rec.drop?.11:.07);
          const pan=.5+.4*Math.sin(st*.9);
          return [v*(1-pan*.4),v*(.6+pan*.4)];
        });
      }
    }else if(style==="jackin"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop) continue;
        const swing=.08;
        add(b+.5+swing,.07,(t)=>{const env=Math.exp(-t*48); const nse=(rnd()*2-1)*env*.1; return [nse,nse*.75];});
        if(b%2===1) add(b+.25,.16,(t)=>{
          const env=Math.min(1,t*90)*Math.exp(-t*8);
          const f=midiHz(syn.root+19);
          const v=(Math.sin(2*Math.PI*f*t)+.4*Math.sin(2*Math.PI*f*2*t))*env*.1;
          return [v*.75,v];
        });
      }
    }else if(style==="breaks"){
      for(let b=0;b<chart.duration;b++){
        if(b<rec.intro) continue;
        // broken beat: extra kick on the "and" of 2, snare displaced
        if(!isBreak(b) || b>=rec.drop){
          add(b+1.5,.16,(t)=>{
            const env=Math.exp(-t*14);
            const f=48+90*Math.exp(-t*30);
            const v=Math.tanh(Math.sin(2*Math.PI*f*t)*1.6)*env*.28;
            return [v,v];
          });
          add(b+2.5,.12,(t)=>{const env=Math.exp(-t*24); const n=(rnd()*2-1)*env*.16; return [n*.9,n];});
        }
      }
    }
  }


  // Additional 20-track style signatures (chill, mid, extreme)
  const extraStyles=["lofi","nudisco","ambient","balearic","chillmin","deepdub","organic","tribal","synthwave","mingroove","hardhouse","euphoric","darktech","acidbreaks","dnbtech","hardstyle","psytrance","schranz","gabber","hypercore"];
  if(extraStyles.includes(style)){
    const add=(at,dur,fn)=>{
      const s0=Math.max(0,Math.round(at*beatS));
      const n=Math.min(len-s0,Math.round(dur*sr));
      for(let i=0;i<n;i++){const v=fn(i/sr,i); if(!v) continue; L[s0+i]+=v[0]; R0[s0+i]+=v[1];}
    };
    if(style==="lofi"){
      for(let b=0;b<chart.duration;b+=4){
        const rN=syn.root+12+syn.scale[Math.floor(b/4)%syn.scale.length];
        const fs=[0,3,7,10].map(iv=>midiHz(rN+iv));
        add(b,beatS/sr*3.4,(t)=>{
          const env=Math.min(1,t*16)*Math.exp(-t*1.1);
          let sL=0,sR=0;
          fs.forEach((f,k)=>{const w=Math.sin(2*Math.PI*f*t)*(1+.15*Math.sin(2*Math.PI*4.5*t)); if(k%2)sR+=w;else sL+=w;});
          const dust=(rnd()>.996?(rnd()*2-1)*.06:0);
          return [sL*env*.065+dust,sR*env*.065+dust];
        });
      }
    }else if(style==="nudisco"){
      for(let st=0;st<chart.duration*2;st++){
        const b=st/2; if(isBreak(b)&&b<rec.drop)continue;
        const hz=midiHz(syn.root+(st%2?12:0)+syn.scale[Math.floor(b)%syn.scale.length]);
        add(b,.18,(t)=>{const env=Math.exp(-t*12); const v=Math.sin(2*Math.PI*hz*t)*env*.14; return [v*.9,v];});
      }
      for(let b=1;b<chart.duration;b+=2){
        const f=midiHz(syn.root+24+syn.scale[Math.floor(b/2)%syn.scale.length]);
        add(b,.22,(t)=>{const env=Math.min(1,t*60)*Math.exp(-t*6); const v=(((f*t)%1)*2-1)*env*.07; return [v,v*.7];});
      }
    }else if(style==="ambient"){
      for(let b=0;b<chart.duration;b+=8){
        const rN=syn.root+12+syn.scale[Math.floor(b/8)%syn.scale.length];
        const f1=midiHz(rN),f2=midiHz(rN+7),f3=midiHz(rN+12);
        add(b,beatS/sr*7.6,(t)=>{
          const env=Math.min(1,t*.9)*Math.exp(-t*.38);
          const l=Math.sin(2*Math.PI*f1*t)+.6*Math.sin(2*Math.PI*f2*1.003*t);
          const r=Math.sin(2*Math.PI*f1*.997*t)+.6*Math.sin(2*Math.PI*f3*t);
          return [l*env*.07,r*env*.07];
        });
      }
    }else if(style==="balearic"){
      for(let st=0;st<chart.duration*2;st++){
        const b=st/2; if(b<rec.intro&&st%2)continue;
        const hz=midiHz(syn.root+12+syn.scale[(st*2)%syn.scale.length]);
        add(b,.24,(t)=>{const env=Math.exp(-t*9); const v=(Math.sin(2*Math.PI*hz*t)+.3*Math.sin(2*Math.PI*hz*2*t))*env*.095; return [v*(st%2?.6:1),v*(st%2?1:.6)];});
      }
    }else if(style==="chillmin"){
      for(let st=0;st<chart.duration*4;st++){
        const b=st/4; if(st%3===1){
          add(b,.035,(t)=>{const env=Math.exp(-t*95); const v=Math.sin(2*Math.PI*1400*t)*env*.065; return [v*.6,v];});
        }
      }
    }else if(style==="deepdub"){
      for(let b=1.5;b<chart.duration;b+=4){
        const rN=syn.root+12+syn.scale[Math.floor(b/4)%syn.scale.length];
        for(let e=0;e<3;e++){
          const amp=.1*Math.pow(.52,e);
          add(b+e*.75,beatS/sr*1.4,(t)=>{const env=Math.exp(-t*2.4); const v=(Math.sin(2*Math.PI*midiHz(rN)*t)+.5*Math.sin(2*Math.PI*midiHz(rN+3)*t))*env*amp; return e%2?[v*.45,v]:[v,v*.45];});
        }
      }
    }else if(style==="organic"){
      for(let b=0;b<chart.duration;b++){
        add(b+.75,.07,(t)=>{const env=Math.exp(-t*42); const v=Math.sin(2*Math.PI*(520-t*200)*t)*env*.085; return [v,v*.75];});
        add(b+.25,.05,(t)=>{const env=Math.exp(-t*60); const n=(rnd()*2-1)*env*.05; return [n*.7,n];});
      }
    }else if(style==="tribal"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop)continue;
        for(const [off,f0] of [[.25,165],[.75,220],[1.5,140],[2.75,250]]){
          add(b+off,.14,(t)=>{const env=Math.exp(-t*20); const v=Math.sin(2*Math.PI*(f0*Math.exp(-t*4))*t)*env*.14; return [v*(off>1?1:.7),v*(off>1?.7:1)];});
        }
      }
    }else if(style==="synthwave"){
      for(let b=0;b<chart.duration;b+=2){
        const rN=syn.root+12+syn.scale[Math.floor(b/2)%syn.scale.length];
        const f=midiHz(rN);
        add(b,beatS/sr*1.7,(t)=>{
          const env=Math.min(1,t*24)*Math.exp(-t*1.8);
          const l=(((f*1.004*t)%1)*2-1)+(((f*2*t)%1)*2-1)*.4;
          const r=(((f*.996*t)%1)*2-1)+(((f*2.003*t)%1)*2-1)*.4;
          return [l*env*.065,r*env*.065];
        });
      }
    }else if(style==="mingroove"){
      for(let st=0;st<chart.duration*4;st++){
        const b=st/4; if(st%5===0){
          const f=midiHz(syn.root+24+syn.scale[st%syn.scale.length]);
          add(b,.09,(t)=>{const env=Math.exp(-t*28); const v=Math.sin(2*Math.PI*f*t+2.2*Math.sin(2*Math.PI*f*2*t))*env*.095; return [v*.75,v];});
        }
      }
    }else if(style==="hardhouse"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop-4)continue;
        const f=midiHz(syn.root+12);
        add(b+.5,.2,(t)=>{const env=Math.exp(-t*14); const v=Math.sin(2*Math.PI*f*t+3.2*Math.exp(-t*24)*Math.sin(2*Math.PI*f*2*t))*env*.18; return [v,v];});
      }
    }else if(style==="euphoric"){
      for(let st=0;st<chart.duration*2;st++){
        const b=st/2; if(b<rec.intro)continue;
        const f=midiHz(syn.root+24+arpPat[st%16]);
        add(b,.22,(t)=>{
          const env=Math.min(1,t*80)*Math.exp(-t*7);
          let v=0; for(let d=-2;d<=2;d++)v+=(((f*(1+d*.007)*t)%1)*2-1);
          v=(v/5)*env*(b>=rec.drop?.12:.075);
          return [v*(st%2?.7:1),v*(st%2?1:.7)];
        });
      }
    }else if(style==="darktech"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop)continue;
        add(b+.5,.18,(t)=>{const env=Math.exp(-t*12); const v=Math.tanh(Math.sin(2*Math.PI*56*t)*2.2)*env*.15; return [v,v];});
        if(b%4===2) add(b+.75,.14,(t)=>{const env=Math.exp(-t*24); const v=Math.sin(2*Math.PI*690*t+4*Math.sin(2*Math.PI*980*t))*env*.075; return [v*.6,v];});
      }
    }else if(style==="acidbreaks"){
      for(let b=0;b<chart.duration;b++){
        if(b<rec.intro)continue;
        add(b+1.5,.14,(t)=>{const env=Math.exp(-t*18); const f=50+85*Math.exp(-t*28); const v=Math.tanh(Math.sin(2*Math.PI*f*t)*1.8)*env*.22; return [v,v];});
        add(b+2.25,.1,(t)=>{const env=Math.exp(-t*32); const n=(rnd()*2-1)*env*.13; return [n,n*.8];});
      }
    }else if(style==="dnbtech"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop)continue;
        add(b+1.5,.14,(t)=>{const env=Math.exp(-t*22); const n=(rnd()*2-1)*env*.18; return [n*.9,n];});
        const f=midiHz(syn.root);
        add(b,beatS/sr*.9,(t)=>{const env=Math.exp(-t*4); const v=Math.tanh((Math.sin(2*Math.PI*f*t)+Math.sin(2*Math.PI*f*1.012*t))*1.5)*env*.15; return [v*.9,v];});
      }
    }else if(style==="hardstyle"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop-4)continue;
        add(b+.35,.22,(t)=>{const env=Math.min(1,t*14)*Math.exp(-t*6); const f=midiHz(syn.root); const v=Math.tanh(Math.sin(2*Math.PI*f*t)*3.2)*env*.19; return [v,v];});
        if(b>=rec.drop&&b%2===0){
          const f=midiHz(syn.root+24+syn.scale[b%syn.scale.length]);
          add(b,.18,(t)=>{const env=Math.exp(-t*10); const v=Math.tanh((((f*(1+.08*Math.sin(2*Math.PI*12*t))*t)%1)*2-1)*2)*env*.1; return [v,v*.85];});
        }
      }
    }else if(style==="psytrance"){
      for(let st=0;st<chart.duration*4;st++){
        if(st%4===0)continue;
        const b=st/4; if(isBreak(b)&&b<rec.drop-4)continue;
        const f=midiHz(syn.root);
        add(b,.095,(t)=>{const env=Math.exp(-t*28); const v=Math.tanh((((f*t)%1)*2-1)*1.8)*env*.17; return [v,v];});
      }
      for(let b=0;b<chart.duration;b+=4){
        if(b<rec.intro)continue;
        add(b+3.5,.18,(t)=>{const env=Math.exp(-t*14); const f=1600*Math.exp(-t*16); const v=Math.sin(2*Math.PI*f*t)*env*.09; return [v*.6,v];});
      }
    }else if(style==="schranz"){
      for(let st=0;st<chart.duration*4;st++){
        const b=st/4; if(isBreak(b)&&b<rec.drop)continue;
        add(b,.075,(t)=>{const env=Math.exp(-t*38); const n=Math.tanh((rnd()*2-1)*3.5)*env*(st%2?.11:.07); return [n*(st%2?1:.75),n*(st%2?.75:1)];});
      }
    }else if(style==="gabber"){
      for(let b=0;b<chart.duration;b++){
        if(isBreak(b)&&b<rec.drop-4)continue;
        add(b,.18,(t)=>{const env=Math.exp(-t*12); const f=52+130*Math.exp(-t*36); const v=Math.tanh(Math.sin(2*Math.PI*f*t)*3.6)*env*.22; return [v,v];});
        if(b>=rec.drop&&b%4===2){
          const f=midiHz(syn.root+19);
          add(b,.28,(t)=>{const env=Math.exp(-t*6); const v=Math.tanh(((((f*(1+.03*t)*t)%1)*2-1)+(((f*.99*t)%1)*2-1))*1.8)*env*.11; return [v*.9,v];});
        }
      }
    }else if(style==="hypercore"){
      for(let st=0;st<chart.duration*4;st++){
        const b=st/4; if(isBreak(b)&&b<rec.drop)continue;
        const f=midiHz(syn.root+24+arpPat[st%16]);
        add(b,.09,(t)=>{const env=Math.exp(-t*20); const v=Math.tanh((((f*t)%1)*2-1)*1.7)*env*(b>=rec.drop?.13:.08); return [v*(st%2?.7:1),v*(st%2?1:.7)];});
      }
    }
  }

  // Soft master limiter so stereo output is punchy, loud, and clip-free
  for(let i=0;i<len;i++){
    L[i]=Math.tanh(L[i]*1.15)*.92;
    R0[i]=Math.tanh(R0[i]*1.15)*.92;
  }
  return buf;
}
async function fs(t,e){
  let n=e.record.synth?renderSynthTrack(t,e):await S0(t,e.mode,"subshift/"+ns(e.record));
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
    this.zeroFrame=Math.round(a*i)-Math.round(s*i),this.play(this.original?o.master:o.backing,Math.round(a*i)/i,1,Math.round(s*i)/i);
    // Notes removed from an easier chart still belong to the song. Play their
    // slices automatically so the backing track stays complete.
    if(!this.original&&this.set.audioNotes&&o?.slices){
      const playable=new Set(this.set.notes.map(note=>note.id));
      for(const note of this.set.audioNotes){
        if(playable.has(note.id))continue;
        const slice=o.slices[note.id];
        if(!slice)continue;
        const at=note.b*n;
        if(at+slice.duration<=s+1e-4)continue;
        const offset=Math.max(0,s-at);
        const when=(this.zeroFrame+Math.round(at*i))/i;
        if(when+slice.duration-offset<this.ctx.currentTime)continue;
        this.play(slice,Math.max(when,this.ctx.currentTime),1,offset+Math.max(0,this.ctx.currentTime-when));
      }
    }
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
    if(k&&h>.1){
      let D=h*(1-b)*.79;
      for(let st=0;st<(r?2:4);st++){
        let vt=s+$*K*(.34+.012*st),Kt=n*(.134+.018*st),At=s-$*K*(.21+$t(c*1.5)*.084-.011*st),bn=o+n*.03;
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
  if(i.perfect&&c<5.2)for(let h=0;h<(r?8:17);h++){
    let g=c-h*(r?.24:.12);
    if(g<0||g>3.1)continue;
    let v=1-Math.exp(-g*1.46);
    for(let K of[-1,1]){
      let B=o-n*.27*v,$=s+K*(a*1.58+v*P*(.06+.05*$t(h*1.27+g*.81))),C=n*(.022+v*(.047+.049*g));
      U(t,x,$,B,C,C*1.32,R((r?1.06:.71)-g*(r?.36:.235))),g<.5&&U(t,k,$,B,C*.48,C*.97,.34*(1-2*g))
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
  let{w:a,h:o,tall:i}=e,rh=o*.62;
  if(t.clearRect(0,0,a+1,rh+1),!n)return;
  Ot();
  let r=a/2,l=(i?.294:.312)*o,c=i?R(.2226*o,.3*a,.49*a):R(.7111*o,.29*a,.52*a),f=c*(i?.321:.207),d=o*(i?.072:.138),u=o*(i?.44:.49);
  t.save(),Lo(t,a,o,r,l,f,d,n);
  let p=t.createLinearGradient(0,u-o*.02,0,rh);
  p.addColorStop(0,"#08020400"),p.addColorStop(1,"#080204"),t.fillStyle=p,t.fillRect(0,u-o*.02,a,rh-u+o*.02),t.globalCompositeOperation="lighter",Co(t,a,o,c,i,n,s),To(t,r,l,f,d,n,s),gpu?panelLights(t,a,o,n,level):(Ko(t,a,o,r,f,u,n,s),Eo(t,a,o,r,f,u,n,s)),t.restore();
  drawCrowdBackdrop(t,a,o,i,n,s,level)
}
// Crowd atmosphere overhaul: drifting smoke and coloured laser fans in the background
// above and behind the crowd, plus many small flickering coloured lights far back in the crowd.
function drawCrowdBackdrop(t,a,o,tall,show,low,level){
  const d=show.director||{};
  const time=show.time||0;
  const reduce=!!(typeof H!=='undefined'&&H.reduce);
  const flashes=typeof H!=='undefined'?(H.flashes??100)/100:1;
  const smokeMul=typeof H!=='undefined'?(H.fxSmoke??100)/100:1;
  const laserAmt=typeof H!=='undefined'?(H.fxLaserAmount??100)/100:1;
  const laserInt=typeof H!=='undefined'?(H.fxLaserIntensity??100)/100:1;
  const crowdLitMul=typeof H!=='undefined'?(H.fxCrowdLights??100)/100:1;
  const mt=reduce?time*.35:time;
  const rh=o*.62;
  const horizon=o*(tall?.50:.47);
  const top=o*(tall?.10:.06);
  t.save();
  t.beginPath();t.rect(0,0,a,rh);t.clip();

  // 1. Smoke banks: soft drifting puffs layered behind the crowd line.
  t.globalCompositeOperation="lighter";
  const puffs=low?7:level>=2?14:10;
  const haze=(.55+.45*(d.fog??.4))*smokeMul;
  for(let i=0;i<puffs;i++){
    const seed=i*12.9898;
    const base=(i+.5)/puffs;
    const drift=((base+mt*(.006+(i%3)*.0025))%1.2)-.1;
    const px=drift*a;
    const py=top+(horizon-top)*(.25+.6*(.5+.5*Math.sin(seed*1.7)))+Math.sin(mt*.23+seed)*o*.015;
    const rx=a*(.10+.07*(.5+.5*Math.sin(seed*2.3)))*(tall?1.25:1);
    const ry=o*(.06+.04*(.5+.5*Math.cos(seed*1.1)));
    const tint=i%4===0?[255,70,90]:i%4===1?[150,90,190]:i%4===2?[90,120,200]:[230,120,80];
    const alpha=(.24+.12*(.5+.5*Math.sin(mt*.7+seed)))*haze;
    t.save();
    t.translate(px,py);t.scale(1,ry/rx);
    const g=t.createRadialGradient(0,0,0,0,0,rx);
    g.addColorStop(0,'rgba('+tint[0]+','+tint[1]+','+tint[2]+','+alpha.toFixed(3)+')');
    g.addColorStop(.55,'rgba('+tint[0]+','+tint[1]+','+tint[2]+','+(alpha*.45).toFixed(3)+')');
    g.addColorStop(1,'rgba('+tint[0]+','+tint[1]+','+tint[2]+',0)');
    t.fillStyle=g;
    t.beginPath();t.arc(0,0,rx,0,Math.PI*2);t.fill();
    t.restore();
  }


  // Layered smoke wisps drifting across the background above the crowd.
  const wisps=smokeMul<=.01?0:(low?3:5);
  for(let i=0;i<wisps;i++){
    const seed=i*5.17+2.3;
    const y=top+(horizon-top)*(.18+i*.16)+Math.sin(mt*.31+seed)*o*.012;
    const drift=((mt*(.012+(i%2)*.006)+i*.37)%1.4)-.2;
    t.save();
    t.globalAlpha=1;
    for(let k=0;k<6;k++){
      const px=((drift+k*.19)%1.4-.2)*a;
      const py=y+Math.sin(k*1.7+seed+mt*.4)*o*.018;
      const rx=a*(.13+.04*Math.sin(k+seed))*(tall?1.2:1);
      const ry=o*(.028+.012*(k%3));
      const tint=i%2? [170,150,190] : [210,120,120];
      const alpha=(.10+.05*(.5+.5*Math.sin(mt*.5+k+seed)))*haze;
      t.save();
      t.translate(px,py);t.scale(1,ry/rx);
      const g=t.createRadialGradient(0,0,0,0,0,rx);
      g.addColorStop(0,'rgba('+tint[0]+','+tint[1]+','+tint[2]+','+alpha.toFixed(3)+')');
      g.addColorStop(.6,'rgba('+tint[0]+','+tint[1]+','+tint[2]+','+(alpha*.4).toFixed(3)+')');
      g.addColorStop(1,'rgba('+tint[0]+','+tint[1]+','+tint[2]+',0)');
      t.fillStyle=g;t.beginPath();t.arc(0,0,rx,0,Math.PI*2);t.fill();
      t.restore();
    }
    t.restore();
  }

  // 2. Background laser fans from fixtures high on both sides, sweeping slowly.
  const laserCols=[[255,40,70],[40,255,140],[60,170,255],[255,60,220],[170,255,60],[255,170,40]];
  const beamsPerSide=low?3:level>=2?6:4;
  const presence=.55+.45*(d.laserPresence??1);
  const energy=.55+.45*(d.power??.5)+.25*(d.laserFan??0);
  for(let side=-1;side<=1;side+=2){
    const sx=a*(.5+side*(tall?.30:.36));
    const sy=o*(tall?.13:.10);
    for(let j=0;j<beamsPerSide;j++){
      const col=laserCols[(j+(side>0?3:0))%laserCols.length];
      const spread=(j/(beamsPerSide-1)-.5);
      const sweep=Math.sin(mt*(.45+j*.07)+j*1.3+side)*(.10+.04*j);
      const ang=Math.PI/2 - side*(.55+spread*.95+sweep);
      const len=Math.max(a,o)*1.1;
      const ex=sx+Math.cos(ang)*len, ey=sy+Math.sin(ang)*len;
      const pulse=.7+.3*Math.sin(mt*2.1+j*2.2+side);
      const alpha=R(presence*energy*pulse*(flashes<=.01?.45:.85)*laserInt*Math.min(1.5,laserAmt));
      const grad=t.createLinearGradient(sx,sy,ex,ey);
      grad.addColorStop(0,'rgba('+col[0]+','+col[1]+','+col[2]+','+alpha.toFixed(3)+')');
      grad.addColorStop(.6,'rgba('+col[0]+','+col[1]+','+col[2]+','+(alpha*.55).toFixed(3)+')');
      grad.addColorStop(1,'rgba('+col[0]+','+col[1]+','+col[2]+',0)');
      t.strokeStyle=grad;
      t.lineWidth=Math.max(2.5,a*.006);
      t.globalAlpha=.35;
      t.beginPath();t.moveTo(sx,sy);t.lineTo(ex,ey);t.stroke();
      t.globalAlpha=1;
      t.lineWidth=Math.max(1,a*.0016);
      t.beginPath();t.moveTo(sx,sy);t.lineTo(ex,ey);t.stroke();
    }
    const eg=t.createRadialGradient(sx,sy,0,sx,sy,a*.03);
    eg.addColorStop(0,'rgba(255,230,230,'+(presence*.7).toFixed(3)+')');
    eg.addColorStop(1,'rgba(255,80,80,0)');
    t.fillStyle=eg;t.fillRect(sx-a*.03,sy-a*.03,a*.06,a*.06);
  }

  // 3. Distant flickering lights far back in the crowd.
  const palette=[[255,46,140],[38,216,255],[140,255,64],[255,184,46],[140,90,255],[50,115,255],[255,80,60],[80,255,210]];
  const cols=low?24:level>=2?52:38;
  const rows=low?2:3;
  const crowdTop=o*(tall?.36:.315);
  const crowdBand=o*(tall?.07:.075);
  for(let r=0;r<rows;r++){
    for(let i=0;i<cols;i++){
      const seed=i*7.31+r*3.17;
      const fx=((i+.5)/cols+(r%2)*.5/cols)+Math.sin(seed)*.006;
      if(fx<0||fx>1)continue;
      const lx=fx*a;
      const ly=crowdTop+crowdBand*(r/(rows-1||1))+Math.sin(seed*2.1)*o*.006;
      const ph=mt*(2.2+(i%5)*.7)+seed*1.9;
      let fl=.5+.5*Math.sin(ph)*Math.sin(ph*.37+seed);
      fl=fl*fl;
      if(flashes<=.01)fl=.45; else fl=.15+.85*fl*(.4+.6*flashes);
      fl*=crowdLitMul;
      if(fl<=.01)continue;
      const col=palette[(i*3+r*5)%palette.length];
      const depth=1-r*.22;
      const rad=Math.max(2.2,a*(tall?.012:.0065))*(1-r*.15);
      const glow=t.createRadialGradient(lx,ly,0,lx,ly,rad*3.2);
      glow.addColorStop(0,'rgba('+col[0]+','+col[1]+','+col[2]+','+(fl*.42*depth).toFixed(3)+')');
      glow.addColorStop(.4,'rgba('+col[0]+','+col[1]+','+col[2]+','+(fl*.14*depth).toFixed(3)+')');
      glow.addColorStop(1,'rgba('+col[0]+','+col[1]+','+col[2]+',0)');
      t.fillStyle=glow;
      t.fillRect(lx-rad*3.2,ly-rad*3.2,rad*6.4,rad*6.4);
      t.fillStyle='rgba('+Math.min(255,col[0]+90)+','+Math.min(255,col[1]+90)+','+Math.min(255,col[2]+90)+','+(fl*.85*depth).toFixed(3)+')';
      t.beginPath();t.arc(lx,ly,rad*.42,0,Math.PI*2);t.fill();
    }
  }
  t.restore();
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
    if(r!==p){
      let col=u==="PERFECT"?"#ffe68a":u==="GREAT"?"#ff7452":u==="GOOD"?"#72e8ff":u==="MISS"?"#ff7d85":"#ff3b28";
      Yo(s,d,u,col);Oo(s,a,o);r=p;
    }
    if(c||f>.32){
      i.style.transform="none";
    }else{
      let t0=Math.max(0,f);
      let S=1+.15*Math.exp(-t0*16);
      let ty=-6*Math.exp(-t0*14);
      i.style.transform="translateY("+ty.toFixed(2)+"px) scale("+S.toFixed(4)+")";
    }
  }
}
const STYLE_BONUS_MAX=40;
function cosmeticCreditBonus(credits){
  if(!credits||credits<=0)return 0;
  if(credits<=150)return 2;
  if(credits<=450)return 3;
  if(credits<=900)return 4;
  return 5;
}
function styleBonusPct(owned){
  if(!Array.isArray(owned))return 0;
  let total=0;
  for(let id of owned){
    let item=Rn.find(x=>x.id===id&&(x.kind==="deck"||x.kind==="hand"||x.kind==="light"));
    if(item&&item.creditBonus)total+=item.creditBonus;
  }
  return Math.min(STYLE_BONUS_MAX,total);
}
const DIFF_CREDIT_MULT={Easy:1,Normal:1.25,Hard:1.6};
var Ae={credits:100,gems:2},v0=10,Go={
  lowline:[0,0,1],ivory:[60,60,1],afterhours:[150,90,1],bongo:[260,110,1],sidewinder:[390,140,1],
  shutter:[550,170,1],blackice:[740,200,1],redline:[950,240,1],nightbus:[1190,280,1],overdrive:[1500,350,1],
  velvet:[180,220,2],submerge:[320,280,2],acidrain:[500,350,3],monolith:[720,420,3],horizon:[960,500,4],
  motorcity:[1250,600,4],twostep:[1550,700,5],solstice:[1900,820,5],turbine:[2300,960,6],hyperdrive:[2800,1150,7],
  sahara:[3200,1300,8],circuit:[3650,1460,8],southloop:[4150,1640,9],dubline:[4700,1840,9],stampede:[5300,2060,10],
  industria:[5950,2300,10],bassline:[6650,2560,11],skytrace:[7400,2840,11],jackpot:[8200,3140,12],breakbeat:[9100,3460,13],
  driftwood:[40,60,1],mirrorball:[80,90,1],mistline:[120,115,1],sundeck:[170,145,2],softpulse:[230,175,2],nightmist:[310,210,3],glidepath:[400,240,3],totem:[880,480,4],neonwave:[1380,640,5],static:[1720,780,5],pumphouse:[2150,940,6],prism:[2650,1120,7],shadowrun:[3350,1320,8],kinetic:[4250,1550,9],neuro:[5600,2400,10],ironclad:[6900,2900,11],voltstorm:[8400,3450,12],schranz:[9900,4000,13],overclock:[11500,4600,14],singularity:[13500,5200,16]
},Zn=Mt.map(({id:t,title:e,genre:n,bpm:s,tier:tr,creditMult:cm,color:col},a)=>{
  let[o,i,lvl=1]=Go[t]||[0,0,1];
  let multStr=cm&&cm>1?" · "+cm.toFixed(2).replace(/0$/,"")+"x CR":"";
  return{id:t,name:e,kind:"track",fame:o,credits:i,reqLevel:lvl,tier:tr||1,creditMult:cm||1,index:a,info:(tr>=4?"TIER 4 · ":tr>=3?"TIER 3 · ":tr>=2?"TIER 2 · ":cm>1?"CHILL · ":"")+n+" · "+s+" BPM"+multStr,color:col||"#ff392d"}
}),we=[...Zn].sort((t,e)=>(t.tier-e.tier)||(t.fame-e.fame)),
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
].map(([t,e,n,s,a,o])=>({id:t,name:e,color:n,fame:s,credits:a,info:o,kind:"deck",creditBonus:cosmeticCreditBonus(a)})),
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
].map(([t,e,n,s,a,o])=>({id:t,name:e,color:n,fame:s,credits:a,info:o,kind:"hand",creditBonus:cosmeticCreditBonus(a)})),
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
].map(([t,e,n,s,a])=>({id:t,name:e,color:n,fame:s,credits:a,kind:"light",info:"Glowing pad rims and hit effects",creditBonus:cosmeticCreditBonus(a)})),
Ut={deck:jo,hand:_o,light:k0,track:we},Rn=Object.values(Ut).flat(),wn={deck:"deck",hand:"hand",light:"equipped"};
function Zt(t,e){
  if(t.owns(e.id)){
    let n=wn[e.kind];
    return n&&t[n]===e.id?"equipped":"owned"
  }
  return(t.fame<e.fame||(e.reqLevel&&t.level<e.reqLevel))?"locked":t.credits>=e.credits?"ready":"short"
}

// DJ booth upgrades. Each part has 5 levels; level 0 is the stock booth.
// Bonuses are additive percentage points on the credits earned from a set.
var boothParts=[
  {id:"decks",name:"TURNTABLES",bonus:4,costs:[60,110,195,350,630],color:"#ffb347",
   info:"Heavier platters and a polished platter finish.",
   levels:["Stock decks","Balanced platters","Chrome platters","Brass platter rings","Gold-plated decks","Signature decks"]},
  {id:"mixer",name:"MIXER",bonus:3,costs:[50,90,160,290,525],color:"#ff4a3a",
   info:"Cleaner channels and brighter channel LEDs.",
   levels:["Stock mixer","LED channel meters","Dual LED meters","Lit fader bank","Club mixer","Flagship mixer"]},
  {id:"speakers",name:"SPEAKERS",bonus:4,costs:[70,130,240,445,820],color:"#ff7a45",
   info:"Bigger stacks that push the room harder.",
   levels:["Stock monitors","Side monitors","Speaker stacks","Double stacks","Club stacks","Arena stacks"]},
  {id:"headphones",name:"HEADPHONES",bonus:2,costs:[40,70,125,215,375],color:"#ffd27a",
   info:"Better cans for tighter cueing.",
   levels:["Stock headphones","Padded cups","Closed-back cans","Studio cans","Gold-trim cans","Reference cans"]},
  {id:"fx",name:"FX UNIT",bonus:3,costs:[80,150,275,505,935],color:"#ff5ab7",
   info:"An effects rack with reactive lights.",
   levels:["No FX unit","Compact FX box","FX rack","Lit FX rack","Performance FX","Signature FX rig"]}
];
var boothMaxLevel=5;

// Cosmetics shop catalogs: Tap FX (pad press & note shatter) and Hand FX (aura/effects on DJ hands)
var tapFxList=[
  {id:"default",name:"DEFAULT",credits:0,gems:0,level:1,color:"#ff2b1f",info:"Classic Voltage Red ripples and obsidian shards."},
  {id:"fire",name:"FIRE BURST",credits:250,gems:0,level:1,color:"#ff6a1a",info:"Blazing flame burst, orange-gold shockwave and rising cinders."},
  {id:"electric",name:"ELECTRIC ARC",credits:450,gems:0,level:1,color:"#4ce6ff",info:"High-voltage cyan-white lightning arcs crackling on impact."},
  {id:"purple",name:"PURPLE PLASMA",credits:700,gems:0,level:2,color:"#b84dff",info:"Violet plasma rings and glowing amethyst energy shards."},
  {id:"ice",name:"ICE CRYSTAL",credits:950,gems:0,level:2,color:"#8cf0ff",info:"Razor diamond frost shards and glacial crystal shimmer."},
  {id:"gold",name:"GOLD SPARKLE",credits:1400,gems:0,level:3,color:"#ffd24a",info:"Gleaming gold coin bursts and starburst glitter."},
  {id:"glitch",name:"PIXEL GLITCH",credits:1900,gems:0,level:4,color:"#ff3898",info:"Retro RGB pixel blocks and chromatic scanline bursts."},
  {id:"rainbow",name:"RAINBOW NEON",credits:0,gems:12,level:5,color:"#ff5ef7",info:"Prismatic spectrum shockwaves and rainbow neon sparks."}
];
var handFxList=[
  {id:"none",name:"NONE",credits:0,gems:0,level:1,color:"#888888",info:"Clean hands with no extra effect layer."},
  {id:"fire",name:"BURNING HANDS",credits:350,gems:0,level:1,color:"#ff6a1a",info:"Flickering flames and embers licking off both DJ hands."},
  {id:"purple",name:"PURPLE GLOW",credits:500,gems:0,level:1,color:"#b84dff",info:"Deep violet neon aura and glowing purple rim highlights."},
  {id:"electric",name:"ELECTRIC",credits:800,gems:0,level:2,color:"#4ce6ff",info:"Crackling electric arcs snapping across fingers and wrists."},
  {id:"frost",name:"FROST AURA",credits:1100,gems:0,level:2,color:"#8cf0ff",info:"Icy cyan mist, frozen rim highlights and frost motes."},
  {id:"gold",name:"GOLD CHROME",credits:1600,gems:0,level:3,color:"#ffd24a",info:"Liquid-gold metallic sheen and sparkling golden glints."},
  {id:"shadow",name:"SHADOW SMOKE",credits:2100,gems:0,level:4,color:"#d62848",info:"Dark club smoke wisps laced with glowing crimson embers."},
  {id:"neon",name:"NEON OUTLINE",credits:0,gems:15,level:5,color:"#56ffea",info:"Shifting cyberpunk neon contour pulsing to the beat."}
];
function cosmeticCatalog(kind){return kind==="hand"?handFxList:tapFxList;}

function boothLevel(t,e){
  let n=t&&typeof t==="object"?Number(t[e]):0;
  return Number.isInteger(n)?Math.min(boothMaxLevel,Math.max(0,n)):0
}
function boothBonusPct(t){
  return boothParts.reduce((e,n)=>e+n.bonus*boothLevel(t,n.id),0)
}
function boothUpgradeCost(t,e){
  let n=boothParts.find(s=>s.id===t);
  return!n||e<0||e>=boothMaxLevel?null:n.costs[e]
}
// Player XP & escalating level curve.
// XP required to advance from level L to L+1: 120 + 45*(L-1) + 8*(L-1)^2
// (L1->2: 120, L2->3: 173, L3->4: 242, L4->5: 327, L5->6: 428, L10->11: 1173).
function xpForLevel(lvl){
  let k=Math.max(0,(lvl|0)-1);
  return 120+k*45+k*k*8
}
function xpState(total){
  let xp=Math.max(0,Math.floor(Number(total)||0)),level=1,need=xpForLevel(1);
  while(xp>=need&&level<999){xp-=need;level++;need=xpForLevel(level)}
  return{level,xpInLevel:xp,xpForNext:need,totalXp:Math.max(0,Math.floor(Number(total)||0))}
}
function calcSetXp({score,precision,fullCombo,firstClear,difficulty}){
  let base=Math.ceil(score/400);
  let acc=Math.round(Pn(precision)*40);
  let fc=fullCombo?35:0;
  let first=firstClear?40:0;
  let mult=difficulty==="Hard"?1.45:difficulty==="Normal"?1.2:1;
  return Math.max(10,Math.round((base+acc+fc+first)*mult))
}
var bs="voltage.profile.v1",Ss=new Set(Mt.map(t=>t.id)),$s=()=>new Date(Date.now()).toDateString(),ue=t=>Number.isSafeInteger(t)&&t>0?t:0,Pn=t=>Number.isFinite(t)?Math.min(1,Math.max(0,t)):0,An=t=>typeof t=="string"?[...t.trim().replace(/\s+/g," ")].slice(0,14).join("").trimEnd():"";
function Is(t){
  let e=new Map;
  return t.sort((n,s)=>s.score-n.score||s.best-n.best||s.date-n.date).filter(({mode:n})=>{
    let s=(e.get(n)??0)+1;
    return e.set(n,s),s<=10
  })
}

var consumableBoosters=[
  {id:"double_cr",name:"2× Credits Pass",short:"2× CR",credits:140,charges:1,max:10,color:"#ffd166",info:"Doubles your total credits earned on your next completed set."},
  {id:"pack_50",name:"+50% Credits Pack",short:"+50% CR",credits:190,charges:3,max:15,color:"#ff9f1c",info:"Adds +50% base credits for your next 3 completed sets."},
  {id:"xp_boost",name:"2× XP Overdrive",short:"2× XP",credits:110,charges:1,max:10,color:"#4cc9f0",info:"Doubles all XP earned on your next completed set."},
  {id:"combo_shield",name:"Combo Shield",short:"SHIELD",credits:95,charges:1,max:10,color:"#00f5d4",info:"Forgives 1 missed note without breaking your combo. Only consumed if triggered."},
  {id:"lucky_tip",name:"Lucky Tip Jar",short:"LUCKY",credits:120,charges:1,max:10,color:"#ff5ab7",info:"50% chance to DOUBLE your set payout — otherwise guarantees +25% bonus tips."},
  {id:"encore",name:"Encore Bonus",short:"ENCORE",credits:130,charges:1,max:10,color:"#a8ff3e",info:"Finish with 85%+ accuracy to earn +160 CR and +35% bonus credits."}
];
var permMaxLevel=5;
var permBoosters=[
  {id:"crowd_tips",name:"Crowd Tips",color:"#ffd25c",costs:[180,360,620,980,1450],perLevel:"+1 CR / PERFECT",info:"Earn extra credits from the crowd for every PERFECT hit during a set."},
  {id:"daily_streak",name:"Daily Streak VIP",color:"#ff7eb6",costs:[160,340,580,920,1400],perLevel:"+40% DAILY + STREAK",info:"Boosts Daily Rewards by +40% per level plus +15% per consecutive day streak (up to 7d)."},
  {id:"savings",name:"Club Savings",color:"#72efdd",costs:[250,500,850,1300,1950],perLevel:"+2% INTEREST / SET",info:"Earn interest on your banked credits after every set (up to 10%, capped per set)."},
  {id:"combo_mult",name:"Combo Cash Flow",color:"#b369ff",costs:[220,440,740,1150,1700],perLevel:"+4/+8/+12% COMBO",info:"Combo tiers (25×, 60×, 110×) multiply your set credits — up to +60% at Max Level."},
  {id:"first_clear_up",name:"First-Clear Jackpot",color:"#ff595e",costs:[150,320,560,880,1320],perLevel:"+35 BASE FIRST CLEAR",info:"Raises the First Clear credit bonus on every new track (+35 base CR per level)."}
];
var savingsCaps=[0,120,240,380,550,750];
function boosterCount(map,id){
  let item=consumableBoosters.find(x=>x.id===id);
  let v=Number(map?.[id]);
  return item&&Number.isFinite(v)?Math.max(0,Math.min(item.max,Math.floor(v))):0;
}
function permLevel(map,id){
  let v=Number(map?.[id]);
  return Number.isFinite(v)?Math.max(0,Math.min(permMaxLevel,Math.floor(v))):0;
}
function permUpgradeCost(id,lvl){
  let item=permBoosters.find(x=>x.id===id);
  if(!item||lvl>=permMaxLevel)return null;
  return item.costs[lvl]??null;
}
function prevDayStr(){
  let d=new Date();d.setDate(d.getDate()-1);
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}
function dailyBonusFor(profile){
  let lvl=permLevel(profile?.permUpgrades,"daily_streak");
  let nextStreak=profile?.claimed===prevDayStr()?Math.min(7,(profile?.dailyStreak||0)+1):profile?.claimed===$s()?Math.max(1,profile?.dailyStreak||1):1;
  let streakMult=lvl>0?1+Math.min(7,nextStreak)*.15:1;
  let lvlMult=1+lvl*.40;
  let credits=Math.round(Ae.credits*lvlMult*streakMult);
  let gems=Ae.gems+(lvl>=4?1:0);
  return{credits,gems,streak:nextStreak,lvl};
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
    this.name=An(n.name)||"PLAYER",this.credits=ue(n.credits),this.gems=ue(n.gems),this.fame=ue(n.fame??n.totalXP),this.xp=Number.isSafeInteger(n.xp)&&n.xp>=0?n.xp:this.fame*3,this.claimed=typeof n.claimed=="string"?n.claimed:"";
    let s=Array.isArray(n.owned)?n.owned:[];
    this.owned=Rn.filter(o=>!o.credits||s.includes(o.id)).map(o=>o.id);
    for(let[o,i]of Object.entries(wn)){
      let r=Ut[o].find(l=>l.id===n[i]&&this.owns(l.id));
      this[i]=(r??Ut[o][0]).id
    }
    let trophies=n.trophies&&typeof n.trophies=="object"&&!Array.isArray(n.trophies)?n.trophies:{};
    this.trophies={};
    for(let mode of Mt.map(l=>l.id))if(trophies[mode]&&typeof trophies[mode]=="object"){
      this.trophies[mode]={};
      for(let difficulty of["Easy","Normal","Hard"])if(trophies[mode][difficulty]===true)this.trophies[mode][difficulty]=true
    }
    let challenges=n.challenges&&typeof n.challenges=="object"&&!Array.isArray(n.challenges)?n.challenges:{};
    this.challenges={
      perfectHits:ue(challenges.perfectHits),
      fullCombos:ue(challenges.fullCombos),
      trackTrophies:ue(challenges.trackTrophies)
    };
    // Old saves have no booth field: every part starts at level 0.
    let booth=n.booth&&typeof n.booth=="object"&&!Array.isArray(n.booth)?n.booth:{};
    this.booth={};
    for(let part of boothParts)this.booth[part.id]=boothLevel(booth,part.id);
    // Safe migration for cosmetics (old saves default to default/none)
    let otf=Array.isArray(n.ownedTapFx)?n.ownedTapFx:[];
    this.ownedTapFx=tapFxList.filter(o=>(!o.credits&&!o.gems)||otf.includes(o.id)).map(o=>o.id);
    this.tapFx=this.ownedTapFx.includes(n.tapFx)?n.tapFx:"default";
    let ohf=Array.isArray(n.ownedHandFx)?n.ownedHandFx:[];
    this.ownedHandFx=handFxList.filter(o=>(!o.credits&&!o.gems)||ohf.includes(o.id)).map(o=>o.id);
    this.handFx=this.ownedHandFx.includes(n.handFx)?n.handFx:"none";
    // Safe migration for boosters & permanent upgrades (old saves start at 0)
    let bRaw=n.boosters&&typeof n.boosters=="object"&&!Array.isArray(n.boosters)?n.boosters:{};
    this.boosters={};
    for(let b0 of consumableBoosters)this.boosters[b0.id]=boosterCount(bRaw,b0.id);
    let pRaw=n.permUpgrades&&typeof n.permUpgrades=="object"&&!Array.isArray(n.permUpgrades)?n.permUpgrades:{};
    this.permUpgrades={};
    for(let p0 of permBoosters)this.permUpgrades[p0.id]=permLevel(pRaw,p0.id);
    this.dailyStreak=Math.max(0,Math.min(7,ue(n.dailyStreak)));
    let a=Array.isArray(n.runs)?n.runs:[];
    this.runs=Is(a.filter(o=>Ss.has(o?.mode)&&ue(o.score)&&An(o.name)).map(({mode:o,name:i,score:r,precision:l,best:c,date:f})=>({mode:o,name:An(i),score:r,precision:Pn(l),best:ue(c),date:ue(f)})));
    this.career=careerMigrate(this,n.career);
    let rawLd=Array.isArray(n.loadouts)?n.loadouts:[];
    this.loadouts=rawLd.filter(x=>x&&typeof x==="object"&&typeof x.id==="string"&&typeof x.name==="string").slice(0,6).map(x=>({
      id:x.id,name:x.name.slice(0,18),
      deck:this.owns(x.deck)?x.deck:this.deck,
      hand:this.owns(x.hand)?x.hand:this.hand,
      equipped:this.owns(x.equipped)?x.equipped:this.equipped,
      tapFx:this.ownedTapFx.includes(x.tapFx)?x.tapFx:this.tapFx,
      handFx:this.ownedHandFx.includes(x.handFx)?x.handFx:this.handFx
    }));
    this.seenUnlocked=Array.isArray(n.seenUnlocked)?n.seenUnlocked.filter(x=>typeof x==="string"):Rn.filter(o=>Zt(this,o)!=="locked").map(o=>o.id);
  }
  #e(){
    try{
      this.#n=JSON.stringify(this),this.#t?.setItem(bs,this.#n)
    }catch{
      this.#t=null
    }
  }
  get levelSize(){
    return xpState(this.xp).xpForNext
  }
  get level(){
    return xpState(this.xp).level
  }
  get levelProgress(){
    return xpState(this.xp).xpInLevel
  }
  get canClaim(){
    return this.claimed!==$s()
  }
  get careerRank(){
    return Math.max(1,Math.min(CAREER_RANKS.length,ue(this.career?.rank)||1))
  }
  get careerInfo(){
    return CAREER_RANKS[this.careerRank-1]
  }
  get careerPerk(){
    return careerPerk(this.careerRank)
  }
  rename(e){
    let n=An(e);
    return n?(this.refresh(),this.name=n,this.#e(),!0):!1
  }
  finish({mode:e,score:n,precision:s,best:a,difficulty:d="Normal",perfectHits:ph=0,fullCombo:fc=!1,shieldsUsed:su=0}){
    if(this.refresh(),!Ss.has(e)||!this.owns(e)||!ue(n)||Pn(s)<wt/100)return{credits:0,baseCredits:0,rawBase:0,trackMult:1,diffMult:1,boothBonus:0,boothCredits:0,styleBonus:0,styleCredits:0,careerBonus:0,careerCredits:0,boosterCredits:0,boosterLines:[],xpBoosted:false,luckyHit:false,shieldUsed:false,gems:0,fame:0,xp:0,xpBefore:this.xp,xpAfter:this.xp,levelBefore:this.level,levelAfter:this.level,levelProgressBefore:this.levelProgress,levelSizeBefore:this.levelSize,levelProgressAfter:this.levelProgress,levelSizeAfter:this.levelSize,leveledUp:false,levelsGained:0,newItems:[],newTrophy:false,trophies:{},careerRankBefore:this.careerRank,careerRankAfter:this.careerRank,careerRankUps:[],careerDelta:"",careerProgress:null};
    let newTrophy=!1;
    if(d==="Easy"||d==="Normal"||d==="Hard"){
      this.trophies[e]??={};
      if(!this.trophies[e][d]){this.trophies[e][d]=!0,newTrophy=!0}
    }
    this.challenges??={perfectHits:0,fullCombos:0,trackTrophies:0};
    this.challenges.perfectHits=ue(this.challenges.perfectHits)+ue(ph);
    if(fc)this.challenges.fullCombos=ue(this.challenges.fullCombos)+1;
    this.challenges.trackTrophies=Object.values(this.trophies).reduce((count,mode)=>{
      return count+["Easy","Normal","Hard"].filter(difficulty=>mode?.[difficulty]).length
    },0);
    let firstClear=!this.runs.some(c=>c.mode===e);
    let trackRec=Mt.find(m=>m.id===e),trackMult=trackRec?.creditMult||1,diffMult=DIFF_CREDIT_MULT[d]||1;
    let o=Math.ceil(n/1e3),i=Pn(s)>=.9?1:0;
    let fcLvl=permLevel(this.permUpgrades,"first_clear_up");
    let firstClearBase=35+fcLvl*35;
    let rawBase=Math.round((o+(firstClear?firstClearBase:0))*1.25);
    let baseCredits=Math.round(rawBase*trackMult*diffMult);
    let beforeCareerStats=careerStats(this),rankBefore=this.careerRank,cPerk=this.careerPerk;
    let boothBonus=boothBonusPct(this.booth),boothCredits=Math.round(baseCredits*boothBonus/100);
    let styleBonus=styleBonusPct(this.owned),styleCredits=Math.round(baseCredits*styleBonus/100);
    let careerBonus=cPerk.creditPct||0,careerCredits=Math.round(baseCredits*careerBonus/100);
    let subtotal=baseCredits+boothCredits+styleCredits+careerCredits;

    // Permanent & consumable money boosters
    let boosterCredits=0,boosterLines=[],xpBoosted=!1,luckyHit=!1,shieldUsed=!1;
    let tipsLvl=permLevel(this.permUpgrades,"crowd_tips");
    if(tipsLvl>0&&ph>0){
      let tc=ue(ph)*tipsLvl;
      boosterCredits+=tc;boosterLines.push("TIPS +"+tc+" CR");
    }
    let comboLvl=permLevel(this.permUpgrades,"combo_mult");
    if(comboLvl>0&&a>=25){
      let pct=(a>=110?12:a>=60?8:4)*comboLvl;
      let cc=Math.round(baseCredits*pct/100);
      if(cc>0){boosterCredits+=cc;boosterLines.push("COMBO +"+pct+"% (+"+cc+")");}
    }
    let savLvl=permLevel(this.permUpgrades,"savings");
    if(savLvl>0&&this.credits>0){
      let ic=Math.min(savingsCaps[savLvl],Math.round(this.credits*(savLvl*2)/100));
      if(ic>0){boosterCredits+=ic;boosterLines.push("INTEREST +"+ic+" CR");}
    }
    if(firstClear&&fcLvl>0){
      boosterLines.push("1ST CLEAR LVL "+fcLvl);
    }
    if(boosterCount(this.boosters,"pack_50")>0){
      this.boosters.pack_50--;
      let pc=Math.round(baseCredits*.5);
      boosterCredits+=pc;boosterLines.push("+50% PACK (+"+pc+")");
    }
    if(boosterCount(this.boosters,"encore")>0){
      this.boosters.encore--;
      if(Pn(s)>=.85){
        let ec=160+Math.round(baseCredits*.35);
        boosterCredits+=ec;boosterLines.push("ENCORE +"+ec+" CR");
      }
    }
    if(boosterCount(this.boosters,"double_cr")>0){
      this.boosters.double_cr--;
      let dc=subtotal+boosterCredits;
      boosterCredits+=dc;boosterLines.push("2× PASS (+"+dc+")");
    }
    if(boosterCount(this.boosters,"lucky_tip")>0){
      this.boosters.lucky_tip--;
      luckyHit=Math.random()<.5;
      let lc=Math.round((subtotal+boosterCredits)*(luckyHit?1:.25));
      boosterCredits+=lc;boosterLines.push((luckyHit?"LUCKY 2×!":"LUCKY +25%")+" (+"+lc+")");
    }
    if(su>0&&boosterCount(this.boosters,"combo_shield")>0){
      this.boosters.combo_shield--;
      shieldUsed=!0;
      boosterLines.push("SHIELD SAVED");
    }

    let r=subtotal+boosterCredits;
    let fameGain=Math.round(o*(1+(cPerk.famePct||0)/100));
    let l=Rn.filter(c=>!this.owns(c.id)&&c.fame>this.fame&&c.fame<=this.fame+fameGain);
    let xpBefore=this.xp,beforeSt=xpState(xpBefore);
    let xpGain=Math.round(calcSetXp({score:n,precision:s,fullCombo:fc,firstClear,difficulty:d})*(trackRec?.tier>=4?1.65:trackRec?.tier>=3?1.45:trackRec?.tier>=2?1.25:trackRec?.creditMult>1?1.1:1)*(1+(cPerk.xpPct||0)/100));
    if(boosterCount(this.boosters,"xp_boost")>0){
      this.boosters.xp_boost--;
      xpGain*=2;
      xpBoosted=!0;
    }
    this.xp=xpBefore+xpGain;
    let afterSt=xpState(this.xp);
    this.fame+=fameGain,this.credits+=r,this.gems+=i,this.runs.push({mode:e,name:this.name,score:n,precision:Pn(s),best:ue(a),date:Date.now()}),this.runs=Is(this.runs);
    // Update DJ Career stats & check for rank-ups
    this.career=this.career||careerMigrate(this,null);
    this.career.setsCompleted=ue(this.career.setsCompleted)+1;
    if(d==="Normal"||d==="Hard")this.career.normalOrHardClears=ue(this.career.normalOrHardClears)+1;
    if(d==="Hard")this.career.hardClears=ue(this.career.hardClears)+1;
    if(Pn(s)>=.85)this.career.highAccSets=ue(this.career.highAccSets)+1;
    this.career.totalCreditsEarned=ue(this.career.totalCreditsEarned)+r;
    let newRank=careerComputeEarnedRank(this),careerRankUps=[];
    if(newRank>rankBefore){
      for(let rkId=rankBefore+1;rkId<=newRank;rkId++){
        let rk=CAREER_RANKS[rkId-1],rw=rk.rewards;
        if(rw.credits>0)this.credits+=rw.credits;
        if(rw.gems>0)this.gems+=rw.gems;
        if(rw.title){
          if(!this.career.unlockedTitles.includes(rw.title))this.career.unlockedTitles.push(rw.title);
          this.career.activeTitle=rw.title;
        }
        if(rw.booster){
          let bDef=consumableBoosters.find(x=>x.id===rw.booster.id);
          if(bDef)this.boosters[bDef.id]=Math.min(bDef.max,boosterCount(this.boosters,bDef.id)+rw.booster.count);
        }
        if(rw.cosmetic){
          if(rw.cosmetic.kind==="hand"){
            if(!this.ownedHandFx.includes(rw.cosmetic.id))this.ownedHandFx.push(rw.cosmetic.id);
          }else if(rw.cosmetic.kind==="tap"){
            if(!this.ownedTapFx.includes(rw.cosmetic.id))this.ownedTapFx.push(rw.cosmetic.id);
          }
        }
        careerRankUps.push({id:rk.id,name:rk.name,color:rk.color,glow:rk.glow,flavor:rk.flavor,rewards:rw,perk:rk.perk,emblemHtml:careerEmblemSvg(rk.id,"lg")});
      }
      this.career.rank=newRank;
    }
    let afterCareerStats=careerStats(this);
    let nextCareerRank=CAREER_RANKS[this.career.rank]||null;
    let careerProg=nextCareerRank?careerRankProgress(this,nextCareerRank.id):{rank:CAREER_RANKS[CAREER_RANKS.length-1],met:true,overallPct:100,items:[]};
    let careerDelta=careerDeltaSummary(beforeCareerStats,afterCareerStats,nextCareerRank);
    return this.#e(),{credits:r,baseCredits,rawBase,trackMult,diffMult,boothBonus,boothCredits,styleBonus,styleCredits,careerBonus,careerCredits,boosterCredits,boosterLines,xpBoosted,luckyHit,shieldUsed,gems:i,fame:fameGain,xp:xpGain,xpBefore,xpAfter:this.xp,levelBefore:beforeSt.level,levelAfter:afterSt.level,levelProgressBefore:beforeSt.xpInLevel,levelSizeBefore:beforeSt.xpForNext,levelProgressAfter:afterSt.xpInLevel,levelSizeAfter:afterSt.xpForNext,leveledUp:afterSt.level>beforeSt.level,levelsGained:afterSt.level-beforeSt.level,newItems:l,newTrophy,trophies:{...(this.trophies[e]??{})},careerRankBefore:rankBefore,careerRankAfter:this.career.rank,careerRankUps,careerDelta,careerProgress:{rankId:careerProg.rank.id,rankName:careerProg.rank.name,color:careerProg.rank.color,glow:careerProg.rank.glow,overallPct:careerProg.overallPct,isMax:!nextCareerRank}}
  }
  claim(){
    this.refresh();
    if(!this.canClaim)return null;
    let rew=dailyBonusFor(this);
    this.dailyStreak=rew.streak;
    this.claimed=$s();
    this.credits+=rew.credits;
    this.gems+=rew.gems;
    this.#e();
    return rew;
  }
  buyBooster(id){
    this.refresh();
    let item=consumableBoosters.find(x=>x.id===id);
    if(!item)return false;
    let cur=boosterCount(this.boosters,id);
    if(cur>=item.max||this.credits<item.credits)return false;
    this.credits-=item.credits;
    this.boosters[id]=Math.min(item.max,cur+item.charges);
    this.#e();
    return true;
  }
  upgradePermBooster(id){
    this.refresh();
    let lvl=permLevel(this.permUpgrades,id),cost=permUpgradeCost(id,lvl);
    if(cost==null||this.credits<cost)return false;
    this.credits-=cost;
    this.permUpgrades[id]=lvl+1;
    this.#e();
    return true;
  }
  activeHudBoosters(){
    let tags=[];
    for(let b0 of consumableBoosters){
      let c=boosterCount(this.boosters,b0.id);
      if(c>0)tags.push({id:b0.id,label:b0.short+(c>1?" ×"+c:""),color:b0.color});
    }
    let tl=permLevel(this.permUpgrades,"crowd_tips");
    if(tl>0)tags.push({id:"crowd_tips",label:"TIPS +"+tl,color:"#ffd25c"});
    let cl=permLevel(this.permUpgrades,"combo_mult");
    if(cl>0)tags.push({id:"combo_mult",label:"COMBO LVL "+cl,color:"#b369ff"});
    return tags;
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
  get boothBonus(){
    return boothBonusPct(this.booth)
  }
  upgradeBooth(e){
    this.refresh();
    if(!boothParts.some(n=>n.id===e))return!1;
    let n=boothLevel(this.booth,e),s=boothUpgradeCost(e,n);
    if(s==null||this.credits<s)return!1;
    this.credits-=s,this.booth[e]=n+1,this.#e();
    return!0
  }
  equip(e){
    this.refresh();
    let n=Rn.find(s=>s.id===e);
    return!n||!this.owns(e)||n.kind==="track"?!1:(this[wn[n.kind]]=e,this.#e(),!0)
  }
  ownsCosmetic(kind,id){
    return (kind==="hand"?this.ownedHandFx:this.ownedTapFx)?.includes(id)??false;
  }
  buyCosmetic(kind,id){
    this.refresh();
    let item=cosmeticCatalog(kind).find(x=>x.id===id);
    if(!item||this.ownsCosmetic(kind,id))return false;
    if(this.level<(item.level||1))return false;
    if(item.gems>0){
      if(this.gems<item.gems)return false;
      this.gems-=item.gems;
    }else if(item.credits>0){
      if(this.credits<item.credits)return false;
      this.credits-=item.credits;
    }
    if(kind==="hand"){this.ownedHandFx.push(id);this.handFx=id;}
    else{this.ownedTapFx.push(id);this.tapFx=id;}
    this.#e();
    return true;
  }
  equipCosmetic(kind,id){
    this.refresh();
    if(!this.ownsCosmetic(kind,id))return false;
    if(kind==="hand")this.handFx=id;
    else this.tapFx=id;
    this.#e();
    return true;
  }
  saveLoadout(name){
    this.refresh();
    let clean=String(name||"").trim().slice(0,18);
    if(!clean)clean="SETUP "+(this.loadouts.length+1);
    if(this.loadouts.length>=6)return null;
    let entry={
      id:"ld_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,5),
      name:clean,
      deck:this.deck,
      hand:this.hand,
      equipped:this.equipped,
      tapFx:this.tapFx,
      handFx:this.handFx
    };
    this.loadouts.push(entry);
    this.#e();
    return entry;
  }
  loadLoadout(id){
    this.refresh();
    let entry=this.loadouts.find(x=>x.id===id);
    if(!entry)return false;
    if(this.owns(entry.deck))this.deck=entry.deck;
    if(this.owns(entry.hand))this.hand=entry.hand;
    if(this.owns(entry.equipped))this.equipped=entry.equipped;
    if(this.ownedTapFx.includes(entry.tapFx))this.tapFx=entry.tapFx;
    if(this.ownedHandFx.includes(entry.handFx))this.handFx=entry.handFx;
    this.#e();
    return true;
  }
  deleteLoadout(id){
    this.refresh();
    let before=this.loadouts.length;
    this.loadouts=this.loadouts.filter(x=>x.id!==id);
    if(this.loadouts.length===before)return false;
    this.#e();
    return true;
  }
  markUnlockedSeen(id){
    this.refresh();
    if(!this.seenUnlocked.includes(id)){
      this.seenUnlocked.push(id);
      this.#e();
    }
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
    let rack=o.querySelector(".trackTrophies");
    if(rack){
      rack.hidden=!r;
      rack.setAttribute("aria-label",`${a.title} trophies`);
      for(let difficulty of["Easy","Normal","Hard"]){
        let trophy=rack.querySelector(`[data-difficulty="${difficulty}"]`);
        if(trophy)trophy.classList.toggle("earned",!!t.trophies?.[a.id]?.[difficulty])
      }
    }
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

// ============================================================================
// DJ CAREER SYSTEM — 10 Ranks from Bedroom DJ to VOLTAGE Legend
// ============================================================================
var CAREER_RANKS=[
  {
    id:1,key:"bedroom",name:"Bedroom DJ",short:"BEDROOM",
    color:"#9aa7b8",glow:"rgba(154,167,184,0.45)",
    title:"Bedroom Producer",
    flavor:"Two decks, cheap headphones, and a dream.",
    reqs:[],
    rewards:{credits:0,gems:0,title:"Bedroom Producer"},
    perk:{creditPct:0,famePct:0,xpPct:0,label:"Starter Rank"}
  },
  {
    id:2,key:"rookie",name:"Underground Rookie",short:"ROOKIE",
    color:"#4cc9f0",glow:"rgba(76,201,240,0.48)",
    title:"Basement Selector",
    flavor:"Your first late-night sets are making noise.",
    reqs:[
      {stat:"setsCompleted",target:2,label:"Sets Completed"},
      {stat:"fame",target:60,label:"Fame"},
      {stat:"level",target:2,label:"Player Level"}
    ],
    rewards:{credits:150,gems:2,title:"Basement Selector"},
    perk:{creditPct:4,famePct:0,xpPct:5,label:"+4% Credits · +5% XP"}
  },
  {
    id:3,key:"local",name:"Local DJ",short:"LOCAL DJ",
    color:"#00f5a0",glow:"rgba(0,245,160,0.48)",
    title:"Warm-Up Specialist",
    flavor:"Promoters around town have your number on speed dial.",
    reqs:[
      {stat:"tracksCleared",target:4,label:"Tracks Cleared"},
      {stat:"fame",target:250,label:"Fame"},
      {stat:"level",target:3,label:"Player Level"},
      {stat:"normalOrHardClears",target:2,label:"Normal/Hard Sets"}
    ],
    rewards:{credits:300,gems:3,title:"Warm-Up Specialist"},
    perk:{creditPct:8,famePct:5,xpPct:8,label:"+8% Credits · +5% Fame · +8% XP"}
  },
  {
    id:4,key:"resident",name:"Club Resident",short:"RESIDENT",
    color:"#ff595e",glow:"rgba(255,89,94,0.52)",
    title:"Afterhours Resident",
    flavor:"Every Friday night, the booth belongs to you.",
    reqs:[
      {stat:"tracksCleared",target:8,label:"Tracks Cleared"},
      {stat:"fame",target:700,label:"Fame"},
      {stat:"fullCombos",target:1,label:"Full Combos"},
      {stat:"highAccSets",target:4,label:"85%+ Acc Sets"},
      {stat:"totalCreditsEarned",target:1500,label:"Total CR Earned"}
    ],
    rewards:{credits:550,gems:5,title:"Afterhours Resident",cosmetic:{kind:"tap",id:"fire",label:"Fire Burst Tap FX"}},
    perk:{creditPct:12,famePct:10,xpPct:10,label:"+12% Credits · +10% Fame · +10% XP"}
  },
  {
    id:5,key:"rising",name:"Rising Star",short:"RISING STAR",
    color:"#ff9f1c",glow:"rgba(255,159,28,0.54)",
    title:"Peak-Time Breaker",
    flavor:"Your mixes are blowing up across the underground scene.",
    reqs:[
      {stat:"tracksCleared",target:14,label:"Tracks Cleared"},
      {stat:"tier2PlusClears",target:3,label:"Tier 2+ Tracks"},
      {stat:"fame",target:1600,label:"Fame"},
      {stat:"level",target:6,label:"Player Level"},
      {stat:"fullCombos",target:3,label:"Full Combos"}
    ],
    rewards:{credits:900,gems:7,title:"Peak-Time Breaker",cosmetic:{kind:"hand",id:"purple",label:"Purple Glow Hands"}},
    perk:{creditPct:16,famePct:15,xpPct:14,label:"+16% Credits · +15% Fame · +14% XP"}
  },
  {
    id:6,key:"pro",name:"Professional DJ",short:"PRO DJ",
    color:"#c77dff",glow:"rgba(199,125,255,0.54)",
    title:"Touring Pro",
    flavor:"Packed clubs, rider lists, and zero missed transitions.",
    reqs:[
      {stat:"tracksCleared",target:20,label:"Tracks Cleared"},
      {stat:"hardClears",target:4,label:"Hard Sets"},
      {stat:"fame",target:3200,label:"Fame"},
      {stat:"level",target:8,label:"Player Level"},
      {stat:"totalCreditsEarned",target:8000,label:"Total CR Earned"}
    ],
    rewards:{credits:1400,gems:10,title:"Touring Pro",booster:{id:"double_cr",count:1,label:"1× 2× Credits Pass"}},
    perk:{creditPct:20,famePct:20,xpPct:18,label:"+20% Credits · +20% Fame · +18% XP"}
  },
  {
    id:7,key:"headliner",name:"Festival Headliner",short:"HEADLINER",
    color:"#ff4dc4",glow:"rgba(255,77,196,0.56)",
    title:"Mainstage Commander",
    flavor:"Fifty thousand hands in the air on your drop.",
    reqs:[
      {stat:"tracksCleared",target:28,label:"Tracks Cleared"},
      {stat:"tier3PlusClears",target:5,label:"Tier 3+ Tracks"},
      {stat:"fullCombos",target:6,label:"Full Combos"},
      {stat:"fame",target:5800,label:"Fame"},
      {stat:"level",target:11,label:"Player Level"}
    ],
    rewards:{credits:2200,gems:14,title:"Mainstage Commander",booster:{id:"double_cr",count:2,label:"2× 2× Credits Pass"}},
    perk:{creditPct:25,famePct:25,xpPct:22,label:"+25% Credits · +25% Fame · +22% XP"}
  },
  {
    id:8,key:"superstar",name:"International Superstar",short:"SUPERSTAR",
    color:"#00e5ff",glow:"rgba(0,229,255,0.58)",
    title:"World Tour Icon",
    flavor:"Private jets between Berlin, Tokyo, and Ibiza.",
    reqs:[
      {stat:"tracksCleared",target:35,label:"Tracks Cleared"},
      {stat:"hardClears",target:12,label:"Hard Sets"},
      {stat:"highAccSets",target:25,label:"85%+ Acc Sets"},
      {stat:"fame",target:9500,label:"Fame"},
      {stat:"totalCreditsEarned",target:25000,label:"Total CR Earned"}
    ],
    rewards:{credits:3500,gems:20,title:"World Tour Icon",booster:{id:"lucky_tip",count:2,label:"2× Lucky Tip Jar"}},
    perk:{creditPct:30,famePct:30,xpPct:25,label:"+30% Credits · +30% Fame · +25% XP"}
  },
  {
    id:9,key:"icon",name:"Global Icon",short:"GLOBAL ICON",
    color:"#ffd166",glow:"rgba(255,209,102,0.62)",
    title:"Hall of Fame DJ",
    flavor:"A generation of DJs learned the craft watching your sets.",
    reqs:[
      {stat:"tracksCleared",target:42,label:"Tracks Cleared"},
      {stat:"tier4Clears",target:3,label:"Tier 4 Tracks"},
      {stat:"fullCombos",target:12,label:"Full Combos"},
      {stat:"fame",target:14500,label:"Fame"},
      {stat:"level",target:15,label:"Player Level"}
    ],
    rewards:{credits:5500,gems:30,title:"Hall of Fame DJ",cosmetic:{kind:"hand",id:"gold",label:"Gold Chrome Hands"}},
    perk:{creditPct:36,famePct:35,xpPct:30,label:"+36% Credits · +35% Fame · +30% XP"}
  },
  {
    id:10,key:"legend",name:"VOLTAGE Legend",short:"LEGEND",
    color:"#ffe66d",glow:"rgba(255,230,109,0.75)",
    title:"VOLTAGE LEGEND",
    flavor:"Immortalized in neon, bass, and underground history.",
    reqs:[
      {stat:"tracksCleared",target:48,label:"Tracks Cleared"},
      {stat:"tier4Clears",target:6,label:"All 6 Tier 4 Tracks"},
      {stat:"hardClears",target:25,label:"Hard Sets"},
      {stat:"fullCombos",target:20,label:"Full Combos"},
      {stat:"fame",target:22000,label:"Fame"},
      {stat:"totalCreditsEarned",target:65000,label:"Total CR Earned"}
    ],
    rewards:{credits:10000,gems:50,title:"VOLTAGE LEGEND",cosmetic:{kind:"tap",id:"rainbow",label:"Rainbow Neon Tap FX"}},
    perk:{creditPct:45,famePct:45,xpPct:35,label:"+45% Credits · +45% Fame · +35% XP"}
  }
];

function careerTrackTier(trackId){
  let tr=Mt.find(m=>m.id===trackId);
  return tr?.tier||1;
}

function careerClearedTrackIds(profile){
  let ids=new Set();
  if(profile?.trophies&&typeof profile.trophies==="object"){
    for(let[id,tr]of Object.entries(profile.trophies)){
      if(tr&&(tr.Easy||tr.Normal||tr.Hard))ids.add(id);
    }
  }
  if(Array.isArray(profile?.runs)){
    for(let r of profile.runs)if(r?.mode)ids.add(r.mode);
  }
  return ids;
}

function careerStats(profile){
  let c=profile?.career||{};
  let clearedIds=careerClearedTrackIds(profile);
  let tier2Plus=0,tier3Plus=0,tier4=0;
  for(let id of clearedIds){
    let t=careerTrackTier(id);
    if(t>=2)tier2Plus++;
    if(t>=3)tier3Plus++;
    if(t>=4)tier4++;
  }
  return{
    setsCompleted:ue(c.setsCompleted),
    normalOrHardClears:ue(c.normalOrHardClears),
    hardClears:ue(c.hardClears),
    highAccSets:ue(c.highAccSets),
    totalCreditsEarned:ue(c.totalCreditsEarned),
    fullCombos:ue(profile?.challenges?.fullCombos),
    perfectHits:ue(profile?.challenges?.perfectHits),
    fame:ue(profile?.fame),
    level:profile?.level??xpState(ue(profile?.xp)).level,
    tracksCleared:clearedIds.size,
    tier2PlusClears:tier2Plus,
    tier3PlusClears:tier3Plus,
    tier4Clears:tier4
  };
}

function careerRankProgress(profile,rankId){
  let rk=CAREER_RANKS[Math.max(0,Math.min(CAREER_RANKS.length-1,(rankId||1)-1))];
  let st=careerStats(profile);
  if(!rk.reqs.length)return{rank:rk,met:true,overallPct:100,items:[]};
  let items=rk.reqs.map(r=>{
    let cur=st[r.stat]||0;
    let met=cur>=r.target;
    let pct=Math.min(100,Math.round((cur/Math.max(1,r.target))*100));
    return{stat:r.stat,label:r.label,cur,target:r.target,pct,met};
  });
  let overallPct=Math.round(items.reduce((acc,it)=>acc+it.pct,0)/items.length);
  let met=items.every(it=>it.met);
  return{rank:rk,met,overallPct,items};
}

function careerComputeEarnedRank(profile){
  let earned=1;
  for(let i=2;i<=CAREER_RANKS.length;i++){
    if(careerRankProgress(profile,i).met)earned=i;
    else break;
  }
  return earned;
}

function careerPerk(rankId){
  let rk=CAREER_RANKS[Math.max(0,Math.min(CAREER_RANKS.length-1,(rankId||1)-1))];
  return rk.perk;
}

function careerMigrate(profile,raw){
  let hasSaved=raw&&typeof raw==="object"&&!Array.isArray(raw)&&Number.isFinite(Number(raw.rank));
  let trophyTotal=0,nhCount=0,hardCount=0;
  if(profile?.trophies){
    for(let tr of Object.values(profile.trophies)){
      if(!tr)continue;
      if(tr.Easy)trophyTotal++;
      if(tr.Normal){trophyTotal++;nhCount++;}
      if(tr.Hard){trophyTotal++;nhCount++;hardCount++;}
    }
  }
  let runs=Array.isArray(profile?.runs)?profile.runs:[];
  let highAccFromRuns=runs.filter(r=>Number(r.precision)>=0.85).length;
  // Estimate historical credits spent for old saves
  let spentEst=0;
  if(Array.isArray(profile?.owned)){
    for(let id of profile.owned){
      let item=Rn.find(x=>x.id===id);
      if(item?.credits)spentEst+=item.credits;
    }
  }
  if(profile?.booth){
    for(let part of boothParts){
      let lv=boothLevel(profile.booth,part.id);
      for(let i=0;i<lv;i++)spentEst+=(part.costs[i]||0);
    }
  }
  let estCreditsEarned=Math.max(ue(profile?.credits)+spentEst,ue(profile?.fame)*2);
  let state={
    rank:hasSaved?Math.max(1,Math.min(CAREER_RANKS.length,Math.floor(Number(raw.rank)))):1,
    setsCompleted:hasSaved?ue(raw.setsCompleted):Math.max(runs.length,trophyTotal),
    normalOrHardClears:hasSaved?ue(raw.normalOrHardClears):nhCount,
    hardClears:hasSaved?ue(raw.hardClears):hardCount,
    highAccSets:hasSaved?ue(raw.highAccSets):highAccFromRuns,
    totalCreditsEarned:hasSaved?Math.max(ue(raw.totalCreditsEarned),ue(profile?.credits)):estCreditsEarned,
    unlockedTitles:Array.isArray(raw?.unlockedTitles)?raw.unlockedTitles.filter(x=>typeof x==="string"):["Bedroom Producer"],
    activeTitle:typeof raw?.activeTitle==="string"&&raw.activeTitle?raw.activeTitle:"Bedroom Producer"
  };
  // Retroactively grant earned ranks on migration or if stats already qualify
  let tmp={...profile,level:profile?.level??xpState(ue(profile?.xp)).level,career:state};
  let earned=careerComputeEarnedRank(tmp);
  if(earned>state.rank){
    state.rank=earned;
    for(let i=1;i<=earned;i++){
      let title=CAREER_RANKS[i-1].rewards.title;
      if(title&&!state.unlockedTitles.includes(title))state.unlockedTitles.push(title);
    }
    state.activeTitle=CAREER_RANKS[earned-1].rewards.title||state.activeTitle;
  }
  if(!state.unlockedTitles.includes("Bedroom Producer"))state.unlockedTitles.unshift("Bedroom Producer");
  return state;
}

function careerDeltaSummary(beforeSt,afterSt,nextRank){
  if(!nextRank)return"MAX RANK ACHIEVED · VOLTAGE LEGEND";
  let parts=[];
  const shortLabels={
    setsCompleted:"SET",
    normalOrHardClears:"NORM/HARD",
    hardClears:"HARD SET",
    highAccSets:"85%+ ACC",
    totalCreditsEarned:"CR",
    fullCombos:"FC",
    fame:"FAME",
    level:"LVL",
    tracksCleared:"TRACK",
    tier2PlusClears:"T2+ TRACK",
    tier3PlusClears:"T3+ TRACK",
    tier4Clears:"T4 TRACK"
  };
  for(let req of nextRank.reqs){
    let diff=(afterSt[req.stat]||0)-(beforeSt[req.stat]||0);
    if(diff>0){
      parts.push("+"+se(diff)+" "+(shortLabels[req.stat]||req.label.toUpperCase()));
    }
  }
  if(!parts.length)return"PROGRESS TOWARD "+nextRank.name.toUpperCase();
  return parts.slice(0,3).join(" · ")+" TOWARD "+nextRank.name.toUpperCase();
}

function careerEmblemSvg(rankId,extraClass=""){
  let rk=CAREER_RANKS[Math.max(0,Math.min(CAREER_RANKS.length-1,(rankId||1)-1))];
  let c=rk.color;
  let glyph="";
  switch(rk.id){
    case 1:glyph='<circle cx="24" cy="24" r="10" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="24" cy="24" r="3" fill="currentColor"/>';break;
    case 2:glyph='<path d="M13 28v-4a11 11 0 0 1 22 0v4" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="11" y="25" width="5" height="9" rx="2" fill="currentColor"/><rect x="32" y="25" width="5" height="9" rx="2" fill="currentColor"/>';break;
    case 3:glyph='<path d="M14 31l5-14 5 9 5-12 5 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';break;
    case 4:glyph='<polygon points="24,11 28,19 37,20 30,26 32,35 24,30 16,35 18,26 11,20 20,19" fill="none" stroke="currentColor" stroke-width="2.3"/>';break;
    case 5:glyph='<polygon points="24,9 28.5,18.5 39,20 31.2,27.2 33.2,37.5 24,32.4 14.8,37.5 16.8,27.2 9,20 19.5,18.5" fill="currentColor" opacity=".9"/>';break;
    case 6:glyph='<path d="M13 33l3-17 8 7 8-7 3 17z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><line x1="13" y1="36" x2="35" y2="36" stroke="currentColor" stroke-width="2.5"/>';break;
    case 7:glyph='<path d="M26 9L14 26h9l-2 13 13-18h-9z" fill="currentColor"/>';break;
    case 8:glyph='<circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" stroke-width="2.2"/><ellipse cx="24" cy="24" rx="5.5" ry="12" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="12" y1="24" x2="36" y2="24" stroke="currentColor" stroke-width="1.8"/>';break;
    case 9:glyph='<path d="M11 31l4-16 9 8 9-8 4 16z" fill="currentColor"/><circle cx="24" cy="11" r="2.6" fill="currentColor"/><circle cx="13" cy="13" r="2" fill="currentColor"/><circle cx="35" cy="13" r="2" fill="currentColor"/>';break;
    default:glyph='<path d="M10 31l4-16 10 8 10-8 4 16z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M25.5 12L18 25h6l-1.5 10L30 22h-6z" fill="currentColor"/>';break;
  }
  return `<svg class="careerEmblem ${extraClass}" viewBox="0 0 48 48" style="--rk-col:${c};--rk-glow:${rk.glow}" aria-hidden="true">
    <polygon points="24,2 43,13 43,35 24,46 5,35 5,13" fill="rgba(12,8,16,0.88)" stroke="currentColor" stroke-width="2.2"/>
    <polygon points="24,6 39,15 39,33 24,42 9,33 9,15" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35"/>
    ${glyph}
  </svg>`;
}

function renderCareerPanel(profile){
  let root=ne("careerPanel");
  if(!root)return;
  let curId=profile.careerRank;
  let cur=CAREER_RANKS[curId-1];
  let next=CAREER_RANKS[curId]||null;
  let nextProg=next?careerRankProgress(profile,next.id):null;
  let stats=careerStats(profile);
  let overallCareerPct=Math.round(((curId-1)+(nextProg?nextProg.overallPct/100:1))/CAREER_RANKS.length*100);

  const rewardChipsHtml=(rk)=>{
    let chips=[];
    if(rk.rewards.credits>0)chips.push(`<span class="crChip crCredits">+${se(rk.rewards.credits)} CR</span>`);
    if(rk.rewards.gems>0)chips.push(`<span class="crChip crGems">+${se(rk.rewards.gems)} GEMS</span>`);
    if(rk.rewards.title)chips.push(`<span class="crChip crTitle">TITLE: ${rk.rewards.title}</span>`);
    if(rk.rewards.cosmetic)chips.push(`<span class="crChip crCosm">★ ${rk.rewards.cosmetic.label}</span>`);
    if(rk.rewards.booster)chips.push(`<span class="crChip crBoost">⚡ ${rk.rewards.booster.label}</span>`);
    return chips.join("");
  };

  let nextHtml="";
  if(next&&nextProg){
    let reqRows=nextProg.items.map(it=>`
      <div class="crReqRow ${it.met?"met":""}">
        <div class="crReqTop">
          <span class="crReqLabel">${it.met?"✓ ":""}${it.label}</span>
          <strong class="crReqVal">${se(Math.min(it.cur,it.target))} / ${se(it.target)}</strong>
        </div>
        <div class="crReqBar"><i style="width:${it.pct}%"></i></div>
      </div>`).join("");
    nextHtml=`
      <div class="careerNext" style="--rk-col:${next.color};--rk-glow:${next.glow}">
        <div class="crNextHead">
          <div class="crNextTitle">
            <span class="crTag">NEXT RANK · ${next.id} / 10</span>
            <h3>${next.name}</h3>
            <p class="crFlavor">${next.flavor}</p>
          </div>
          <div class="crNextPct"><strong>${nextProg.overallPct}%</strong><small>COMPLETE</small></div>
        </div>
        <div class="crReqList">${reqRows}</div>
        <div class="crNextRewards">
          <span class="crSubLabel">RANK-UP REWARDS</span>
          <div class="crChips">${rewardChipsHtml(next)}<span class="crChip crPerk">PERK: ${next.perk.label}</span></div>
        </div>
      </div>`;
  }else{
    nextHtml=`
      <div class="careerNext maxRank" style="--rk-col:${cur.color};--rk-glow:${cur.glow}">
        <div class="crNextHead">
          <div class="crNextTitle">
            <span class="crTag">MAX RANK ACHIEVED · 10 / 10</span>
            <h3>VOLTAGE LEGEND</h3>
            <p class="crFlavor">You conquered the underground and reached the pinnacle of DJ history.</p>
          </div>
          <div class="crNextPct"><strong>100%</strong><small>LEGEND</small></div>
        </div>
      </div>`;
  }

  let ladderHtml=CAREER_RANKS.map(rk=>{
    let state=rk.id<curId?"unlocked":rk.id===curId?"current":"locked";
    let prog=careerRankProgress(profile,rk.id);
    let badgeText=state==="current"?"CURRENT RANK":state==="unlocked"?"UNLOCKED":"LOCKED · "+prog.overallPct+"%";
    let reqSummary=rk.reqs.length
      ?rk.reqs.map(r=>{
        let curV=stats[r.stat]||0;
        let met=rk.id<=curId||curV>=r.target;
        return `<span class="crMiniReq ${met?"met":""}">${met?"✓ ":""}${se(r.target)} ${r.label}</span>`;
      }).join("")
      :'<span class="crMiniReq met">✓ Starting Rank</span>';
    return `
      <div class="crCard ${state}" style="--rk-col:${rk.color};--rk-glow:${rk.glow}">
        <div class="crCardLeft">
          ${careerEmblemSvg(rk.id,"sm")}
          <span class="crNum">#${rk.id}</span>
        </div>
        <div class="crCardBody">
          <div class="crCardTop">
            <h4>${rk.name}</h4>
            <span class="crStateBadge ${state}">${badgeText}</span>
          </div>
          <p class="crCardFlavor">${rk.flavor}</p>
          <div class="crMiniReqs">${reqSummary}</div>
          <div class="crChips">
            ${rewardChipsHtml(rk)}
            <span class="crChip crPerk">${rk.perk.label}</span>
          </div>
        </div>
      </div>`;
  }).join("");

  root.innerHTML=`
    <div class="careerHero" style="--rk-col:${cur.color};--rk-glow:${cur.glow}">
      <div class="crHeroEmblem">${careerEmblemSvg(cur.id,"lg")}</div>
      <div class="crHeroInfo">
        <span class="crTag">RANK ${cur.id} OF 10 · CAREER PROGRESS ${overallCareerPct}%</span>
        <h3 class="crHeroName">${cur.name}</h3>
        <div class="crHeroTitle">TITLE: <b>${profile.career.activeTitle||cur.title}</b></div>
        <div class="crHeroPerk">ACTIVE PERK: <strong>${cur.perk.label}</strong></div>
        <div class="crHeroStats">
          <span><b>${stats.tracksCleared}</b>/50 TRACKS</span>
          <span><b>${stats.setsCompleted}</b> SETS</span>
          <span><b>${stats.fullCombos}</b> FC</span>
          <span><b>${se(stats.fame)}</b> FAME</span>
        </div>
      </div>
    </div>
    ${nextHtml}
    <div class="careerLadderHead">
      <span>CAREER LADDER</span>
      <small>${curId} / 10 UNLOCKED</small>
    </div>
    <div class="careerLadder">${ladderHtml}</div>
  `;
}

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
  t.globalAlpha=.22+o*.44,ut(t,.984,1.38,1.35,.03,i?.light??"#ffdccf"),ut(t,.3,1.47,1.16,.015,"#fff3df");
  // Soft glowing vinyl rim & orbiting light streaks around spinning turntable records
  let red=!!H?.reduce,fl=H?H.flashes/100:1;
  let glowAlpha=(.26+.34*o)*(.45+.55*fl);
  t.globalCompositeOperation="lighter";
  t.globalAlpha=glowAlpha*.58;
  ut(t,1.03,0,Math.PI,.085,i?.led??"#ff3824");
  t.globalAlpha=glowAlpha*.42;
  ut(t,.96,0,Math.PI,.038,i?.light??"#ff9c78");
  let spin=red?a*.18:a*Math.PI*.55+(s?0:2.1);
  for(let k=0;k<3;k++){
    let ang=spin+k*2.094;
    let rad=k===0?1.015:k===1?.955:.82;
    let span=k===0?.46:k===1?.34:.28;
    t.globalAlpha=glowAlpha*(k===0?.92:k===1?.74:.52);
    ut(t,rad,ang,span,k===0?.042:.028,k===2?(i?.led??"#ff4a30"):"#ff8a5c");
    t.globalAlpha=glowAlpha*(k===0?.95:.75);
    ut(t,rad,ang+span*.72,span*.24,k===0?.02:.014,"#fff4e4");
  }
  t.restore()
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
function ia(t,e,n,s,a,o,i){
  let[r,l,c,f,d]=e;
  t.save(),t.translate(r,l),t.rotate(d),t.scale(c,f);
  let p=1.39+.45*((n?1:-1)*a.sway)+.18*Math.sin(1.47*s),S=.18+.22*a.heat+o*.6;
  i||(K0??=aa(),t.save(),t.rotate(p-Math.PI/2),t.globalAlpha=S,t.drawImage(K0,-.21,.43,.42,.56),t.rotate(Math.PI),t.drawImage(K0,-.18,.51,.36,.44),t.restore()),t.globalAlpha=.34+o*.66,ut(t,.993,p-.42,.65,.073,"#ff1308"),ut(t,.993,p-.42,.22+o*.16,.021,"#ffe3df"),t.restore()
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
function ha(t,e,n,s,a,show){
  let red=!!H?.reduce,fl=H?H.flashes/100:1;
  let au=show?.audio??{};
  let bass=Math.max(show?.kick||0,show?.bass||0,au.low||0,au.punch||0);
  let mid=au.mid||show?.clap||0,high=au.high||show?.keys||0,lvl=Math.max(au.level||0,s*.75);
  let bounce=red?0:-bass*(e?5.8:4.4);
  t.save();
  t.globalCompositeOperation="source-over";
  if(e)t.transform(84,-15,23,79*(1+(red?0:bass*.03)),91,757+bounce);
  else t.transform(90,-6,18,68*(1+(red?0:bass*.03)),122,417+bounce);
  // Subtle bouncing glowing rim around the laptop screen
  t.globalAlpha=.42+.38*bass*(.4+.6*fl);
  t.strokeStyle="#ff3e2c";
  t.lineWidth=.028;
  t.strokeRect(-.02,-.02,1.04,1.04);
  // Dark screen canvas with soft crimson backlight
  t.beginPath();t.rect(0,0,1,1);t.clip();
  t.globalAlpha=.88;
  t.fillStyle="#090204";
  t.fillRect(0,0,1,1);
  let bg=t.createRadialGradient(.5,.5,.05,.5,.5,.72);
  bg.addColorStop(0,"rgba(255,32,22,"+(.22+.26*bass)+")");
  bg.addColorStop(1,"rgba(10,2,4,0)");
  t.fillStyle=bg;
  t.fillRect(0,0,1,1);
  // Faint waveform center axis
  t.globalAlpha=.35;
  t.fillStyle="#ff4838";
  t.fillRect(0,.49,1,.02);
  // Live music-reactive symmetric red neon waveform bars
  let bars=24,phase=red?n*.4:n*5.2;
  t.globalCompositeOperation="lighter";
  for(let k=0;k<bars;k++){
    let u=k/(bars-1);
    let env=Math.sin(u*Math.PI);
    let w1=Math.abs(Math.sin(phase+u*9.5))*(.35+.65*bass);
    let w2=Math.abs(Math.cos(phase*1.35-u*15.2))*(.25+.75*mid);
    let w3=Math.abs(Math.sin(phase*2.1+u*23.4))*(.2+.8*high);
    let amp=R((.08+(.42*w1+.32*w2+.26*w3)*(.45+.75*lvl))*env,.04,.46);
    let bx=u*.94+.03,bw=.94/bars*.62;
    t.globalAlpha=.72+.28*amp;
    t.fillStyle="#ff2018";
    t.fillRect(bx-bw*.5,.5-amp,bw,amp*2);
    t.globalAlpha=.55+.4*bass;
    t.fillStyle="#ffd8cc";
    t.fillRect(bx-bw*.24,.5-amp*.56,bw*.48,amp*1.12);
  }
  // Scrolling playhead & glossy screen reflection
  let o=n/8%1;
  t.globalAlpha=.55+.4*s;
  t.fillStyle="#fff1db";
  t.fillRect(o,.03,.024,.94);
  t.fillStyle="#ff341d";
  t.globalAlpha=.18;
  t.fillRect(0,.03,o,.94);
  if(Vt?.white){
    t.translate(.5+a*.6,.5);t.rotate(.53);
    dt(t,Vt.white,0,0,.22,1.6,.12+.18*s);
  }
  t.restore()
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
      l&&L0(t,l,d,v,K,A,0,.24,a),o&&xs(t,o,d,v,0,0,l),t.restore();
      continue
    }
    let Z=v?Math.max(s.kick,s.bass):Math.max(s.clap,s.keys),M=R(Z*.81+h+.17*T)*L,V=R(.17+x*.46+s.clap*.37+s.impact+.35*M)*L,J=(v?1:-1)*(.59*P+.21*s.sway)+.2*nn(n*1.22+g*.68),N=R(m*.5+k*.68+s.kick*.5+s.impact)*L;
    l&&L0(t,l,d,v,K,A,J,M,a),o&&xs(t,o,d,v,n,M,l),t.globalCompositeOperation="screen",t.globalAlpha=.16+.52*M;
    let X=t.createRadialGradient(B,$,0,B,$,245);
    if(X.addColorStop(0,l?l.tint+"61":"#ff210361"),X.addColorStop(.66,l?l.led+"75":"#ff120575"),X.addColorStop(1,l?l.tint+"00":"#ec070000"),t.fillStyle=X,t.fillRect(B-245,$-245,490,490),l||ia(t,K,v,n,s,M,a),da(t,d,v,J,N,V,a),!a)ca(t,d,v,J,M,V),ua(t,d,v,J,M,V),v&&n>=0&&ha(t,d,n,M,J,s);else{
      let j=B+74*Jn(1.11+J),D=$+29*nn(1.11+J),st=t.createRadialGradient(j,D,0,j,D,49);
      st.addColorStop(0,"#fff6dc"),st.addColorStop(.33,l?l.light+"9e":"#ffb4a39e"),st.addColorStop(1,l?l.tint+"00":"#ff895800"),t.globalAlpha=.19+.42*V,t.fillStyle=st,t.fillRect(j-49,D-49,98,98)
    }
    if(!a&&V>.08){let sg=t.createLinearGradient(B-175,$-48,B+175,$+48);sg.addColorStop(0,"#fff2e200");sg.addColorStop(.42,"#ffc8b024");sg.addColorStop(.5,"#fff7eb98");sg.addColorStop(.58,"#ff9a7e24");sg.addColorStop(1,"#fff2e200");t.save();t.globalCompositeOperation="lighter";t.globalAlpha=R(.22+.48*V);t.translate(B+J*24,$);t.rotate(-.24+J*.18);t.fillStyle=sg;t.fillRect(-175,-22,350,44);t.restore()}
    t.translate(C,E),d?t.transform(1,-.228,-.341,1,0,0):t.transform(1,0,-.75,1,0,0),t.globalAlpha=.76,t.fillStyle=l?.led??"#ffccb4";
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
function va(t,e,n,s,a,o=.65,ant=null){
  let timeGap=s-t.time,{outer:i,inner:r,home:l}=t,c=Math.max(e[i],e[r],n[i]||n[r]?1:0);
  t.velocity??=0,t.time??=s,t.lastPressure??=.65,t.strikePos??=0,t.strikeVel??=0,t.lift??=0,t.wasDown??=false;
  let antO=ant?ant[i]||0:0,antI=ant?ant[r]||0:0,antMax=Math.max(antO,antI);
  if((a||timeGap<0||timeGap>450)&&(t.at=t.to=l,t.velocity=0,t.strikePos=0,t.strikeVel=0,t.lift=0,t.pressed=-1/0,t.wasDown=false),c>0&&!a){
    let d=n[r]===n[i]?e[r]>e[i]:n[r];
    t.to=d?1.47:.58,t.pressed=s,t.lastPressure=o;
    if(!t.wasDown){
      // Snappy strike impulse downward on fresh pad press
      t.strikeVel=Math.max(t.strikeVel,9.5+o*5.5);
      t.wasDown=true;
    }
  }else{
    t.wasDown=false;
    if(!a&&antMax>.08){
      // Anticipation: glide early toward the upcoming note's lane and lift slightly before striking
      t.to=antI>antO?1.44:.61;
    }else if(s-t.pressed>360){
      t.to=l;
    }
  }
  let dt=Math.min(.034,Math.max(.008,(s-t.time)/1000||.016));
  if(a){
    t.at=t.to=l,t.velocity=0,t.strikePos=c>0?1:0,t.strikeVel=0,t.lift=0;
  }else{
    let pressure=Math.min(1,Math.max(.25,o));
    let springTarget=t.to+(t.to>l?.09*(pressure-.65):0);
    let stiffness=c>0?120:antMax>.08?92:74;
    let damping=c>0?13.5:11.5;
    let force=(springTarget-t.at)*stiffness-t.velocity*damping;
    t.velocity+=force*dt;t.at+=t.velocity*dt;
    // Vertical strike + elastic follow-through spring
    let sTarget=c>0?Math.min(1.15,c*1.25+.15):0;
    let sForce=(sTarget-t.strikePos)*145-t.strikeVel*14;
    t.strikeVel+=sForce*dt;t.strikePos+=t.strikeVel*dt;
    if(t.strikePos<-.45){t.strikePos=-.45;t.strikeVel=0;}
    if(t.strikePos>1.35){t.strikePos=1.35;t.strikeVel=0;}
    let liftTarget=c>0?0:antMax*.85;
    t.lift+=(liftTarget-t.lift)*Math.min(1,dt*14);
  }
  t.time=s;
  return a?(c>0?1:0):Math.min(1.25,Math.max(-.35,t.strikePos))
}
function Rs(t,e,n,s,a,o,i=null,r="bare",pressure=null,ant=null,handFx="none"){
  let l=Hs.get(e);
  l||(l=[{outer:0,inner:1,home:1.48,time:-1/0},{outer:3,inner:2,home:.69,time:-1/0}],Hs.set(e,l));
  let c=e.padWidth/4,f=e.h-e.padTop-e.padHeight*.77,d=Math.min(c/134,f/112),u=Math.min(d,f/(r==="bare"?173:186));
  for(let p of l){
    let activeLane=(s[p.inner]||n[p.inner]>n[p.outer])?p.inner:p.outer;
    let S=va(p,n,s,a,o,pressure?.[activeLane]??.65,ant),b=p.outer===0?1:-1;
    let k=0,T=0,grooveY=0,grooveX=0,grooveRot=0;
    if(i&&!o){
      k=b===1?Math.max(i.kick,i.bass):Math.max(i.clap,i.keys);
      let{high:P,pulse:L,pan:h,punch:g}=i.audio,v=.5+.5*b*h;
      T=i.director.reflection*(.55+.45*v)+i.impact+.28*i.jump+.24*i.clap+.08*i.sway*b*i.heat;
      T+=.28*P*v+.16*L+.12*g;
      // Expressive idle groove & beat bounce synced to track beat + kick/clap
      let beatPhase=i.b*Math.PI+(b>0?0:.35);
      let beatBob=Math.pow(Math.abs(Math.sin(beatPhase)),1.6);
      let energy=.45+.55*i.heat;
      grooveY=(beatBob*.085+k*.095+g*.05)*energy;
      grooveX=Math.sin(i.b*Math.PI*.5+b*.8)*.045*energy;
      grooveRot=(Math.sin(i.b*Math.PI+b*.5)*.055+k*b*.045+g*b*Math.sin(i.time*42)*.032)*energy;
    }
    let m=Math.abs(p.at-p.to)*.19;
    let liftOff=(p.lift||0)*.14;
    let reach=Math.max(0,S)*.24-Math.min(0,S)*.14;
    let y=e.padTop+e.padHeight*(.93+m-reach-liftOff+grooveY-.075*(1.49-p.at));
    let x=(p.at-1.49)*.54+grooveRot-S*.065+liftOff*.18;
    t.save(),t.translate(e.w/2+b*c*(p.at-2+grooveX),y),t.scale(b*d,u),t.rotate(x);
    let w=o?0:a/1e3+b*.4;
    if(i&&!o&&i.director.power>.2&&i.director.quality>=2){
      t.save();
      t.translate(-b*i.director.pan*11,17+Math.max(0,S)*10);
      t.scale(1,1.7);
      const shade=t.createRadialGradient(0,0,9,0,0,63);
      shade.addColorStop(0,"#090204aa");shade.addColorStop(1,"#07000300");
      t.globalAlpha=.35+.44*i.director.power;
      t.fillStyle=shade;t.fillRect(-63,-63,126,126);
      t.restore();
    }
    Ps(t,r,w,b,Math.max(0,Math.min(1,S)),T,k,p.lift||0,grooveY,handFx,o),t.restore()
  }
}
function Ps(t,e,n,s,a,o,i,lift=0,groove=0,handFx="none",reduce=false){
  Es??=ya();
  let v={chromeclaws:"chain",violet:"pulse",circuit:"pulse",void:"chain",laser:"ink",crown:"rolexgold"}[e]??e;
  let{sleeve:r,hand:l,indexFinger:c,thumb:f,cuff:d}=Es,u=Math.min(15,Math.round(15*Math.max(0,o+.54*i))),p=Math.min(15,u+Math.round(6*i));
  ln(t,r,u),ln(t,l,u);
  let S=Math.min(1,Math.max(0,u/15+a*.26));
  an(t,v,"hand",n,S);
  // Expressive index finger: lifts on anticipation, punches down on strike, bobs on beat
  let idxRot=(a-1)*.16-lift*.14+groove*.28;
  t.save(),t.translate(-55,48),t.rotate(idxRot),t.translate(55,-48),ln(t,c,p),an(t,v,"index",n,S),a>.01&&(t.fillStyle="rgba(255,215,185,"+a*.72+")",t.fill(c[3][1])),t.restore();
  // Thumb spreads dynamically with strike and beat groove
  let thRot=a*.16+lift*.08-groove*.18+(s<0?.38:0);
  t.save(),t.translate(-50,105),t.rotate(thRot),t.translate(50,-105),ln(t,f,p),an(t,v,"thumb",n,S),t.restore(),ln(t,d,u);
  let b=v==="rolexgold"&&s<0?"gilt":v;
  if(an(t,b,"wrist",n,S),o||i){
    let m=Math.min(1,o*.74+.35*i);
    t.globalCompositeOperation="lighter",t.globalAlpha=m*.78,t.strokeStyle="#ffb486",t.lineWidth=1.5,t.beginPath(),t.moveTo(-145,75),t.lineTo(-121,49),t.lineTo(-104,46),t.lineTo(-96,36),t.lineTo(-82,34),t.lineTo(-73,26),t.lineTo(-54,25),t.moveTo(-175,101),t.lineTo(-151,94),t.stroke(),t.globalAlpha=m*.36,t.fillStyle="#ff9473";
    for(let y of[4,9,13])t.fill(l[y][1])
  }
  if(handFx&&handFx!=="none")drawHandFx(t,handFx,n,a,i,reduce,H?H.flashes/100:1);
}
function drawHandFx(t,fx,tm,strike,beat,reduce,fl){
  let amp=.58+.42*Math.min(1,strike*.85+beat*.65);
  let flMul=.45+.55*Math.max(0,Math.min(1,fl));
  let tt=reduce?0:tm;
  t.save();
  if(fx==="fire"){
    // Burning Hands: flickering flames licking off fingers, knuckles & wrist + rising embers
    t.globalCompositeOperation="lighter";
    let aura=t.createRadialGradient(-90,65,10,-90,65,105);
    aura.addColorStop(0,"rgba(255,155,40,"+(.42*amp*flMul).toFixed(3)+")");
    aura.addColorStop(.5,"rgba(255,55,12,"+(.26*amp*flMul).toFixed(3)+")");
    aura.addColorStop(1,"rgba(255,20,0,0)");
    t.fillStyle=aura;t.fillRect(-195,-45,215,215);
    let pts=[[-58,28,1.15],[-78,34,1.0],[-98,42,1.1],[-118,52,.95],[-138,68,.9],[-54,96,.85],[-152,88,.8]];
    for(let k=0;k<pts.length;k++){
      let[px,py,sc]=pts[k];
      let wv=Math.sin(tt*11+k*1.7);
      let fh=(28+24*amp+10*Math.sin(tt*16+k*2.3))*sc;
      let fw=(12+5*amp)*sc;
      t.save();
      t.translate(px,py);
      // Outer fiery red-orange tongue
      t.globalAlpha=(.68+.28*amp)*flMul;
      let fg=t.createLinearGradient(0,6,wv*8,-fh);
      fg.addColorStop(0,"#ff2a08");
      fg.addColorStop(.5,"#ff8218");
      fg.addColorStop(1,"rgba(255,235,120,0)");
      t.fillStyle=fg;
      t.beginPath();
      t.moveTo(-fw,4);
      t.quadraticCurveTo(-fw*.8,-fh*.45,wv*10,-fh);
      t.quadraticCurveTo(fw*.8,-fh*.45,fw,4);
      t.closePath();t.fill();
      // Hot yellow-white inner core
      t.globalAlpha=(.72+.25*amp)*flMul;
      t.fillStyle="#fff0a6";
      t.beginPath();
      t.moveTo(-fw*.45,2);
      t.quadraticCurveTo(-fw*.3,-fh*.3,wv*5,-fh*.58);
      t.quadraticCurveTo(fw*.3,-fh*.3,fw*.45,2);
      t.closePath();t.fill();
      t.restore();
    }
    if(!reduce){
      for(let k=0;k<9;k++){
        let u=(tt*1.35+k*.37)%1;
        let ex=-60-k*12+Math.sin(tt*7+k*3)*10;
        let ey=45-u*95;
        t.globalAlpha=(1-u)*.9*flMul;
        t.fillStyle=k%2?"#ffe680":"#ff6e20";
        t.beginPath();t.arc(ex,ey,2.5*(1-u*.5),0,Math.PI*2);t.fill();
      }
    }
  }else if(fx==="purple"){
    // Purple Glow: unmistakable rich violet aura halo, glowing purple rim across fingers & floating plasma orbs
    t.globalCompositeOperation="lighter";
    let g=t.createRadialGradient(-95,62,12,-95,62,135);
    g.addColorStop(0,"rgba(215,120,255,"+(.82*amp*flMul).toFixed(3)+")");
    g.addColorStop(.45,"rgba(148,42,255,"+(.58*amp*flMul).toFixed(3)+")");
    g.addColorStop(.78,"rgba(102,16,220,"+(.26*amp*flMul).toFixed(3)+")");
    g.addColorStop(1,"rgba(70,0,170,0)");
    t.fillStyle=g;t.fillRect(-230,-75,275,275);
    t.globalAlpha=(.92)*flMul;
    t.strokeStyle="#c058ff";t.lineWidth=7.5;t.lineCap="round";t.lineJoin="round";
    t.beginPath();
    t.moveTo(-175,101);t.lineTo(-145,75);t.lineTo(-121,49);t.lineTo(-104,46);t.lineTo(-96,36);t.lineTo(-82,34);t.lineTo(-73,26);t.lineTo(-54,25);
    t.moveTo(-54,25);t.lineTo(-42,42);t.lineTo(-64,62);t.lineTo(-48,96);
    t.stroke();
    t.strokeStyle="#f4d4ff";t.lineWidth=2.6;t.stroke();
    for(let k=0;k<10;k++){
      let u=reduce?.4:(tt*.85+k*.27)%1;
      let mx=-50-k*13+Math.sin(tt*4+k*2)*9;
      let my=94-u*96;
      t.globalAlpha=(.95-u*.78)*flMul;
      t.fillStyle=k%2?"#f0ccff":"#b84cff";
      t.beginPath();t.arc(mx,my,4.6*(1-u*.45),0,Math.PI*2);t.fill();
    }
  }else if(fx==="electric"){
    t.globalCompositeOperation="lighter";
    let g=t.createRadialGradient(-95,65,8,-95,65,105);
    g.addColorStop(0,"rgba(110,235,255,"+(.36*amp*flMul).toFixed(3)+")");
    g.addColorStop(1,"rgba(20,110,255,0)");
    t.fillStyle=g;t.fillRect(-200,-40,220,220);
    let bolts=reduce?2:4;
    for(let b0=0;b0<bolts;b0++){
      let sx=-165+b0*24,sy=96-b0*14;
      t.beginPath();t.moveTo(sx,sy);
      for(let s0=1;s0<=5;s0++){
        let jx=Math.sin(tt*34+b0*9+s0*5)*11;
        let jy=Math.cos(tt*29+b0*7+s0*4)*9;
        t.lineTo(sx+s0*21+jx,sy-s0*13+jy);
      }
      t.globalAlpha=(.72+.28*amp)*flMul;
      t.strokeStyle="#48e6ff";t.lineWidth=3.4;t.stroke();
      t.strokeStyle="#ffffff";t.lineWidth=1.3;t.stroke();
    }
  }else if(fx==="frost"){
    t.globalCompositeOperation="lighter";
    let g=t.createRadialGradient(-95,65,10,-95,65,112);
    g.addColorStop(0,"rgba(180,250,255,"+(.42*amp*flMul).toFixed(3)+")");
    g.addColorStop(.55,"rgba(70,195,255,"+(.24*amp*flMul).toFixed(3)+")");
    g.addColorStop(1,"rgba(40,140,255,0)");
    t.fillStyle=g;t.fillRect(-210,-50,230,230);
    t.strokeStyle="#baf6ff";t.lineWidth=2.6;t.globalAlpha=.75*flMul;
    t.beginPath();
    t.moveTo(-168,98);t.lineTo(-142,74);t.lineTo(-118,50);t.lineTo(-96,36);t.lineTo(-73,26);t.lineTo(-54,25);
    t.stroke();
    for(let k=0;k<7;k++){
      let u=reduce?.4:(tt*.55+k*.33)%1;
      let fx0=-58-k*16,fy0=85-u*72;
      t.globalAlpha=(1-u)*.85*flMul;t.fillStyle="#e2fdff";
      t.save();t.translate(fx0,fy0);t.rotate(tt*2+k);
      t.fillRect(-3,-3,6,6);t.restore();
    }
  }else if(fx==="gold"){
    t.globalCompositeOperation="lighter";
    let g=t.createRadialGradient(-92,65,8,-92,65,105);
    g.addColorStop(0,"rgba(255,222,110,"+(.46*amp*flMul).toFixed(3)+")");
    g.addColorStop(.55,"rgba(255,165,36,"+(.24*amp*flMul).toFixed(3)+")");
    g.addColorStop(1,"rgba(180,100,0,0)");
    t.fillStyle=g;t.fillRect(-200,-40,220,220);
    t.strokeStyle="#ffe588";t.lineWidth=3.2;t.globalAlpha=.82*flMul;
    t.beginPath();
    t.moveTo(-175,101);t.lineTo(-145,75);t.lineTo(-121,49);t.lineTo(-96,36);t.lineTo(-73,26);t.lineTo(-54,25);
    t.stroke();
    for(let k=0;k<6;k++){
      let tw=reduce?.7:Math.max(0,Math.sin(tt*6+k*2.1));
      let sx=-62-k*19,sy=32+k*11;
      t.globalAlpha=tw*.95*flMul;t.strokeStyle="#fff8d4";t.lineWidth=1.8;
      t.beginPath();t.moveTo(sx-7,sy);t.lineTo(sx+7,sy);t.moveTo(sx,sy-7);t.lineTo(sx,sy+7);t.stroke();
    }
  }else if(fx==="shadow"){
    // Dark smoky wisps + crimson ember sparks
    t.globalCompositeOperation="source-over";
    for(let k=0;k<7;k++){
      let u=reduce?.35:(tt*.7+k*.31)%1;
      let sx=-58-k*16+Math.sin(tt*3+k)*9,sy=82-u*80,sr=16+u*18;
      let sg=t.createRadialGradient(sx,sy,2,sx,sy,sr);
      sg.addColorStop(0,"rgba(18,4,12,"+(.65*(1-u)).toFixed(3)+")");
      sg.addColorStop(1,"rgba(10,2,8,0)");
      t.fillStyle=sg;t.beginPath();t.arc(sx,sy,sr,0,Math.PI*2);t.fill();
    }
    t.globalCompositeOperation="lighter";
    t.strokeStyle="#ff2848";t.lineWidth=2.4;t.globalAlpha=.72*flMul;
    t.beginPath();
    t.moveTo(-175,101);t.lineTo(-145,75);t.lineTo(-121,49);t.lineTo(-96,36);t.lineTo(-73,26);t.lineTo(-54,25);
    t.stroke();
  }else if(fx==="neon"){
    // Shifting cyberpunk neon wireframe contour
    t.globalCompositeOperation="lighter";
    let hue=reduce?185:(tt*95)%360;
    let col="hsl("+hue.toFixed(0)+",100%,64%)";
    let col2="hsl("+((hue+60)%360).toFixed(0)+",100%,72%)";
    t.globalAlpha=(.85)*flMul;
    t.strokeStyle=col;t.lineWidth=4.6;
    t.beginPath();
    t.moveTo(-175,101);t.lineTo(-145,75);t.lineTo(-121,49);t.lineTo(-104,46);t.lineTo(-96,36);t.lineTo(-82,34);t.lineTo(-73,26);t.lineTo(-54,25);
    t.stroke();
    t.strokeStyle=col2;t.lineWidth=1.8;t.stroke();
  }
  t.restore();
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


// Lightweight booth upgrade visuals drawn over the booth on the lights canvas.
function drawBoothUpgrades(t,p,levels,time,show){
  if(!levels)return;
  const lv=id=>boothLevel(levels,id);
  const decks=lv("decks"),mixer=lv("mixer"),speakers=lv("speakers"),phones=lv("headphones"),fx=lv("fx");
  if(!(decks||mixer||speakers||phones||fx))return;
  const {w,h,tall}=p;
  const pulse=.62+.38*Math.sin(time*5.2);
  const beat=show?.kick??0;
  t.save();
  t.globalCompositeOperation="source-over";
  const platter=(cx,cy,rx,ry,side)=>{
    if(!decks)return;
    const tones=["#ffb08a","#e7edf6","#f0c36a","#ffd86b","#fff4c4"];
    const tone=tones[Math.min(decks,5)-1];
    t.save();
    t.strokeStyle=tone;
    t.lineWidth=Math.max(2,rx*.045)*(1+decks*.08);
    t.globalAlpha=.55+decks*.07;
    t.beginPath();
    t.ellipse(cx,cy,rx*.86,ry*.86,0,0,Math.PI*2);
    t.stroke();
    if(decks>=2){
      t.globalAlpha=.42+decks*.06;
      t.lineWidth=Math.max(1.4,rx*.022);
      t.beginPath();
      t.ellipse(cx,cy,rx*.5,ry*.5,0,0,Math.PI*2);
      t.stroke();
    }
    if(decks>=3){
      const a=time*(.7+decks*.12)+side;
      t.globalAlpha=.9;
      t.fillStyle="#fff8e0";
      t.beginPath();
      t.ellipse(cx+Math.cos(a)*rx*.64,cy+Math.sin(a)*ry*.64,Math.max(2.2,rx*.055),Math.max(2.2,ry*.08),0,0,Math.PI*2);
      t.fill();
    }
    if(decks>=4){
      t.globalAlpha=.7;
      t.strokeStyle=decks>=5?"#fff6d0":"#f0c36a";
      t.lineWidth=Math.max(1.5,rx*.02);
      t.beginPath();
      t.ellipse(cx,cy,rx*.98,ry*.98,0,0,Math.PI*2);
      t.stroke();
    }
    if(decks>=5){
      t.globalAlpha=.45+.4*pulse;
      t.strokeStyle="#fff8dc";
      t.lineWidth=Math.max(2,rx*.03);
      t.beginPath();
      t.ellipse(cx,cy,rx*1.08,ry*1.08,0,0,Math.PI*2);
      t.stroke();
    }
    t.restore();
  };
  if(tall){
    platter(w*.17,h*.705,w*.22,h*.06,-1);
    platter(w*.83,h*.705,w*.22,h*.06,1);
  }else{
    platter(w*.11,h*.745,w*.115,h*.085,-1);
    platter(w*.89,h*.745,w*.115,h*.085,1);
  }

  if(mixer){
    const spots=tall?[[w*.30,h*.66],[w*.66,h*.66]]:[[w*.195,h*.70],[w*.755,h*.70]];
    for(const [x,y] of spots){
      const cols=3+mixer;
      const bw=Math.max(3,w*.006), gap=Math.max(2,w*.0024);
      t.globalAlpha=.92;
      t.fillStyle="#12080a";
      t.fillRect(x-3,y-h*.055,cols*(bw+gap)+4,h*.062);
      for(let i=0;i<cols;i++){
        const lit=i<Math.max(1,Math.round((.4+.6*beat)*cols)) || i<mixer;
        t.globalAlpha=lit?.95:.28;
        t.fillStyle=i>=cols-2?"#ffe08a":i>cols/2?"#ff7a3a":"#ff3a2a";
        const bh=Math.max(5,h*.016)*(0.7+i/cols);
        t.fillRect(x+i*(bw+gap),y-bh,bw,bh);
      }
    }
    t.globalAlpha=1;
  }

  if(speakers){
    const drawStack=(x,base)=>{
      const boxes=Math.min(5,1+speakers);
      const bw=w*(tall?.11:.07)*(1+speakers*.035);
      const bh=h*(tall?.032:.052)*(1+speakers*.02);
      for(let i=0;i<boxes;i++){
        const y=base-i*(bh+3);
        t.globalAlpha=1;
        t.fillStyle="#1a0b0d";
        t.fillRect(x,y-bh,bw,bh);
        t.strokeStyle=speakers>=4?"#ffd27a":"#ff8a6a";
        t.lineWidth=Math.max(1.5,w*.0016);
        t.strokeRect(x+1,y-bh+1,bw-2,bh-2);
        t.fillStyle="#2c1214";
        t.beginPath();
        t.ellipse(x+bw*.5,y-bh*.52,bw*.3,bh*.3,0,0,Math.PI*2);
        t.fill();
        t.strokeStyle="#ffd0c0";
        t.globalAlpha=.55+.4*beat;
        t.stroke();
        t.globalAlpha=.9;
        t.fillStyle="#ff5a3c";
        t.beginPath();
        t.ellipse(x+bw*.5,y-bh*.52,bw*.1,bh*.1,0,0,Math.PI*2);
        t.fill();
      }
      if(speakers>=3){
        t.globalAlpha=.55+.4*pulse;
        t.fillStyle=speakers>=5?"#ffe08a":"#ff4a32";
        t.fillRect(x+bw*.12,base-boxes*(bh+3)-4,bw*.76,3);
      }
    };
    if(tall){
      drawStack(w*.01,h*.84);
      drawStack(w*.875,h*.84);
    }else{
      drawStack(w*.006,h*.90);
      drawStack(w*.918,h*.90);
    }
    t.globalAlpha=1;
  }

  if(phones){
    const x=tall?w*.17:w*.105,y=tall?h*.64:h*.655;
    const s=Math.min(w,h)*(tall?.07:.062)*(1+phones*.04);
    t.save();
    t.translate(x,y);
    t.lineWidth=Math.max(3,s*.18);
    t.strokeStyle=phones>=4?"#ffd36a":"#f3e4dc";
    t.globalAlpha=1;
    t.beginPath();
    t.arc(0,0,s,Math.PI*1.02,Math.PI*1.98);
    t.stroke();
    for(const side of[-1,1]){
      t.fillStyle=phones>=3?"#3a2418":"#241014";
      t.beginPath();
      t.roundRect(side*s-s*.26,-s*.02,s*.52,s*.7,s*.14);
      t.fill();
      t.strokeStyle=phones>=4?"#ffe08a":"#ff8a70";
      t.lineWidth=Math.max(1.6,s*.06);
      t.stroke();
      if(phones>=2){
        t.fillStyle=phones>=4?"#ffd36a":"#ff6a52";
        t.beginPath();
        t.ellipse(side*s,s*.32,s*.12,s*.16,0,0,Math.PI*2);
        t.fill();
      }
    }
    if(phones>=5){
      t.globalAlpha=.6+.4*pulse;
      t.fillStyle="#fff4c8";
      t.fillRect(-s*.1,-s*1.08,s*.2,s*.14);
    }
    t.restore();
  }

  if(fx){
    const x=tall?w*.74:w*.80,y=tall?h*.625:h*.64;
    const bw=w*(tall?.16:.09)*(1+fx*.025),bh=h*(tall?.034:.05);
    t.save();
    t.globalAlpha=1;
    t.fillStyle="#14080e";
    t.fillRect(x,y,bw,bh);
    t.strokeStyle="#ff7ab8";
    t.lineWidth=Math.max(1.5,w*.0015);
    t.strokeRect(x+1,y+1,bw-2,bh-2);
    const n=3+fx;
    for(let i=0;i<n;i++){
      const on=((Math.floor(time*7)+i)%n)<Math.max(2,fx+1);
      t.globalAlpha=on?.98:.3;
      t.fillStyle=i%3===0?"#ffe08a":i%3===1?"#ff5aaa":"#ff4a3a";
      const lw=bw/(n+.6);
      t.fillRect(x+lw*.35+i*lw,y+bh*.22,lw*.62,bh*.56);
    }
    t.restore();
  }
  t.restore();
}

// ============================================================================
// FUTURISTIC DJ EQUIPMENT SHOP HELPERS (Rarity, Gear Power, Multiplier, VFX)
// ============================================================================
var RARITIES=[
  {id:"common",label:"COMMON",rank:0,color:"#9fb4c7"},
  {id:"rare",label:"RARE",rank:1,color:"#38d9ff"},
  {id:"epic",label:"EPIC",rank:2,color:"#c77dff"},
  {id:"legendary",label:"LEGENDARY",rank:3,color:"#ffbe3b"},
  {id:"mythic",label:"MYTHIC",rank:4,color:"#ff3b9a"}
];
function gearRarity(item){
  if(!item)return RARITIES[0];
  if(item.gems>0)return RARITIES[4];
  let cr=Number(item.credits||0);
  if(cr>1500)return RARITIES[4];
  if(cr>900)return RARITIES[3];
  if(cr>420)return RARITIES[2];
  if(cr>110)return RARITIES[1];
  return RARITIES[0];
}
function boothRarity(lvl){
  if(lvl>=5)return RARITIES[4];
  if(lvl>=4)return RARITIES[3];
  if(lvl>=3)return RARITIES[2];
  if(lvl>=2)return RARITIES[1];
  return RARITIES[0];
}
function itemPower(item){
  if(!item)return 0;
  let r=gearRarity(item).rank,b=Number(item.creditBonus||0);
  if(item.kind==="deck")return 100+r*65+b*18;
  if(item.kind==="hand")return 70+r*50+b*15;
  if(item.kind==="light")return 60+r*45+b*14;
  return 0;
}
function calcGearPower(profile,override){
  let dkId=override?.deck??profile.deck;
  let hdId=override?.hand??profile.hand;
  let ltId=override?.equipped??profile.equipped;
  let dk=Ut.deck.find(x=>x.id===dkId)||Ut.deck[0];
  let hd=Ut.hand.find(x=>x.id===hdId)||Ut.hand[0];
  let lt=Ut.light.find(x=>x.id===ltId)||Ut.light[0];
  let pwr=itemPower(dk)+itemPower(hd)+itemPower(lt);
  let booth=profile.booth||{};
  for(let part of boothParts){
    let lv=boothLevel(booth,part.id)+(override?.boothUp===part.id?1:0);
    lv=Math.min(boothMaxLevel,lv);
    pwr+=lv*45+(lv>=boothMaxLevel?25:0);
  }
  let tfId=override?.tapFx??profile.tapFx;
  let tf=tapFxList.find(x=>x.id===tfId);
  if(tf&&tf.id!=="default")pwr+=55+gearRarity(tf).rank*45;
  let hfId=override?.handFx??profile.handFx;
  let hf=handFxList.find(x=>x.id===hfId);
  if(hf&&hf.id!=="none")pwr+=55+gearRarity(hf).rank*45;
  return pwr;
}
function totalCreditMult(profile,override){
  let boothPct=boothBonusPct(profile.booth||{});
  if(override?.boothUp){
    let bp=boothParts.find(x=>x.id===override.boothUp);
    if(bp&&boothLevel(profile.booth,bp.id)<boothMaxLevel)boothPct+=bp.bonus;
  }
  let owned=profile.owned||[];
  if(override?.addOwnedId&&!owned.includes(override.addOwnedId))owned=[...owned,override.addOwnedId];
  let stylePct=typeof styleBonusPct==="function"?styleBonusPct(owned):0;
  let careerPct=profile.careerPerk?.creditPct||0;
  return 1+(boothPct+stylePct+careerPct)/100;
}
function spawnEquipFx(host,kind,label,rar,reduced){
  if(!host)return;
  host.querySelectorAll(".eqFxBurst").forEach(n=>n.remove());
  let fx=document.createElement("div");
  fx.className="eqFxBurst eqFx-"+kind;
  fx.dataset.rarity=rar?.id||"rare";
  fx.innerHTML=(reduced?"":'<div class="eqLaser"></div><div class="eqRing"></div>')+'<div class="eqBanner">'+label+'</div>';
  host.append(fx);
  setTimeout(()=>fx.remove(),reduced?650:1050);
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
  let rotYaw=0,rotPitch=6,draggingRot=!1,dragStartX=0,dragStartY=0,dragStartYaw=0,dragAxis=null,dragPointer=null,lastPwr=0,manualRotUntil=0;
  const previewEl=_("preview");
  const mobileStore=matchMedia("(max-aspect-ratio: 11/10), (max-width: 1000px) and (max-height: 500px)");
  if(previewEl){
    // Independent listeners survive later bindings on the preview element.
    previewEl.addEventListener("pointerdown",ev=>{
      if(!ev.isPrimary||ev.button!==0||ev.target.closest("button"))return;
      draggingRot=!0;dragAxis=null;dragPointer=ev.pointerId;dragStartX=ev.clientX;dragStartY=ev.clientY;dragStartYaw=rotYaw;
    });
    previewEl.addEventListener("pointermove",ev=>{
      if(!draggingRot||ev.pointerId!==dragPointer)return;
      let dx=ev.clientX-dragStartX,dy=ev.clientY-dragStartY;
      if(!dragAxis){
        if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx)){draggingRot=!1;return;}
        if(Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)*1.2){
          dragAxis="x";
          if(ev.pointerType!=="touch"){try{previewEl.setPointerCapture(ev.pointerId)}catch{}}
        }
      }
      if(dragAxis==="x"){
        rotYaw=dragStartYaw+dx*.55;
        manualRotUntil=performance.now()+1800;
        c.canvas.style.transform="perspective(860px) rotateY("+(rotYaw%360).toFixed(1)+"deg) rotateX("+rotPitch+"deg)";
      }
    });
    const endRotation=ev=>{
      if(ev.pointerId!==dragPointer)return;
      if(ev.type==="lostpointercapture"&&ev.target!==previewEl)return;
      if(draggingRot)manualRotUntil=performance.now()+1800;
      draggingRot=!1;dragAxis=null;dragPointer=null;
    };
    previewEl.addEventListener("pointerup",endRotation);
    previewEl.addEventListener("pointercancel",endRotation);
    previewEl.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")endRotation(ev)});
    previewEl.addEventListener("lostpointercapture",endRotation);
  }
  function updatePowerHeader(pulse=!1){
    let pwr=calcGearPower(t),mult=totalCreditMult(t);
    let pEl=_("shopPowerVal"),mEl=_("shopMultVal"),lEl=_("loadoutCount"),badge=_("shopPowerBadge");
    if(pEl)pEl.textContent=jt(pwr);
    if(mEl)mEl.textContent="CR ×"+mult.toFixed(2);
    if(lEl)lEl.textContent=String(t.loadouts?.length||0);
    if(badge&&(pulse||pwr!==lastPwr&&lastPwr>0)&&!p()){
      badge.classList.remove("pulse");void badge.offsetWidth;badge.classList.add("pulse");
    }
    lastPwr=pwr;
  }
  function renderLoadouts(){
    let listEl=_("loadoutsList"),cntEl=_("loadoutCount");
    if(!listEl)return;
    let lds=t.loadouts||[];
    if(cntEl)cntEl.textContent=String(lds.length);
    if(!lds.length){
      listEl.innerHTML='<div class="ldEmpty">No saved DJ setups yet. Name your current rig and click SAVE RIG!</div>';
      return;
    }
    listEl.replaceChildren(...lds.map(ld=>{
      let row=document.createElement("div");
      row.className="ldCard";row.dataset.loadoutId=ld.id;
      let dkN=(Ut.deck.find(x=>x.id===ld.deck)?.name||ld.deck);
      let hdN=(Ut.hand.find(x=>x.id===ld.hand)?.name||ld.hand);
      let ltN=(Ut.light.find(x=>x.id===ld.equipped)?.name||ld.equipped);
      let ldPwr=calcGearPower(t,{deck:ld.deck,hand:ld.hand,equipped:ld.equipped,tapFx:ld.tapFx,handFx:ld.handFx});
      row.innerHTML='<div class="ldMeta"><b>'+ld.name+' · ⚡'+jt(ldPwr)+'</b><small>'+dkN+' · '+hdN+' · '+ltN+'</small></div><div class="ldBtns"><button type="button" class="ldLoad">LOAD</button><button type="button" class="ldDel" aria-label="Delete setup">✕</button></div>';
      row.querySelector(".ldLoad").onclick=()=>{
        if(t.loadLoadout(ld.id)){
          s();T(0,"equip");updatePowerHeader(!0);renderLoadouts();
          spawnEquipFx(_("preview"),"equip","RIG LOADED!",RARITIES[1],p());
        }
      };
      row.querySelector(".ldDel").onclick=()=>{
        if(t.deleteLoadout(ld.id)){renderLoadouts();updatePowerHeader(!1);}
      };
      return row;
    }));
  }
  let ldBtn=_("openLoadoutsBtn"),ldDrawer=_("loadoutsDrawer"),ldForm=_("loadoutForm");
  if(ldBtn&&ldDrawer){
    ldBtn.onclick=()=>{
      let open=ldDrawer.hidden;
      ldDrawer.hidden=!open;
      ldBtn.setAttribute("aria-expanded",String(open));
      if(open)renderLoadouts();
    };
  }
  if(ldForm){
    ldForm.onsubmit=ev=>{
      ev.preventDefault();
      let inp=_("loadoutName");
      let saved=t.saveLoadout(inp?.value||"");
      if(saved){
        if(inp)inp.value="";
        renderLoadouts();updatePowerHeader(!0);
        spawnEquipFx(_("preview"),"purchase","RIG SAVED!",RARITIES[2],p());
      }
    };
  }
  function x(h,g){
    g||=u.matches;
    if(cosmOpen&&!g&&h-i>=45){i=h;let tm=h/1e3;for(let q of cosmPreviewCanvases)drawCosmPreview(q.cv,q.kind,q.item,tm);return}
    if(boothOpen&&!g&&h-i>=55){
      i=h;let tm=h/1e3;
      for(let card of _("boothParts").querySelectorAll(".boothPart")){
        let cv=card.querySelector("canvas");
        if(cv)cv.style.transform="perspective(520px) rotateY("+(Math.sin(tm*1.4+Number(card.dataset.idx||0))*14).toFixed(1)+"deg) rotateX(6deg)";
      }
      return;
    }
    if(!(!o||g&&r===g||h-i<40&&r===g)){
      i=h;r=g;y(c,o,g?0:h/1e3);
      if(!g&&!draggingRot&&performance.now()>=manualRotUntil){
        rotYaw=Math.sin(h/1400)*16;
        c.canvas.style.transform="perspective(860px) rotateY("+rotYaw.toFixed(1)+"deg) rotateX("+rotPitch+"deg)";
      }else if(g){
        c.canvas.style.transform="none";
      }
    }
  }
  function k(h,g=0,v=!1){
    o=d[h.kind]=h;
    for(let A of l.querySelectorAll("button.shopCard"))A.setAttribute("aria-pressed",String(A.dataset.product===h.id));
    let K=Zt(t,h),rar=gearRarity(h);
    _("display").style.setProperty("--tone",h.color),_("display").dataset.state=K,_("display").dataset.rarity=rar.id,r=void 0,y(c,h,0);
    let rBadge=_("rarityBadge");if(rBadge)rBadge.textContent=rar.label;
    if((K==="ready"||K==="short")&&Array.isArray(t.seenUnlocked)&&!t.seenUnlocked.includes(h.id)){
      t.markUnlockedSeen(h.id);
      spawnEquipFx(_("preview"),"unlock","UNLOCKED!",rar,p());
    }
    updatePowerHeader(!1);
    let B=Ut[h.kind].indexOf(h)+1;
    _("serial").textContent="VLT / "+String(B).padStart(2,"0"),_("productTitle").textContent=h.name.toUpperCase(),_("productInfo").textContent=h.info,_("productStatus").textContent={equipped:"IN USE",owned:"OWNED",locked:"LOCKED",ready:"AVAILABLE",short:"UNLOCKED"}[K];
    let $=t.owns(h.id);
    let bonusPill=h.creditBonus?'<span class="storeBonusTag">+'+h.creditBonus+'% CREDITS</span>':(h.creditMult>1?'<span class="storeBonusTag">'+h.creditMult.toFixed(2).replace(/0$/,"")+'x CREDITS</span>':"");
    let lvlReq=h.reqLevel&&h.reqLevel>1&&t.level<h.reqLevel?'<span>LVL '+t.level+' / '+h.reqLevel+'</span>':"";
    _("productStats").innerHTML=($?(h.credits?"COLLECTION":"STARTER")+"  /  "+ws[h.kind]:"<span>"+Ue("fameIcon")+jt(Math.min(t.fame,h.fame))+" / "+jt(h.fame)+" FAME</span>"+lvlReq+"<span>"+Ue("pulseIcon")+jt(h.credits)+" CREDITS</span>")+(bonusPill?" "+bonusPill:""),_("progressBar").hidden=$,_("progressBar").firstChild.style.width=(h.fame?Math.min(1,t.fame/h.fame)*100:100)+"%";
    let gc=_("gearCompare"),mp=_("multPreview");
    let isEquipKind=h.kind==="deck"||h.kind==="hand"||h.kind==="light";
    if(gc&&mp){
      if(isEquipKind){
        let eqId=t[wn[h.kind]],curItem=Ut[h.kind].find(x=>x.id===eqId)||Ut[h.kind][0];
        let curRar=gearRarity(curItem),newRar=rar;
        let curP=itemPower(curItem),newP=itemPower(h),dP=newP-curP;
        gc.hidden=!1;
        gc.innerHTML='<div class="gcCol" data-rarity="'+curRar.id+'"><small>CURRENT EQUIPPED</small><b>'+curItem.name.toUpperCase()+'</b><span>'+curRar.label+' · +'+(curItem.creditBonus||0)+'% CR · ⚡'+curP+'</span></div><div class="gcArrow">→</div><div class="gcCol" data-rarity="'+newRar.id+'"><small>SELECTED GEAR</small><b>'+h.name.toUpperCase()+'</b><span>'+newRar.label+' · +'+(h.creditBonus||0)+'% CR · ⚡'+newP+(dP!==0?' ('+(dP>0?'+':'')+dP+')':'')+'</span></div>';
        let multNow=totalCreditMult(t),multAfter=$?multNow:totalCreditMult(t,{addOwnedId:h.id});
        let pwrNow=calcGearPower(t),pwrAfter=calcGearPower(t,{[wn[h.kind]]:h.id});
        let dMult=multAfter-multNow,dPwrTot=pwrAfter-pwrNow;
        let mCls=dMult>0.001?"mpUp":dMult<-0.001?"mpDown":"mpSame";
        let pCls=dPwrTot>0?"mpUp":dPwrTot<0?"mpDown":"mpSame";
        mp.hidden=!1;
        mp.innerHTML='<span>EARNINGS: <b class="'+mCls+'">CR ×'+multNow.toFixed(2)+' → ×'+multAfter.toFixed(2)+'</b></span><span>RIG POWER: <b class="'+pCls+'">⚡'+jt(pwrNow)+' → ⚡'+jt(pwrAfter)+(dPwrTot!==0?' ('+(dPwrTot>0?'+':'')+dPwrTot+')':'')+'</b></span>';
      }else{
        gc.hidden=!0;mp.hidden=!0;
      }
    }
    let C=_("shopAction");
    C.disabled=["locked","short","equipped"].includes(K);
    let lockMsg=h.reqLevel&&t.level<h.reqLevel?(t.fame<h.fame?"LVL "+h.reqLevel+" & "+jt(h.fame-t.fame)+" FAME NEEDED":"REACH LEVEL "+h.reqLevel+" TO UNLOCK"):jt(h.fame-t.fame)+" MORE FAME NEEDED";
    let E={locked:Ue("storeLock")+lockMsg,short:jt(h.credits-t.credits)+" MORE CREDITS NEEDED",ready:Ue("cartIcon")+(h.kind==="track"?"BUY":"BUY & EQUIP")+" · "+jt(h.credits)+" CREDITS",equipped:"✓ EQUIPPED",owned:h.kind==="track"?"OPEN IN LIBRARY":"EQUIP"};
    C.innerHTML=E[K],(g||v)&&m(g,v)
  }
  let filterByKind={track:"all",deck:"all",hand:"all",light:"all"};
  function T(h=0,g=!1){
    if(boothOpen){
      renderBooth();
      for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category==="booth"));
      return
    }
    if(cosmOpen){
      renderCosmetics();
      for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category==="cosmetics"));
      return
    }
    if(boostOpen){
      renderBoosters();
      for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category==="boosters"));
      return
    }
    let v=o.kind;
    l.dataset.kind=v,_("preview").dataset.kind=v;
    let K=Ut[v];
    _("shopCredits").textContent=jt(t.credits),_("shopFame").textContent=jt(t.fame),_("stockTitle").textContent=ws[v];
    let sbChip=_("styleBonusChip");
    if(sbChip){
      let sb=typeof styleBonusPct==="function"?styleBonusPct(t.owned):0;
      sbChip.textContent=v==="track"?"CREDITS MULT":"STYLE BONUS +"+sb+"%";
      sbChip.hidden=false;
    }
    _("stockCount").textContent=K.filter($=>t.owns($.id)).length+" / "+K.length+" OWNED";
    for(let $ of f)$.setAttribute("aria-pressed",String($.dataset.category===v)),$.classList.toggle("available",($.dataset.category==="booth"?boothParts.some(C=>{let A=boothLevel(t.booth,C.id),Z=boothUpgradeCost(C.id,A);return Z!=null&&t.credits>=Z}):$.dataset.category==="cosmetics"?[...tapFxList,...handFxList].some(C=>!t.ownsCosmetic(tapFxList.includes(C)?"tap":"hand",C.id)&&t.level>=(C.level||1)&&(C.gems>0?t.gems>=C.gems:t.credits>=C.credits)):$.dataset.category==="boosters"?(consumableBoosters.some(C=>boosterCount(t.boosters,C.id)<C.max&&t.credits>=C.credits)||permBoosters.some(C=>{let lv=permLevel(t.permUpgrades,C.id),co=permUpgradeCost(C.id,lv);return co!=null&&t.credits>=co;})):(Ut[$.dataset.category]||[]).some(C=>Zt(t,C)==="ready")));

    // Filter pills per category
    let fBar=_("stockFilters");
    let curF=filterByKind[v]||"all";
    let defs=v==="track"
      ?[["all","ALL ("+K.length+")"],["t1","TIER 1"],["t2","TIER 2"],["t3","TIER 3"],["t4","TIER 4"],["owned","OWNED"]]
      :[["all","ALL ("+K.length+")"],["ready","BUYABLE"],["owned","OWNED"],["locked","LOCKED"]];
    if(fBar){
      fBar.replaceChildren(...defs.map(([id,lbl])=>{
        let b0=document.createElement("button");
        b0.type="button";b0.className="filterPill";b0.textContent=lbl;
        b0.setAttribute("aria-pressed",String(curF===id));
        b0.onclick=()=>{
        let filterBar=_("stockFilters"),filterX=filterBar.scrollLeft,shopY=_("shopPanel").scrollTop;
        filterByKind[v]=id;T(0,!1);l.scrollTop=0;
        if(mobileStore.matches){filterBar.scrollLeft=filterX;_("shopPanel").scrollTop=shopY;}
      };
        return b0;
      }));
    }

    let list=K.filter($=>{
      let st=Zt(t,$);
      if(curF==="all")return true;
      if(v==="track"){
        if(curF==="t1")return($.tier||1)===1;
        if(curF==="t2")return $.tier===2;
        if(curF==="t3")return $.tier===3;
        if(curF==="t4")return $.tier===4;
        if(curF==="owned")return t.owns($.id);
      }else{
        if(curF==="ready")return st==="ready";
        if(curF==="owned")return st==="owned"||st==="equipped";
        if(curF==="locked")return st==="locked"||st==="short";
      }
      return true;
    });

    const makeCard=($)=>{
      let C=Zt(t,$),E=document.createElement("button");
      E.type="button";E.className="shopCard";
      let crRar=gearRarity($);
      E.dataset.product=$.id,E.dataset.state=C,E.dataset.rarity=crRar.id,E.style.setProperty("--tone",$.color);
      let stateTag=C==="equipped"?"● EQUIPPED":C==="owned"?"OWNED":C==="ready"?"BUY":C==="short"?"NEED CR":"LOCKED";
      let bonusText=$.creditBonus?"+"+$.creditBonus+"% CR":($.creditMult>1?$.creditMult.toFixed(2).replace(/0$/,"")+"× CR":"");
      let footer=C==="locked"?Ue("storeLock")+($.reqLevel&&t.level<$.reqLevel?"LVL "+$.reqLevel+" · ":"")+jt($.fame)+" FAME":C==="equipped"?"✓ IN RIG":C==="owned"?"OWNED":Ue("pulseIcon")+jt($.credits)+" CR";
      E.innerHTML='<div class="cardTop"><i class="cardState">'+stateTag+'</i><span class="cardRarity">'+crRar.label+'</span>'+(bonusText?'<em class="cardBonus">'+bonusText+'</em>':'')+'</div><canvas aria-hidden="true" width="220" height="130"></canvas><b>'+$.name.toUpperCase()+'</b><span>'+footer+'</span>';
      E.querySelector("b").title=E.querySelector("b").textContent;
      let Z=E.querySelector("canvas").getContext("2d");
      Z.imageSmoothingEnabled=!0;
      Z.clearRect(0,0,220,130);
      if($.kind!=="deck")Z.scale(.5,.5);
      y(Z,$,0);
      E.onclick=()=>k($,K.indexOf($)<K.indexOf(o)?-1:1);
      return E;
    };

    let nodes=[];
    if(v==="track"&&curF==="all"){
      const tierMeta=[[1,"TIER 1 · BASEMENT & CHILL (1.0×–1.4× CR)"],[2,"TIER 2 · UNDERGROUND CLUB (1.3×–2.3× CR)"],[3,"TIER 3 · OVERDRIVE (2.1×–3.0× CR)"],[4,"TIER 4 · APEX EXTREME (2.5×–3.5× CR)"]];
      for(const [tr,heading] of tierMeta){
        let grp=list.filter($=>($.tier||1)===tr);
        if(!grp.length)continue;
        let hd=document.createElement("div");
        hd.className="stockSection";
        hd.innerHTML="<strong>"+heading+"</strong><span>"+grp.filter($=>t.owns($.id)).length+"/"+grp.length+"</span>";
        nodes.push(hd);
        for(const $ of grp)nodes.push(makeCard($));
      }
    }else if(list.length){
      for(const $ of list)nodes.push(makeCard($));
    }else{
      let empty=document.createElement("div");
      empty.className="stockEmpty";
      empty.textContent="No items in this filter yet.";
      nodes.push(empty);
    }

    l.replaceChildren(...nodes);
    k(o,h,g);
    h&&!p()&&nodes.filter(n=>n.tagName==="BUTTON").forEach(($,C)=>b($.querySelector("canvas"),[{opacity:.12,transform:"translateX("+h*12+"%)"},{transform:"none"}],315,Math.min(C,5)*32));
  }
  function showActiveCategory(){
    if(!mobileStore.matches)return;
    let cats=_("categories"),active=cats.querySelector('button[aria-pressed="true"]');
    if(!active)return;
    let cr=cats.getBoundingClientRect(),ar=active.getBoundingClientRect();
    if(!cr.width||!ar.width)return;
    if(ar.left<cr.left+3)cats.scrollLeft-=cr.left+3-ar.left;
    else if(ar.right>cr.right-3)cats.scrollLeft+=ar.right-(cr.right-3);
  }
  function w(){
    let h=l.querySelector("button.shopCard[aria-pressed=true]");
    if(mobileStore.matches)return;
    if(!h)return;
    h.offsetTop<l.scrollTop?l.scrollTop=h.offsetTop:h.offsetTop+h.offsetHeight>l.clientHeight+l.scrollTop&&(l.scrollTop=h.offsetTop+h.offsetHeight-l.clientHeight)
  }
  function P(h){
    let g=Ut[o.kind];
    k(g[(g.indexOf(o)+h+g.length)%g.length],h),w()
  }
  _("prevProduct").onclick=()=>P(-1),_("nextProduct").onclick=()=>P(1);
  // Tracks retain swipe navigation. Equipment horizontal drags rotate the preview.
  if(previewEl){
    let trackSwipe=null;
    previewEl.addEventListener("pointerdown",ev=>{
      trackSwipe=o?.kind==="track"&&ev.isPrimary&&ev.button===0&&!ev.target.closest("button")?{id:ev.pointerId,x:ev.clientX,y:ev.clientY}:null;
    });
    previewEl.addEventListener("pointerup",ev=>{
      let n=trackSwipe;trackSwipe=null;
      if(!n||n.id!==ev.pointerId||o?.kind!=="track")return;
      let dx=ev.clientX-n.x,dy=ev.clientY-n.y;
      if(Math.abs(dx)>Math.max(34,Math.abs(dy)*1.3))P(dx>0?-1:1);
    });
    previewEl.addEventListener("pointercancel",()=>{trackSwipe=null});
  }
  let boothOpen=false,cosmOpen=false,boostOpen=false,cosmPreviewCanvases=[];
  function syncShopPanels(){
    _("shelf").hidden=boothOpen||cosmOpen||boostOpen;
    _("boothShop").hidden=!boothOpen;
    _("cosmeticsShop").hidden=!cosmOpen;
    let bs=_("boostersShop");if(bs)bs.hidden=!boostOpen;
  }
  function boothView(h){
    boothOpen=h;
    if(h){cosmOpen=false;boostOpen=false;}
    syncShopPanels();
    if(h)renderBooth();
  }
  function cosmeticsView(h){
    cosmOpen=h;
    if(h){boothOpen=false;boostOpen=false;}
    syncShopPanels();
    if(h)renderCosmetics();
  }
  function boostersView(h){
    boostOpen=h;
    if(h){boothOpen=false;cosmOpen=false;}
    syncShopPanels();
    if(h)renderBoosters();
  }
  function renderBoosters(){
    _("shopCredits").textContent=jt(t.credits);
    _("shopFame").textContent=jt(t.fame);
    let totalCharges=consumableBoosters.reduce((acc,x)=>acc+boosterCount(t.boosters,x.id),0);
    let totalPerm=permBoosters.reduce((acc,x)=>acc+permLevel(t.permUpgrades,x.id),0);
    let activeEl=_("boostActiveNow"),permEl=_("boostPermNow"),streakEl=_("boostStreakNow");
    if(activeEl)activeEl.textContent=totalCharges+" READY";
    if(permEl)permEl.textContent=totalPerm+" / "+(permBoosters.length*permMaxLevel);
    if(streakEl)streakEl.textContent=(t.dailyStreak||0)+" DAY"+((t.dailyStreak||0)===1?"":"S");

    let cGrid=_("consumableGrid");
    if(cGrid){
      cGrid.replaceChildren(...consumableBoosters.map(item=>{
        let cnt=boosterCount(t.boosters,item.id),atMax=cnt>=item.max,canBuy=!atMax&&t.credits>=item.credits;
        let card=document.createElement("article");
        card.className="boostCard"+(cnt>0?" active":"");
        card.dataset.booster=item.id;
        card.style.setProperty("--tone",item.color);
        let badge=cnt>0?"×"+cnt+" ACTIVE":(item.charges>1?item.charges+" SETS":"1 SET");
        let btnLbl=atMax?"MAX STACK":canBuy?"BUY · "+jt(item.credits)+" CR":jt(item.credits-t.credits)+" MORE CR";
        card.innerHTML='<div class="boostTop"><span class="boostShort">'+item.short+'</span><em class="boostBadge">'+badge+'</em></div><b>'+item.name+'</b><small>'+item.info+'</small><button type="button" class="boostBuy"'+(canBuy?"":" disabled")+'>'+btnLbl+'</button>';
        card.querySelector(".boostBuy").onclick=()=>{
          if(t.buyBooster(item.id)){
            s();
            renderBoosters();
            cGrid.querySelector('[data-booster="'+item.id+'"] .boostBuy')?.focus({preventScroll:true});
          }
        };
        return card;
      }));
    }

    let pGrid=_("permBoostGrid");
    if(pGrid){
      pGrid.replaceChildren(...permBoosters.map(item=>{
        let lvl=permLevel(t.permUpgrades,item.id),cost=permUpgradeCost(item.id,lvl);
        let canBuy=cost!=null&&t.credits>=cost;
        let card=document.createElement("article");
        card.className="permBoostCard"+(lvl>0?" active":"");
        card.dataset.perm=item.id;
        card.style.setProperty("--tone",item.color);
        let pips=Array.from({length:permMaxLevel},(_,idx)=>'<i class="'+(idx<lvl?"on":"")+'"></i>').join("");
        let btnLbl=cost==null?"MAX LEVEL":canBuy?"UPGRADE · "+jt(cost)+" CR":jt(cost-t.credits)+" MORE CR";
        card.innerHTML='<div class="permBoostText"><div class="permHead"><b>'+item.name+'</b><span class="permLvl">LVL '+lvl+' / '+permMaxLevel+'</span></div><span class="boothPips" aria-hidden="true">'+pips+'</span><span class="permBonus">'+item.perLevel+'</span><small>'+item.info+'</small></div><button type="button" class="boothBuy"'+(!canBuy?" disabled":"")+'>'+btnLbl+'</button>';
        card.querySelector(".boothBuy").onclick=()=>{
          if(t.upgradePermBooster(item.id)){
            s();
            renderBoosters();
            pGrid.querySelector('[data-perm="'+item.id+'"] .boothBuy')?.focus({preventScroll:true});
          }
        };
        return card;
      }));
    }
  }
  function drawCosmPreview(cv,kind,item,tm){
    let ctx=cv.getContext("2d"),W=cv.width,H0=cv.height;
    ctx.clearRect(0,0,W,H0);
    ctx.fillStyle="#090306";ctx.fillRect(0,0,W,H0);
    let reduce=!!document.getElementById("stage")?.hasAttribute("data-reduce");
    let fl=document.getElementById("stage")?.hasAttribute("data-no-flash")?.35:1;
    let tt=reduce?.35:tm;
    if(kind==="tap"){
      // Draw mini glowing pad + tap burst preview
      ctx.save();
      ctx.strokeStyle=item.color;ctx.lineWidth=2;
      ctx.fillStyle="#16090e";
      ctx.beginPath();ctx.roundRect(W*.22,H0*.54,W*.56,H0*.34,8);ctx.fill();ctx.stroke();
      let u=(tt*.9)%1,inv=1-u;
      let cx=W*.5,cy=H0*.64;
      ctx.globalCompositeOperation="lighter";
      let pal=tapFxColors(item.id,3,tt);
      ctx.globalAlpha=inv*.9*fl;
      ctx.strokeStyle=pal.rip;ctx.lineWidth=2.5;
      if(item.id==="electric"){
        ctx.beginPath();
        for(let k=0;k<=10;k++){let a=k/10*Math.PI*2,r=(12+u*42)*(k%2?1.15:.85);k?ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.55):ctx.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.55);}
        ctx.stroke();
      }else if(item.id==="glitch"){
        ctx.strokeRect(cx-16-u*38,cy-8-u*20,32+u*76,16+u*40);
      }else{
        ctx.beginPath();ctx.ellipse(cx,cy,14+u*42,8+u*22,0,0,Math.PI*2);ctx.stroke();
      }
      for(let k=0;k<8;k++){
        let ang=-Math.PI*.15-(k/7)*Math.PI*.7;
        let dist=10+u*46*(.65+(k%3)*.22);
        let px=cx+Math.cos(ang)*dist,py=cy+Math.sin(ang)*dist;
        ctx.globalAlpha=inv*.95*fl;
        ctx.fillStyle=k%2?pal.sp1:pal.sp2;
        if(item.id==="gold"){ctx.beginPath();ctx.arc(px,py,3.8,0,Math.PI*2);ctx.fill();}
        else if(item.id==="glitch"){ctx.fillRect(px-3.5,py-2.5,7,5);}
        else{ctx.beginPath();ctx.arc(px,py,3,0,Math.PI*2);ctx.fill();}
      }
      ctx.restore();
    }else{
      // Draw mini stylized DJ hand silhouette + live Hand FX preview
      ctx.save();
      ctx.translate(W*.66,H0*.22);
      ctx.scale(.54,.54);
      // Simple low-poly hand silhouette
      ctx.fillStyle="#241016";ctx.strokeStyle="rgba(255,210,195,0.45)";ctx.lineWidth=2;
      ctx.beginPath();
      ctx.moveTo(-165,105);ctx.lineTo(-142,74);ctx.lineTo(-118,50);ctx.lineTo(-96,36);ctx.lineTo(-73,26);ctx.lineTo(-54,25);ctx.lineTo(-42,40);ctx.lineTo(-68,58);ctx.lineTo(-46,96);ctx.lineTo(-75,112);ctx.lineTo(-148,118);ctx.closePath();
      ctx.fill();ctx.stroke();
      if(item.id!=="none")drawHandFx(ctx,item.id,tt,.65,.7,reduce,fl);
      ctx.restore();
    }
  }
  function renderCosmetics(){
    _("shopCredits").textContent=jt(t.credits);
    _("shopFame").textContent=jt(t.fame);
    _("cosmGemsNow").textContent=jt(t.gems);
    _("cosmTapNow").textContent=(tapFxList.find(x=>x.id===t.tapFx)?.name)||"DEFAULT";
    _("cosmHandNow").textContent=(handFxList.find(x=>x.id===t.handFx)?.name)||"NONE";
    cosmPreviewCanvases=[];
    const build=(gridId,kind,list)=>{
      let grid=_(gridId),cur=kind==="hand"?t.handFx:t.tapFx;
      let cards=list.map(item=>{
        let owned=t.ownsCosmetic(kind,item.id),equipped=cur===item.id;
        let locked=!owned&&t.level<(item.level||1);
        let canAfford=!owned&&!locked&&(item.gems>0?t.gems>=item.gems:t.credits>=item.credits);
        let btnLabel=equipped?"EQUIPPED":owned?"EQUIP":locked?"LVL "+item.level+" REQUIRED":item.gems>0?"BUY · "+jt(item.gems)+" GEMS":"BUY · "+jt(item.credits)+" CR";
        let card=document.createElement("article");
        card.className="cosmCard"+(equipped?" equipped":"")+(locked?" locked":"");
        card.dataset.kind=kind;
        card.dataset.id=item.id;
        card.style.setProperty("--tone",item.color);
        card.innerHTML='<canvas aria-hidden="true" width="180" height="96"></canvas><div class="cosmInfo"><b>'+item.name+'</b><small>'+item.info+'</small></div><button type="button" class="cosmBtn"'+(equipped||locked||(!owned&&!canAfford)?" disabled":"")+'>'+btnLabel+'</button>';
        card.querySelector("b").title=card.querySelector("b").textContent;
        let cv=card.querySelector("canvas");
        cosmPreviewCanvases.push({cv,kind,item});
        drawCosmPreview(cv,kind,item,performance.now()/1e3);
        card.querySelector(".cosmBtn").onclick=()=>{
          let changed=owned?t.equipCosmetic(kind,item.id):t.buyCosmetic(kind,item.id);
          if(changed){
            s();
            renderCosmetics();
            _(gridId).querySelector('[data-id="'+item.id+'"] .cosmBtn')?.focus({preventScroll:true});
          }
        };
        return card;
      });
      grid.replaceChildren(...cards);
    };
    build("tapFxGrid","tap",tapFxList);
    build("handFxGrid","hand",handFxList);
  }
  function boothIcon(h,g){
    let v=h.getContext("2d"),K=g.color;
    v.clearRect(0,0,220,130);
    v.save();
    v.translate(110,66);
    v.fillStyle="#12090c";
    v.strokeStyle=K;
    v.lineWidth=3;
    if(g.id==="decks"){
      for(let C of[-46,46]){v.beginPath();v.arc(C,0,34,0,Math.PI*2);v.fill();v.stroke();v.beginPath();v.arc(C,0,12,0,Math.PI*2);v.stroke();v.beginPath();v.moveTo(C+18,18);v.lineTo(C+30,30);v.stroke()}
    }else if(g.id==="mixer"){
      v.fillRect(-62,-40,124,80);v.strokeRect(-62,-40,124,80);
      for(let C=0;C<4;C++){let E=-42+C*28;v.fillStyle="#2a1719";v.fillRect(E-5,-28,10,56);v.fillStyle=K;v.fillRect(E-9,-8+C*5,18,7);v.fillStyle="#12090c"}
    }else if(g.id==="speakers"){
      for(let C of[-40,40]){v.fillRect(C-26,-46,52,92);v.strokeRect(C-26,-46,52,92);v.beginPath();v.arc(C,-18,13,0,Math.PI*2);v.stroke();v.beginPath();v.arc(C,20,18,0,Math.PI*2);v.stroke()}
    }else if(g.id==="headphones"){
      v.lineWidth=7;v.beginPath();v.arc(0,-2,42,Math.PI,0);v.stroke();
      for(let C of[-42,42]){v.fillStyle=K;v.beginPath();v.roundRect(C-13,-8,26,42,8);v.fill()}
    }else{
      v.fillRect(-66,-32,132,64);v.strokeRect(-66,-32,132,64);
      for(let C=0;C<6;C++){v.fillStyle=C%2?K:"#ffd27a";v.fillRect(-52+C*19,-14,12,12)}
      v.fillStyle="#2a1719";v.fillRect(-52,10,104,8);
    }
    v.restore();
  }
  function renderBooth(){
    let h=_("boothParts"),g=t.booth??{};
    _("shopCredits").textContent=jt(t.credits);
    _("shopFame").textContent=jt(t.fame);
    let v=boothBonusPct(g),K=boothParts.reduce((E,A)=>E+A.bonus*boothMaxLevel,0);
    _("boothBonusNow").textContent="+"+v+"%";
    _("boothBonusMax").textContent="+"+K+"%";
    _("boothLevels").textContent=boothParts.reduce((E,A)=>E+boothLevel(g,A.id),0)+" / "+boothParts.length*boothMaxLevel;
    updatePowerHeader(!1);
    let multNow=totalCreditMult(t);
    let B=boothParts.map((E,bIdx)=>{
      let A=boothLevel(g,E.id),Z=boothUpgradeCost(E.id,A),C=document.createElement("article"),bRar=boothRarity(A);
      C.className="boothPart";
      C.dataset.part=E.id;
      C.dataset.level=A;
      C.dataset.idx=bIdx;
      C.dataset.rarity=bRar.id;
      C.style.setProperty("--tone",E.color);
      let $=Array.from({length:boothMaxLevel},(j,D)=>'<i class="'+(D<A?"on":"")+'"></i>').join("");
      let q=Z==null?"MAX LEVEL":t.credits>=Z?"UPGRADE \u00B7 "+jt(Z)+" CR":jt(Z-t.credits)+" MORE CR";
      let multNext=A<boothMaxLevel?totalCreditMult(t,{boothUp:E.id}):multNow;
      let prevLine=A<boothMaxLevel?'<span class="boothMultPrev">CR ×'+multNow.toFixed(2)+' → ×'+multNext.toFixed(2)+' · +45 PWR</span>':'<span class="boothMultPrev">★ MAXED · MYTHIC RIG</span>';
      C.innerHTML='<canvas aria-hidden="true" width="220" height="130"></canvas><div class="boothPartText"><b>'+E.name+' <span class="cardRarity">'+bRar.label+'</span></b><span class="boothLevel">LEVEL '+A+" / "+boothMaxLevel+" \u00B7 "+E.levels[A]+'</span><span class="boothPips" aria-hidden="true"></span><span class="boothBonus">+'+E.bonus+"% CREDITS PER LEVEL \u00B7 NOW +"+E.bonus*A+'%</span>'+prevLine+'<small>'+E.info+'</small></div><button type="button" class="boothBuy"'+(Z==null||t.credits<Z?" disabled":"")+'>'+q+"</button>";
      C.querySelector("b").title=E.name;
      C.querySelector(".boothPips").innerHTML=$;
      C.querySelector(".boothPips").setAttribute("aria-label","Level "+A+" of "+boothMaxLevel);
      boothIcon(C.querySelector("canvas"),E);
      C.querySelector(".boothBuy").onclick=()=>{
        if(t.upgradeBooth(E.id)){
          s();
          renderBooth();
          updatePowerHeader(!0);
          let upCard=h.querySelector('[data-part="'+E.id+'"]');
          if(upCard){
            let newLv=boothLevel(t.booth,E.id);
            upCard.classList.add("upgrading");
            spawnEquipFx(upCard,"upgrade","LEVEL "+newLv+"!",boothRarity(newLv),p());
            setTimeout(()=>upCard.classList.remove("upgrading"),800);
            upCard.querySelector(".boothBuy")?.focus({preventScroll:true});
          }
        }
      };
      return C
    });
    h.replaceChildren(...B);
  }
  function L(h,g=h?.kind??o?.kind??"deck",v=1){
    boothView(false);cosmeticsView(false);boostersView(false);
    let K=Ut[g];
    o=h??d[g]??K.find(B=>Zt(t,B)==="ready")??K.find(B=>!t.owns(B.id))??K.find(B=>Zt(t,B)==="equipped")??K[0],T(v),l.scrollTop=0,w();
    if(mobileStore.matches){_("shopPanel").scrollTop=0;requestAnimationFrame(showActiveCategory);}
  }
  for(let h of f)h.onclick=()=>{
    if(h.dataset.category==="booth"){
      boothView(true);
      for(let v of f)v.setAttribute("aria-pressed",String(v===h));
      b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380);
      return
    }
    if(h.dataset.category==="cosmetics"){
      cosmeticsView(true);
      for(let v of f)v.setAttribute("aria-pressed",String(v===h));
      b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380);
      return
    }
    if(h.dataset.category==="boosters"){
      boostersView(true);
      for(let v of f)v.setAttribute("aria-pressed",String(v===h));
      b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380);
      return
    }
    boothView(false);cosmeticsView(false);boostersView(false);
    let g=f.findIndex(v=>v.dataset.category===o.kind);
    h.dataset.category!==o.kind&&(L(null,h.dataset.category,f.indexOf(h)>g?1:-1),b(h.querySelector(".icon"),[{transform:"scale(.64)"},{transform:"scale(1.24)",offset:.42},{transform:"none"}],380))
  };
  let lastMobileCategory=_("categories").querySelector('button[aria-pressed="true"]')?.dataset.category||"";
  _("categories").addEventListener("click",ev=>{
    let tab=ev.target.closest("button[data-category]");
    if(!tab||!mobileStore.matches)return;
    if(lastMobileCategory!==tab.dataset.category)_("shopPanel").scrollTop=0;
    lastMobileCategory=tab.dataset.category;
    showActiveCategory();
  });
  return _("shopAction").onclick=()=>{
    let h=o,g=t.owns(h.id),boughtNow=!1;
    if(g){
      if(h.kind==="track")return e(h.id);
      t.equip(h.id)
    }else{
      boughtNow=t.buy(h.id);
      if(boughtNow&&h.kind==="track")a(h.id);
    }
    s(),T(0,t.owns(h.id)&&(g?"equip":"purchase")),w(),updatePowerHeader(!0);
    if(boughtNow)spawnEquipFx(_("preview"),"purchase","ACQUIRED!",gearRarity(h),p());
    else if(g&&h.kind!=="track")spawnEquipFx(_("preview"),"equip","EQUIPPED!",gearRarity(h),p());
  },{open:L,refresh:T,frame:x}
}
var Q=t=>document.getElementById(t),tt=(t,e)=>{
  Q(t).textContent=e
},Rt=t=>t.toLocaleString("en-US"),A0={artist:["DJ PROFILE","VOLTAGE"],shop:["STORE","VOLTAGE"],board:["LEADERBOARDS","TOP 10 ON THIS DEVICE"],daily:["DAILY REWARDS","VOLTAGE"],career:["DJ CAREER","ROAD TO LEGEND"]};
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
    let cr=t.careerInfo,crNext=CAREER_RANKS[cr.id]||null,crProg=crNext?careerRankProgress(t,crNext.id):null;
    let pill=Q("careerPill");
    if(pill){pill.style.setProperty("--rk-col",cr.color);pill.style.setProperty("--rk-glow",cr.glow);pill.innerHTML=careerEmblemSvg(cr.id,"xs")+"<span>"+cr.name+"</span>"}
    let btnRank=Q("careerBtnRank"),btnPct=Q("careerBtnPct"),openCr=Q("openCareer");
    if(openCr){openCr.style.setProperty("--rk-col",cr.color);openCr.style.setProperty("--rk-glow",cr.glow)}
    if(btnRank)btnRank.textContent=cr.name.toUpperCase();
    if(btnPct)btnPct.textContent=crNext?("RANK "+cr.id+"/10 · "+crProg.overallPct+"% NEXT"):"RANK 10/10 · MAX";
    let hudRk=Q("hudRank");
    if(hudRk){hudRk.style.setProperty("--rk-col",cr.color);hudRk.style.setProperty("--rk-glow",cr.glow);hudRk.innerHTML=careerEmblemSvg(cr.id,"xs")+"<span>"+cr.short+"</span>"}
    let V=k0.find(J=>J.id===t.equipped);
    u(V,t.deck,t.hand)
  }
  function h(M,V){
    if(!p()){
      w=M,L(),Q("lounge").dataset.tab=M,o("lounge");
      for(let J in A0)Q(J+"Panel").hidden=M!==J;
      tt("panelTitle",A0[M][0]),tt("panelTag",A0[M][1]),M==="artist"&&(g(),Q("playerName").value=t.name,k(!1)),M==="board"&&(P=T.findIndex(J=>J[0]===d()),B()),M==="shop"&&S.open(V),M==="daily"&&K(),M==="career"&&(renderCareerPanel(t),Q("careerPanel").scrollTop=0)
    }
  }
  function g(){
    tt("passName",t.name),tt("profileLV","LEVEL "+t.level),tt("profileXP",Rt(t.xp)+" XP  ·  "+Rt(t.fame)+" FAME"),document.querySelector(".xpTrack i").style.width=t.levelProgress/t.levelSize*100+"%";
    let M=we.filter(J=>t.owns(J.id)).length;
    tt("collection",M+" / "+we.length+" TRACKS  \xB7  "+(t.owned.length-M)+" / "+(b.length-we.length)+" STYLES");
    let challenges=t.challenges??{perfectHits:0,fullCombos:0,trackTrophies:0};
    tt("challengePerfect",Math.min(challenges.perfectHits,100)+" / 100");
    tt("challengeCombos",Math.min(challenges.fullCombos,5)+" / 5");
    tt("challengeTrophies",Math.min(challenges.trackTrophies,10)+" / 10");
    Q("challengePerfectFill").style.width=Math.min(challenges.perfectHits/100*100,100)+"%";
    Q("challengeCombosFill").style.width=Math.min(challenges.fullCombos/5*100,100)+"%";
    Q("challengeTrophiesFill").style.width=Math.min(challenges.trackTrophies/10*100,100)+"%";
    let cr=t.careerInfo,crNext=CAREER_RANKS[cr.id]||null,crProg=crNext?careerRankProgress(t,crNext.id):null;
    let pRank=Q("passRank");
    if(pRank){pRank.style.setProperty("--rk-col",cr.color);pRank.style.setProperty("--rk-glow",cr.glow);pRank.innerHTML=careerEmblemSvg(cr.id,"xs")+"<span>"+cr.name+" · "+(t.career.activeTitle||cr.title)+"</span>"}
    let profCrBtn=Q("openCareerFromProfile");
    if(profCrBtn){
      profCrBtn.style.setProperty("--rk-col",cr.color);
      profCrBtn.innerHTML=crNext
        ?("<span>CAREER · <b>"+cr.name+"</b> → "+crNext.name+"</span><b>"+crProg.overallPct+"% ›</b>")
        :("<span>CAREER · <b>VOLTAGE LEGEND</b></span><b>10 / 10 ›</b>");
      profCrBtn.onclick=()=>h("career");
    }
    let V=m();
    tt("careerGoal",V?"NEXT  \xB7  "+y(V):"ALL TRACKS OWNED  \u203A"),Q("careerGoal").onclick=()=>V?h("shop",V):r()
  }
  function v(){
    w="",L(),o("menu")
  }
  Q("panelBack").onclick=v,Q("player").onclick=()=>h("artist"),Q("playerName").oninput=()=>k(!1),Q("artistPanel").onsubmit=M=>{
    M.preventDefault(),t.rename(Q("playerName").value)?v():(Q("playerName").value="",k(!0),Q("playerName").focus())
  },Q("menuPlay").onclick=()=>i(n()),Q("menuSettings").onclick=c,Q("openLibrary").onclick=()=>r(),Q("openStore").onclick=Q("rewardStore").onclick=()=>h("shop"),Q("openRanks").onclick=()=>h("board"),Q("openCareer")&&(Q("openCareer").onclick=()=>h("career")),window.addEventListener("voltage:openCareer",()=>h("career")),Q("dailyButton").onclick=Q("storeDaily").onclick=Q("creditButton").onclick=Q("gemButton").onclick=()=>h("daily");
  function K(M=!1){
    let V=t.canClaim;
    Q("dailyPanel").dataset.claimed=String(!V),Q("dailyPanel").classList.toggle("justClaimed",M),(()=>{let dr=dailyBonusFor(t);tt("dailyCredits","+"+Rt(dr.credits));tt("dailyGems","+"+dr.gems);})(),Q("claim").hidden=!V,Q("tradeGems").hidden=!t.gems,tt("tradeGems","TRADE "+Rt(t.gems)+(t.gems===1?" GEM":" GEMS")+" FOR "+Rt(t.gems*v0)+" CREDITS"),Q("rewardStore").className=V?"link":"primary",tt("dailyStatus",V?"Collect your bonus once a day.":(M?"Rewards collected! ":"Already collected. ")+"Come back tomorrow."),tt("panelTag",V?"READY TO CLAIM":"CLAIMED TODAY")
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
  let C=[["LOWLINE","DEMO",l],[Mt.length+" TRACKS","SUBSHIFT",()=>r()],["DJ SETS","IN STORE",()=>h("shop")]],E=0;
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
    M!=="menu"&&M!=="lounge"&&M!=="home"||(L(),M==="home"&&s(),M==="lounge"&&(w==="daily"&&K(),w==="board"&&B(),w==="shop"&&S.refresh(),w==="artist"&&g(),w==="career"&&renderCareerPanel(t)))
  }
  return window.addEventListener("focus",Z),window.addEventListener("storage",M=>{
    (!M.key||M.key==="voltage.profile.v1")&&Z()
  }),document.addEventListener("visibilitychange",()=>{
    document.hidden||Z()
  }),setInterval(()=>{
    !document.hidden&&t.canClaim===Q("alertDot").hidden&&Z()
  },3e4),L(),{close:v,sync:L,frame(M,V){
    w==="shop"&&S.frame(M,V)
  },activeBoosters(){return t.activeHudBoosters()},hasShield(){return boosterCount(t.boosters,"combo_shield")>0},finish(M,V,J0){
    let J=t.finish({mode:M,score:V.score,precision:V.precision,best:V.best,difficulty:J0,perfectHits:V.counts?.[3]??0,fullCombo:!!V.oneTake,shieldsUsed:V.shieldsUsed||0});
    s();
    (()=>{let boothLine=Q("boothEarned");if(boothLine){boothLine.hidden=!J.boothBonus;boothLine.textContent=J.boothBonus?"BOOTH BONUS +"+J.boothBonus+"%  →  +"+J.boothCredits+" CREDITS":""}let styleLine=Q("styleEarned");if(styleLine){styleLine.hidden=!J.styleBonus;styleLine.textContent=J.styleBonus?"STYLE BONUS +"+J.styleBonus+"%  →  +"+J.styleCredits+" CREDITS":""}let boostLine=Q("boosterEarned");if(boostLine){let hasB=(J.boosterCredits||0)>0||J.xpBoosted||J.shieldUsed;boostLine.hidden=!hasB;boostLine.textContent=hasB?"BOOSTER +"+Rt(J.boosterCredits||0)+" CR"+(J.boosterLines?.length?"  ·  "+J.boosterLines.join(" · "):"")+(J.xpBoosted?"  ·  2× XP":""):""}let cLine=Q("careerEarned");if(cLine){cLine.hidden=!J.careerBonus;cLine.textContent=J.careerBonus?"CAREER PERK +"+J.careerBonus+"%  →  +"+Rt(J.careerCredits||0)+" CREDITS":""}let cpCard=Q("careerProgressCard");if(cpCard){let cp=J.careerProgress;cpCard.hidden=!cp||!J.fame;if(cp&&J.fame){cpCard.style.setProperty("--rk-col",cp.color);cpCard.style.setProperty("--rk-glow",cp.glow);cpCard.innerHTML='<div class="cpTop"><span>'+(cp.isMax?"CAREER MAX RANK":"NEXT RANK · "+cp.rankName)+'</span><b>'+cp.overallPct+'% ›</b></div><div class="cpBar"><i style="width:'+cp.overallPct+'%"></i></div><div class="cpDelta">'+(J.careerDelta||"")+'</div>';cpCard.onclick=()=>h("career")}}})(),Q("earned").hidden=!J.fame,tt("earned","+"+J.credits+" CREDITS  \xB7  +"+J.xp+" XP  \xB7  +"+J.fame+" FAME"+(J.gems?"  \xB7  +1 GEM":""));
    let N=J.newItems.find(X=>X.kind==="track")??J.newItems[0]??m();
    if(Q("nextUnlock").hidden=!N||!J.fame,N&&J.fame){
      let X=J.newItems.length-1;
      tt("nextUnlock",J.newItems.length?"NEW IN STORE  \xB7  "+N.name.toUpperCase()+(X>0?"  +"+X:"")+"  \u203A":"NEXT TRACK  \xB7  "+y(N)),Q("nextUnlock").onclick=()=>h("shop",N)
    }
    return J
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
    c.className="album",c.setAttribute("aria-label",r.title),c.onclick=()=>n(l),c.innerHTML=`<span class="jewel" aria-hidden="true"><i class="tray"></i><i class="hinge"></i><i class="hub"></i><i class="lid"></i></span><span class="caption"><small>${String(l+1).padStart(2,"0")}</small>${r.title}</span><span class="trackTrophies" aria-label="Track trophies" hidden><i data-difficulty="Easy" title="Easy trophy"></i><i data-difficulty="Normal" title="Normal trophy"></i><i data-difficulty="Hard" title="Hard trophy"></i></span>`;
    let f=s();
    return c.firstChild.children[0].after(f),t.append(c),f
  }),o=s();
  e.prepend(o);
  let i=new Image;
  function drawSynthDisc(canvas,track,idx){
    let d=canvas.getContext("2d"),col=track.color||"#ff392d";
    d.save();
    d.beginPath(),d.arc(176,176,175,0,Math.PI*2),d.moveTo(196,176),d.arc(176,176,20,0,Math.PI*2),d.clip("evenodd");
    let bg=d.createRadialGradient(176,176,24,176,176,176);
    bg.addColorStop(0,"#18131d");bg.addColorStop(.38,"#0d0a12");bg.addColorStop(.78,"#15101b");bg.addColorStop(1,"#08060c");
    d.fillStyle=bg;d.fillRect(0,0,352,352);
    // Concentric vinyl grooves
    for(let r=42;r<170;r+=5.5){
      d.beginPath();d.arc(176,176,r,0,Math.PI*2);
      d.strokeStyle=r%11<5.5?"rgba(255,255,255,.065)":"rgba(0,0,0,.35)";
      d.lineWidth=1.2;d.stroke();
    }
    // Holographic neon sheen wedges
    d.save();d.translate(176,176);d.rotate((idx-10)*.62);
    for(let w=0;w<2;w++){
      d.beginPath();d.moveTo(0,0);d.arc(0,0,172,w*Math.PI-.28,w*Math.PI+.38);d.closePath();
      let sg=d.createRadialGradient(0,0,28,0,0,172);
      sg.addColorStop(0,col+"55");sg.addColorStop(.65,col+"24");sg.addColorStop(1,"transparent");
      d.fillStyle=sg;d.fill();
    }
    // Geometric emblem ring
    let sides=3+((idx-10)%6);
    if((track.tier||2)>=4){
      d.save();d.translate(176,176);d.rotate((idx-30)*.39);
      d.strokeStyle="#ffffffcc";d.lineWidth=1.8;
      for(let k=0;k<12;k++){
        let ang=k*Math.PI/6;
        d.beginPath();d.moveTo(Math.cos(ang)*72,Math.sin(ang)*72);d.lineTo(Math.cos(ang)*146,Math.sin(ang)*146);d.stroke();
      }
      d.beginPath();d.arc(0,0,136,0,Math.PI*2);d.strokeStyle=col;d.lineWidth=2.6;d.stroke();
      d.restore();
    }
    if((track.tier||2)>=3){
      // Tier 3: extra orbit rings and a counter-rotated star so covers stay distinct from tier 2.
      d.save();d.translate(176,176);d.rotate(-(idx-20)*.47);
      d.strokeStyle=col+"cc";d.lineWidth=1.6;
      for(let ring=0;ring<3;ring++){d.beginPath();d.arc(0,0,86+ring*14,ring*.7,ring*.7+Math.PI*1.35);d.stroke();}
      d.beginPath();
      for(let k=0;k<10;k++){
        let ang=-Math.PI/2+k*Math.PI/5;
        let rad=k%2?46:92;
        let px=Math.cos(ang)*rad,py=Math.sin(ang)*rad;
        k===0?d.moveTo(px,py):d.lineTo(px,py);
      }
      d.closePath();d.strokeStyle="#ffffffaa";d.lineWidth=1.4;d.stroke();
      d.restore();
    }
    d.beginPath();
    for(let k=0;k<=sides;k++){
      let ang=k*Math.PI*2/sides;
      let px=Math.cos(ang)*118,py=Math.sin(ang)*118;
      k===0?d.moveTo(px,py):d.lineTo(px,py);
    }
    d.strokeStyle=col+"99";d.lineWidth=2.5;d.stroke();
    d.restore();
    // Center record label with track color & typography
    d.beginPath();d.arc(176,176,68,0,Math.PI*2);
    let lg=d.createRadialGradient(160,158,6,176,176,68);
    lg.addColorStop(0,col);lg.addColorStop(1,"#1c0d16");
    d.fillStyle=lg;d.fill();
    d.lineWidth=3;d.strokeStyle="#ffffff44";d.stroke();
    d.fillStyle="#09070d";d.font="900 16px system-ui,sans-serif";d.textAlign="center";
    d.fillText(track.title,176,144);
    d.fillStyle="#fff";d.font="700 11px system-ui,sans-serif";
    d.fillText(((track.tier||1)===1?"CHILL":track.tier>=4?"APEX T4":"TIER "+(track.tier||2))+" · "+track.bpm+" BPM",176,222);
    d.restore();
  }
  a.forEach((r,l)=>{if(l>=10)drawSynthDisc(r,Mt[l],l);});
  return i.onload=()=>{
    a.forEach((r,l)=>{
      if(l>=10)return;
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
  let{set:a,combo:o,energy:i,dropped:r}=t,l=n>0&&e<n*a.beat,c=e<n*a.beat||!s?Et:s,f=e/a.beat,d=a.record.look,[u,p,S,b]=l?[0,0,0,0]:Ma(t,e),m=l?-5:f-a.drop,y=ve((m+4)/4)*(1-ve(m/(r?.33:.85))),x=ve((m+3.8)/3.55)*(r&&m>=-1e-6?0:1-ve(m/.85)),k=[0,.3,.56,1][r]||0,T=m>=-1e-6&&m<8&&k>0,w=T&&r===3,P=T?k*ve((8-m)/1.35):0,L=T?k*R(1-m/1.65)**2:0,h=w&&m<1.4?R(m/1.4):0,g=Fs(o>=16?.5+.5*R((o-16)/48):0,P),v=a.record.breaks.find(([C,E])=>f>=C&&f<E),K=v?ve(f-v[0])*ve(v[1]-f):0,B=R(.06+.31*i+.28*R(o/64)+.65*P+.3*c.level)*(1-.52*K),$=(qn(f*Yn*.5)*.72+qn(f*Yn*.25+.4)*.28)*(.62+B*.38)*(d==="drift"?.8:1);
  return{track:d,audio:c,time:e,b:f,age:m,kick:u,bass:p,clap:S,keys:b,build:y,dim:x,jump:P,lift:g,heat:B,wave:h,impact:L,perfect:w,sway:$,combo:o}
}
function qs(t,e){
  let sh=typeof H!=="undefined"?(H.fxScreenShake??100)/100:1;
  if(sh<=.01)return{room:"none",audience:"none",venue:"none",counter:"none"};
  let{sway:n,heat:s,b:a,kick:o,build:i,impact:r,jump:l,track:c}=t,f=vn(t.audio,t.time,r),d=o*(c==="cross"?1.35:1),u=(qn(a*Yn-.44)*(.005+.006*s)+d*.012-r*.026)*sh,p=(n*(e?.029:.022)+f.x*.008)*sh,S=(n*(e?3.6:2.2)+f.twist*.43)*sh,b=1+(.068+d*.02+.012*qn(a*Yn/2)+.12*i-.042*l-.062*r)*sh,m=(y,x)=>"translate3d("+(100*p*y).toFixed(3)+"cqw,"+(100*u*y).toFixed(3)+"cqh,0) rotate("+(S*y).toFixed(3)+"deg) scale("+x.toFixed(4)+")";
  return{room:m(1,b+.023*t.audio.punch*sh),audience:m(1.48,1+(b-1)*1.24),venue:Ye(f,sh),counter:Ye(f,.31*sh)}
}
function Ys(t,e,n,s,a,o){
  let i=n-a*.142,r=e*(o?.558:.542),l=s*.865,c=i-r,f=o?.275:.302,d=a*.115,u=m=>l*(f+(1-f)*m*(1+.09*(1-m))),p=(m,y)=>t/2+(m/z-.5)*u(y),S=(m,y=z/2)=>r+c*m-d*(y/2-1)**2*m*m;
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
    this.fog=.28+.38*this.power+.32*build+.12*this.sub;
    this.jet=age>=0&&age<6?age:final>=0&&final<5?final:b-returnBeat;
    this.pressure=age>=0&&age<6?.79+.21*this.perfect:final>=0&&final<5?1:.33;
    this.burst=flash*Math.max(show.impact,final>=0?R(1-final/2)**2:0,age>=0?R(1-age/1.6)**2*.67:0);
    const reduced=typeof H!=='undefined'&&H.reduce;
    const velScale=reduced?.45:1;
    const velocity=(.24+.38*this.power+.24*this.bass+build*1.6+.38*this.perfect)*(show.track==='drift'?.77:1)*velScale;
    this.spin=seek?b*.48+this.seed:this.spin+dt*velocity;
    this.pan=Math.sin(this.spin*.64+this.melody*.58);
    this.spot=.21+.15*this.pan;

    // Laser phrases leave breathing room between short fans and drop moments.
    const bar8=Math.max(0,Math.floor(b/8))+Math.max(0,this.seed);
    const windowEnv=(t,from,to,fade=.8)=>ve((t-from)/fade)*(1-ve((t-(to-fade))/fade));
    const cycle32=((b%32)+32)%32;
    const cycle16=((b%16)+16)%16;
    let fan=0,presence=1,accent=0,pattern=1;
    if(this.phase==='intro'){
      presence=.55;pattern=1;
    }else if(this.phase==='build'){
      presence=.65+.35*build;accent=.65*build;pattern=2;
    }else if(this.phase==='drop'){
      fan=windowEnv(age,-.1,4.6,.4);
      presence=1;accent=.65;pattern=age<8?3:1;
    }else if(this.phase==='final'){
      fan=windowEnv(final,0,3.5,.45);
      presence=.9;accent=.5;pattern=3;
    }else if(this.phase==='breakdown'){
      presence=.7;pattern=1;
    }else{
      const phrase=Math.floor(bar8/4);
      // One four-beat fan every 32 beats, alternating with quieter grooves.
      fan=phrase%2===0?windowEnv(cycle32,8,12,1):0;
      presence=cycle16<10?1:1-.55*windowEnv(cycle16,10,16,1.5);
      accent=1-ve((cycle16-7)/2);
      pattern=[1,2,1,2][Math.floor(cycle32/8)];
    }
    if(reduced)fan*=.6;
    this.laserFan=R(fan);
    this.laserPresence=R(presence);
    this.laserAccent=R(accent);
    this.laserPattern=fan>.02&&this.phase==='groove'?0:pattern;
    this.ledMode=this.phase==='drop'?3:this.phase==='build'?1:this.phase==='breakdown'?2:(bar8%3);

    // Occasional eye glare: when a sweeping laser crosses the camera eye-line (~once per 8 beats, <0.3 Hz).
    const mod8=((b%8)+8)%8;
    const glareWin=(this.phase==='groove'||this.phase==='drop'||this.phase==='final')&&mod8>=.15&&mod8<=1.08;
    const glareEnv=glareWin?Math.sin(((mod8-.15)/.93)*Math.PI)**1.55:0;
    const glareGate=flash*(reduced?.35:1)*(.45+.55*this.power);
    this.glare=R(glareEnv*glareGate*(this.phase==='drop'||this.phase==='final'?1.05:.78));
    this.glareX=.5+(bar8%2?-1:1)*(.27+.045*Math.sin(this.spin*.95+bar8*1.3));
    this.glareY=.29+.05*Math.cos(this.spin*.72+bar8*.9);

    // Safe low-frequency strobes (max 1 pulse per 2 beats -> ~1.06 Hz at 128 BPM, well under 3 Hz).
    const mod2=((b%2)+2)%2;
    const strobeEnv=mod2<.18?Math.pow(1-mod2/.18,2.2):0;
    const strobeGate=(this.phase==='drop'||this.phase==='final'?1:build>.55?.75:0)*flash*(reduced?.25:1);
    this.strobe=R(strobeEnv*strobeGate);

    // Warm tungsten audience blinders on drops, builds, and finales.
    this.blinder=R((dropLevel*.88+climax*.95+build*.55+.25*this.burst)*flash*(reduced?.45:1));

    // Authentic underground flickering neon (steady when flashes=0 or reduced motion).
    const flick=Math.sin(b*19.3+this.seed)*Math.sin(b*7.1+1.4)*Math.sin(b*3.7);
    this.neonFlicker=flash<=.01||reduced?.82:R(.74+.26*(flick>-.35?1:.25));

    // Twinkle / sparkle lights & beat-synced par washes.
    this.twinkle=R((this.phase==='breakdown'?.95:this.phase==='final'?.88:.42+.45*this.power)*(reduced?.45:1));
    this.parWash=R((.28+.48*this.power+.32*this.bass+.24*this.kick)*(.65+.35*flash));

    // Crowd pyro & flame effects: flame jets, flame bursts, CO2 cryo jets, spark fountains.
    const comboPulse=game.combo>=24&&(((b%4)+4)%4)<1.6?Math.sin((((b%4)+4)%4)/1.6*Math.PI):0;
    const retAge=b-returnBeat;
    const retPulse=retAge>=0&&retAge<2.2?Math.sin((retAge/2.2)*Math.PI):0;
    this.pyroType=(Math.max(0,Math.floor(b/4))+Math.max(0,this.seed))%4;
    const dropFire=age>=0&&age<7.5?ve(age*2.8)*ve((7.5-age)/1.4):0;
    const finalFire=climax*.95;
    this.pyro=R(Math.max(dropFire,finalFire,comboPulse*.78,retPulse*.72)*(reduced?.55:1));
    this.cryo=R((this.jet>=0&&this.jet<4.5?Math.sin(Math.min(1,this.jet/4.5)*Math.PI)*this.pressure:0)+(this.pyroType===2?this.pyro*.85:0));
    this.sparks=R(Math.max(this.pyroType===3?this.pyro:0,dropFire*.75,finalFire*.92,comboPulse*.65)*(reduced?.5:1));
    this.pyroHeat=R(this.pyro*.78+this.sparks*.42+this.blinder*.22);

    // Optional deterministic capture hook (used only by automated screenshot tests).
    const ov=typeof globalThis!=='undefined'&&globalThis.__voltageFxOverride;
    if(ov){
      if(ov.glare!=null){this.glare=R(ov.glare);this.glareX=ov.glareX??.52;this.glareY=ov.glareY??.36;}
      if(ov.laserPattern!=null)this.laserPattern=ov.laserPattern;
      if(ov.laserFan!=null)this.laserFan=R(ov.laserFan);
      if(ov.laserPresence!=null)this.laserPresence=R(ov.laserPresence);
      if(ov.laserAccent!=null)this.laserAccent=R(ov.laserAccent);
      if(ov.pyro!=null)this.pyro=R(ov.pyro);
      if(ov.pyroType!=null)this.pyroType=ov.pyroType;
      if(ov.sparks!=null)this.sparks=R(ov.sparks);
      if(ov.cryo!=null)this.cryo=R(ov.cryo);
      if(ov.strobe!=null)this.strobe=R(ov.strobe);
      if(ov.blinder!=null)this.blinder=R(ov.blinder);
      if(ov.power!=null)this.power=R(ov.power);
      this.pyroHeat=R(this.pyro*.85+this.sparks*.45+this.blinder*.25);
    }

    this.reflection=this.power*(.17+.28*this.kick+.14*this.clap)+.48*this.burst+.28*this.pyroHeat+.22*this.glare;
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

function panelLights(ctx,w,h,show,q){
  const d=show.director,step=Math.min(w,h)*.012;
  // 1. Beat-synced par-can wall washes (left & right pillars/walls)
  for(let side=-1;side<=1;side+=2){
    const wx=w*(.5+side*.41),wy=h*(.26+.04*Math.sin(show.b*.78+side));
    const washPulse=d.parWash*(.65+.35*Math.sin(show.b*1.57+side*1.57));
    if(washPulse>.05)U(ctx,ft.red,wx,wy,w*.18,h*.22,washPulse*.46);
  }
  // 2. Flickering underground neon accent tubes along side columns & arch
  const nf=d.neonFlicker;
  ctx.save();
  ctx.globalAlpha=R((.32+.45*d.power)*nf);
  ctx.strokeStyle='#ff3c26';
  ctx.lineWidth=Math.max(1.2,step*.26);
  for(let side=-1;side<=1;side+=2){
    const nx=w*(.5+side*.435);
    ctx.beginPath();
    ctx.moveTo(nx,h*.11);ctx.lineTo(nx-side*w*.022,h*.44);
    ctx.stroke();
    if(q>0)U(ctx,ft.red,nx,h*.27,step*4.5,h*.18,nf*d.power*.32);
  }
  ctx.restore();

  // 3. LED pixel chases / wave patterns along top truss & side strips (4 section modes)
  for(let side=-1;side<=1;side+=2){
    for(let i=0;i<14;i++){
      const v=i/13,x=w*(.5+side*(.04+v*.33)),y=h*(.188+.052*v*v);
      let chase=0;
      if(d.ledMode===0)chase=(.5+.5*Math.cos(v*6.28-show.b*2.1+side*d.pan))**4;
      else if(d.ledMode===1)chase=(.5+.5*Math.sin((1-v)*9.42-show.b*3.14))**3;
      else if(d.ledMode===2)chase=((Math.floor(v*6+show.b*2)+Math.max(0,side))%2)?1:.12;
      else chase=(.5+.5*Math.cos(v*12.56-show.b*4.2))**2*(.5+.5*d.strobe+.5*d.kick);
      ctx.globalAlpha=R(d.power*(.28+.54*chase+.32*d.hat+.34*d.clap));
      ctx.fillStyle=chase>.74?'#ffe6cf':'#ff2d16';
      ctx.fillRect(x-step*.38,y,step*.76,step*(.34+chase*.85));
      if(chase>.62&&q>0)U(ctx,ft.red,x,y,step*4.4,step*3.2,d.power*.38);
    }
  }

  // 4. Warm tungsten audience blinder pods (4-cell banks on upper truss)
  if(d.blinder>.04){
    for(let side=-1;side<=1;side+=2){
      for(let k=0;k<2;k++){
        const bx=w*(.5+side*(.16+k*.14)),by=h*(.165+k*.032);
        U(ctx,ft.warm,bx,by,step*6.5,step*4.5,d.blinder*.75);
        U(ctx,ft.red,bx,by,step*13,step*9,d.blinder*.48);
        ctx.globalAlpha=R(d.blinder*.95);
        ctx.fillStyle='#fff6df';
        ctx.fillRect(bx-step*.55,by-step*.35,step*1.1,step*.7);
      }
    }
  }

  // 5. Safe low-frequency truss strobes (< 2.5 Hz)
  if(d.strobe>.04){
    for(let side=-1;side<=1;side+=2){
      const sx=w*(.5+side*.26),sy=h*.14;
      U(ctx,ft.warm,sx,sy,step*12,step*7,d.strobe*.85);
      ctx.globalAlpha=R(d.strobe);
      ctx.fillStyle='#ffffff';
      ctx.fillRect(sx-step*.7,sy-step*.3,step*1.4,step*.6);
    }
  }

  // 6. Sparkle / twinkle lights & floating club dust
  const sparkCount=Math.max(12,q*28);
  for(let i=0;i<sparkCount;i++){
    const [x,y,z]=ft.dust[i%ft.dust.length],v=(y+show.time*(.019+.026*z)+1)%1;
    const tw=(.5+.5*Math.sin(show.time*(4.5+z*7.5)+i*2.3))**6;
    const alpha=R(Math.sin(v*Math.PI)*(.14+.42*d.hat+.2*d.power+tw*d.twinkle*.85));
    ctx.globalAlpha=alpha;
    ctx.fillStyle=tw>.65?'#fff6e6':'#ffbaa1';
    const px=w*x+h*.013*Math.sin(5*y+show.time*.67),py=h*(.46-.36*v);
    const sz=.6+z*step*.24+(tw>.7?step*.28:0);
    ctx.fillRect(px,py,sz,sz);
    if(tw>.78&&q>=1){
      ctx.fillRect(px-sz*1.4,py+sz*.25,sz*3.8,Math.max(.8,sz*.45));
      ctx.fillRect(px+sz*.25,py-sz*1.4,Math.max(.8,sz*.45),sz*3.8);
    }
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
  [320,.25,4,1,50],[440,.33,6,2,33],[560,.42,8,3,24],[720,.55,10,4,16]
];
// Lasers and eye glare use a separate, smooth canvas above the CRT scanlines.
class LaserLayer {
  constructor(canvas){
    this.canvas=canvas;
    this.width=0;this.height=0;
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.gl=null;canvas.hidden=true});
    canvas.addEventListener('webglcontextrestored',()=>this.init());
    this.init();
  }
  init(){
    try{
      const g=this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,dither:false});
      if(!g)return;
      const id=g.createProgram();
      g.attachShader(id,Ns(g,g.VERTEX_SHADER,"#version 300 es\nlayout(location=0) in vec4 ends;\nlayout(location=1) in vec4 profile; // radii in pixels, type, strength\nlayout(location=2) in vec4 tint;\nuniform vec2 size;\nout vec2 uv;\nout vec2 local;\nflat out vec4 paint;\nflat out float mode;\nvoid main(){\n float along=float(gl_VertexID/2);\n float edge=float(gl_VertexID%2)*2.-1.;\n vec2 axis=(ends.zw-ends.xy)*size;\n vec2 normal=vec2(-axis.y,axis.x)/max(.001,length(axis));\n float width=mix(profile.x,profile.y,along);\n vec2 xy=mix(ends.xy,ends.zw,along)+normal*edge*width/size;\n uv=vec2(xy.x,1.-xy.y);\n local=vec2(along,edge*width);\n paint=vec4(tint.rgb*profile.w,tint.a);\n mode=profile.z;\n gl_Position=vec4(uv*2.-1.,0.,1.);\n}\n"));
      g.attachShader(id,Ns(g,g.FRAGMENT_SHADER,"#version 300 es\nprecision highp float;\nuniform sampler2D clouds;\nuniform vec2 size;\nuniform vec2 pixels;\nuniform vec4 flow; // time, detail, reduced motion, unused\nuniform vec4 lanes; // lane start, strike, top half-width, bottom half-width\nin vec2 uv;\nin vec2 local;\nflat in vec4 paint;\nflat in float mode;\nout vec4 color;\n\nfloat filtered(float d,float radius,float pix){\n float r=max(radius,.01);\n float aa=sqrt(r*r+pix*pix*.28);\n return exp(-d*d/(aa*aa))*(r/aa);\n}\n\nvoid main(){\n float x=local.x,d=abs(local.y);\n float pix=size.y/max(1.,pixels.y);\n float aspect=size.x/size.y;\n float mask=smoothstep(.035,.13,uv.y)*(1.-smoothstep(.91,.99,uv.y));\n\n // Keep the note highway readable without cutting hard edges into the beams.\n float laneT=(uv.y-lanes.x)/max(.01,lanes.y-lanes.x);\n float halfLane=mix(lanes.z,lanes.w,clamp(laneT,0.,1.));\n float inLane=(1.-smoothstep(halfLane-.025,halfLane+.035,abs(uv.x-.5)))*smoothstep(-.08,.12,laneT);\n mask*=1.-.88*inLane;\n\n vec3 paintColor=paint.rgb;\n float strength=max(paintColor.r,max(paintColor.g,paintColor.b));\n vec3 tint=paintColor/max(strength,.0001);\n vec3 rgb=vec3(0.);\n\n if(mode<1.5){\n   vec2 p=vec2((uv.x-.5)*aspect,uv.y);\n   float t=flow.x;\n   float n=texture(clouds,p*.72+vec2(t*.012,-t*.008)).r;\n   float smoke=.5;\n   if(flow.y>=1.){\n     float n2=texture(clouds,p*1.65+vec2(-t*.019,t*.011)+n*.18).g;\n     smoke=n*.65+n2*.35;\n   }else smoke=n;\n   float haze=.48+.72*smoothstep(.22,.80,smoke);\n\n   float radius=max(.25,paint.a*(.82+.30*x));\n   float core=filtered(d,radius*.62,pix);\n   float inner=filtered(d,radius*1.8,pix);\n   float halo=exp(-pow(d/(radius*(flow.y>=2.?5.2:4.2)),2.));\n   // Avoid a visible edge where the geometry quad ends.\n   float support=1.-smoothstep(radius*6.,radius*10.,d);\n   float shaft=smoothstep(0.,.025,x)*(1.-smoothstep(.88,1.,x));\n   vec3 coreColor=mix(tint,vec3(1.,.98,.95),.72);\n   vec3 beam=coreColor*core*1.65+tint*(inner*1.05*haze+halo*.27*haze);\n   // Smooth tone mapping retains saturated colour around the bright core.\n   beam*=strength;\n   rgb=(vec3(1.)-exp(-beam*1.35))*support*shaft;\n }else if(mode<4.5 && mode>3.5){\n   float width=max(.1,paint.a);\n   vec2 p=vec2((x-.5)*2.,local.y/width);\n   float r2=dot(p,p);\n   float r=sqrt(r2);\n   // Core is circular in normalized quad space; correct horizontal stretch.\n   float stretch=flow.w>0.?flow.w:1.;\n   vec2 cp=vec2(p.x*stretch,p.y);\n   float cr2=dot(cp,cp),cr=sqrt(cr2);\n   float hot=exp(-cr2*30.);\n   float bloom=exp(-cr*4.5)*.68+exp(-cr*1.8)*.22;\n   float streakWidth=max(.027,pix*1.2/width);\n   float streak=exp(-p.y*p.y/(streakWidth*streakWidth))*exp(-abs(p.x)*1.8);\n   float star=0.;\n   if(flow.y>=2.){\n     float a=abs(cp.x*.7071+cp.y*.7071);\n     float b=abs(cp.x*.7071-cp.y*.7071);\n     star=(exp(-a*a/ .0008)+exp(-b*b/.0008))*exp(-cr*5.)*.13;\n   }\n   float edge=(1.-smoothstep(.65,1.,abs(p.x)))*(1.-smoothstep(.65,1.,abs(p.y)));\n   vec3 flare=tint*(bloom+streak*.95+star)+vec3(1.,.97,.93)*(hot*1.8+streak*.65);\n   rgb=(vec3(1.)-exp(-flare*strength*1.35))*edge;\n   mask=1.-.88*inLane;\n }else{\n   float width=max(.1,paint.a);\n   vec2 p=vec2((x-.5)*2.,local.y/width);\n   float r2=dot(p,p);\n   float glow=exp(-r2*9.)*.45+exp(-r2*55.)*.85;\n   rgb=(vec3(1.)-exp(-(tint*glow+vec3(1.)*exp(-r2*90.)*.6)*strength));\n   rgb*=1.-smoothstep(.7,1.,r2);\n }\n color=vec4(rgb*mask,1.);\n}\n"));
      g.linkProgram(id);
      if(!g.getProgramParameter(id,g.LINK_STATUS))throw Error(g.getProgramInfoLog(id));
      this.prog={id};
      for(const name of ['size','pixels','flow','lanes','clouds'])this.prog[name]=g.getUniformLocation(id,name);
      this.buffer=g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
      g.bufferData(g.ARRAY_BUFFER,48*160,g.DYNAMIC_DRAW);
      this.vao=g.createVertexArray();
      g.bindVertexArray(this.vao);
      for(let i=0;i<3;i++){
        g.enableVertexAttribArray(i);
        g.vertexAttribPointer(i,4,g.FLOAT,false,48,16*i);
        g.vertexAttribDivisor(i,1);
      }
      this.noise=g.createTexture();
      g.bindTexture(g.TEXTURE_2D,this.noise);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.REPEAT);
      g.texImage2D(g.TEXTURE_2D,0,g.RG8,256,256,0,g.RG,g.UNSIGNED_BYTE,cloudMap());
      g.disable(g.DITHER);
      this.gl=g;this.width=0;
    }catch(error){console.warn('Laser fallback',error);this.gl=null;this.canvas.hidden=true}
  }
  draw(p,show,q,data,count,lw,lh,stretch){
    const g=this.gl,l=this.prog;
    if(!g){this.canvas.hidden=true;return false}
    const dpr=Math.max(1,typeof devicePixelRatio==='number'?devicePixelRatio:1);
    // Lower tiers limit pixel cost while retaining smooth, antialiased beams.
    const limits=[1,1.5,Infinity,Infinity];
    let ratio=Math.min(dpr,limits[q]);
    const maxPixels=[1600*1000,1920*1080,3840*2160,Infinity][q];
    ratio=Math.min(ratio,Math.sqrt(maxPixels/Math.max(1,p.w*p.h)));
    const pxAmt=Math.max(0,Math.min(1,(typeof H!=="undefined"&&H.pixelLook!=null?H.pixelLook:55)/100));
    if(pxAmt>0)ratio=Math.min(ratio,Math.max(.38,1-pxAmt*.48));
    const maxSize=this.maxSize||(this.maxSize=g.getParameter(g.MAX_RENDERBUFFER_SIZE)||4096);
    ratio=Math.min(ratio,maxSize/Math.max(1,p.w),maxSize/Math.max(1,p.h));
    const w=Math.max(1,Math.round(p.w*ratio)),h=Math.max(1,Math.round(p.h*ratio));
    if(w!==this.width||h!==this.height){
      this.canvas.width=this.width=w;this.canvas.height=this.height=h;
    }
    this.canvas.hidden=false;
    g.bindFramebuffer(g.FRAMEBUFFER,null);
    g.viewport(0,0,w,h);
    g.useProgram(l.id);
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D,this.noise);
    g.uniform1i(l.clouds,0);
    // Geometry is expressed in the atmosphere layer's logical pixel units.
    g.uniform2f(l.size,lw,lh);
    g.uniform2f(l.pixels,w,h);
    const reduced=typeof H!=='undefined'&&H.reduce;
    g.uniform4f(l.flow,show.time*(reduced?.35:1),q,reduced?1:0,stretch);
    const top=p.width*(p.tall?.275:.302)*.5/Math.max(1,p.w);
    const bottom=p.width*.5/Math.max(1,p.w);
    g.uniform4f(l.lanes,p.start/p.h,p.strike/p.h,top,bottom);
    g.clearColor(0,0,0,1);
    g.clear(g.COLOR_BUFFER_BIT);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    g.bindVertexArray(this.vao);
    g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
    if(count){
      g.bufferSubData(g.ARRAY_BUFFER,0,data,0,count*12);
      g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,count);
    }
    return true;
  }
}

class Atmosphere {
  constructor(canvas){
    this.canvas=canvas;
    this.data=new Float32Array(12*160);
    const laserCanvas=typeof document!=='undefined'?document.getElementById('lasers'):null;
    if(laserCanvas){
      this.lasers=new LaserLayer(laserCanvas);
      this.laserData=new Float32Array(12*160);
      this.baseData=new Float32Array(12*160);
    }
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
      }`,"#version 300 es\nprecision highp float;\nuniform sampler2D clouds;\nuniform vec4 flow; // seconds, aspect, detail, haze\nuniform vec3 jet; // beat age, pressure, second bank\nin vec2 uv;\nout vec4 density;\nfloat plume(vec2 p,float age,float side,float noise){\n float rise=.79-p.y;\n float head=.53*(1.-exp(-age*1.85));\n float spread=.016+.13*max(0.,rise)+.011*age;\n float dx=abs(p.x)-side+.055*rise+spread*(noise-.5)*1.8;\n float column=1.-smoothstep(.06,1.3,abs(dx)/spread);\n return column*smoothstep(-.01,.07,rise)*(1.-smoothstep(head-.07,head+.13,rise))\n   *smoothstep(-.12,.06,rise-max(0.,age-1.6)*.17)*(1.-smoothstep(2.,5.,age));\n}\nvoid main(){\n float t=flow.x;\n vec2 p=vec2(uv.x-.5,1.-uv.y);\n vec2 q=p*vec2(flow.y,1.);\n vec2 curl=texture(clouds,q*.43+vec2(t*.012,-t*.008)).rg-.5;\n vec2 adv=q+curl*.32;\n float farFog=texture(clouds,adv*.66-vec2(t*.016,0.)).r;\n float nearFog=texture(clouds,adv*1.25+vec2(t*.029,t*.014)).g;\n float f=mix(farFog,nearFog,.43);\n if(flow.z>=2.)f+=.24*(texture(clouds,adv*2.7+t*.021).r-.5);\n float steam=0.;\n if(jet.x>=0.&&jet.x<5.){\n   vec2 drift=q+vec2(.02*t,jet.x*.125);\n   float eddy=texture(clouds,drift*1.45+curl*.34).g;\n   float fine=texture(clouds,drift*3.1+eddy*.14).r;\n   steam=plume(p,jet.x,.316,eddy)+jet.z*plume(p,max(0.,jet.x-.63),.18,fine);\n   float detail=flow.z>=2.?texture(clouds,drift*6.8+curl*.52).g:.5;\n   steam*=jet.y*smoothstep(.22,.71,.55*eddy+.32*fine+.13*detail);\n }\n density=vec4(smoothstep(.12,.85,f)*flow.w,steam,nearFog,1.);\n}\n",'flow jet');
      this.beams=program("#version 300 es\nlayout(location=0) in vec4 ends;\nlayout(location=1) in vec4 profile; // radii in pixels, type, strength\nlayout(location=2) in vec4 tint;\nuniform vec2 size;\nout vec2 uv;\nout vec2 local;\nflat out vec4 paint;\nflat out float mode;\nvoid main(){\n float along=float(gl_VertexID/2);\n float edge=float(gl_VertexID%2)*2.-1.;\n vec2 axis=(ends.zw-ends.xy)*size;\n vec2 normal=vec2(-axis.y,axis.x)/max(.001,length(axis));\n float width=mix(profile.x,profile.y,along);\n vec2 xy=mix(ends.xy,ends.zw,along)+normal*edge*width/size;\n uv=vec2(xy.x,1.-xy.y);\n local=vec2(along,edge*width);\n paint=vec4(tint.rgb*profile.w,tint.a);\n mode=profile.z;\n gl_Position=vec4(uv*2.-1.,0.,1.);\n}\n","#version 300 es\nprecision highp float;\nuniform sampler2D haze;\nuniform vec4 pulse; // room, kick, sub, transient\nuniform vec2 size;\nin vec2 uv;\nin vec2 local;\nflat in vec4 paint;\nflat in float mode;\nout vec4 color;\n\nfloat bayer4(ivec2 p){\n int i=(p.x&3)+((p.y&3)<<2);\n const float m[16]=float[16](\n  0.,8.,2.,10.,\n  12.,4.,14.,6.,\n  3.,11.,1.,9.,\n  15.,7.,13.,5.\n );\n return (m[i]+.5)/16.-.5;\n}\n\nvoid main(){\n // Sample fog/haze from upper stage space; extend smoothly into lower club air.\n vec2 fuv=vec2(uv.x,clamp((uv.y-.28)/.72,.02,.98));\n vec3 fog=texture(haze,fuv).rgb;\n float x=local.x, d=abs(local.y);\n // Softly protect top HUD score bar and bottom pad edge while allowing full-club sweeps.\n float mask=smoothstep(.04,.16,uv.y)*(1.-smoothstep(.93,1.,uv.y));\n float wide=smoothstep(1.9,3.4,size.x/size.y);\n float corner=smoothstep(.24,.45,abs(uv.x-.5));\n mask*=1.-wide*(.45+.35*corner)*smoothstep(.76,.94,uv.y);\n\n vec3 rgb=vec3(0.);\n if(mode<.5){\n   // Ambient volumetric club haze + CO2 cryo plume scatter\n   float stageBand=smoothstep(.22,.46,uv.y)*(1.-smoothstep(.88,1.,uv.y));\n   float glow=1.-smoothstep(.04,.58,abs(uv.y-.62));\n   float sides=smoothstep(.08,.46,abs(uv.x-.5));\n   rgb=vec3(.86,.095,.055)*(.14+.62*glow)*fog.r*(.28+.46*pulse.x+.24*pulse.z)*stageBand;\n   rgb+=vec3(.92,.96,1.)*fog.g*(.52+.22*pulse.y+.24*pulse.w)*stageBand;\n   rgb+=vec3(.62,.03,.01)*sides*glow*(.08+.26*pulse.y)*stageBand;\n }else if(mode<1.5){\n   // Real-club sharp laser beam with visible smoke/haze scattering along the beam.\n   float width=max(.15,paint.a);\n   float beamR=d/(width*(.48+.72*x));\n   float razor=exp(-beamR*beamR*3.4);\n   float body=1.-smoothstep(.05,1.15,beamR);\n   float halo=1./(1.+beamR*beamR*.38);\n   // Visible haze/smoke pockets dancing along the laser shaft.\n   float smokeSpeck=.52+.95*fog.r+1.1*fog.g+.45*fog.b;\n   float shaftFade=(1.-smoothstep(.74,1.,x))*smoothstep(0.,.03,x);\n   vec3 hotCore=vec3(1.,.96,.92)*razor*1.15;\n   vec3 satBeam=paint.rgb*(.78*body+.46*halo+.16*exp(-beamR*.32))*smokeSpeck;\n   rgb=(satBeam+hotCore*(.42+.58*smokeSpeck))*shaftFade;\n }else if(mode<2.5){\n   // Moving-head volumetric spotlight cone cutting through club haze.\n   float width=max(.1,paint.a);\n   float r=d/(2.2+width*x);\n   float cone=(1.-smoothstep(.46,1.,r))*.54+.56*exp(-2.8*r*r);\n   float air=.34+1.35*fog.r+1.1*fog.g;\n   float fade=1.-smoothstep(.72,1.,x);\n   rgb=paint.rgb*cone*air*fade*(.24+.76/(1.+6.5*x));\n }else if(mode<3.5){\n   // Fixture emitter lens / strobe point source.\n   float width=max(.1,paint.a);\n   float r=length(vec2((x-.5)*2.,d/width));\n   rgb=paint.rgb*(exp(-r*3.2)*1.15+1.05*exp(-r*20.))*(1.+fog.r*.9);\n  }else if(mode>4.5){\n   float width=max(.1,paint.a);\n   float r=length(vec2((x-.5)*2.,d/width));\n   rgb=paint.rgb*exp(-r*r*9.);\n }else{\n   // Mode 4: Eye Glare \u2014 camera-facing laser lens flare, anamorphic streak & soft wash-out.\n   float width=max(.1,paint.a);\n   vec2 p=vec2((x-.5)*2.,local.y/width);\n   float r=length(p);\n   float hot=exp(-r*r*42.)*1.28;\n   float bloom=exp(-r*3.8)*.46+exp(-r*1.35)*.17;\n   // Sleek horizontal anamorphic streak (classic club camera / PS2 lens flare).\n   float anamorphic=exp(-abs(p.y)*24.)*exp(-abs(p.x)*1.35)*1.12;\n   // Crisp 6-point star diffraction rays.\n   float ang=atan(p.y,p.x);\n   float star=pow(max(0.,cos(ang*3.)),10.)*exp(-r*3.2)*.52;\n   // Mild momentary wash-out halo that stays gentle over the lower note highway.\n   float laneProtect=smoothstep(.16,.44,uv.y);\n   vec3 flareCol=paint.rgb*(bloom+anamorphic*.85+star)+vec3(1.,.97,.93)*(hot+anamorphic*.45);\n   rgb=flareCol*(.42+.58*laneProtect);\n   mask=1.;\n }\n\n vec3 outCol=rgb*mask;\n float lum=max(outCol.r,max(outCol.g,outCol.b));\n if(lum>.012&&!((mode>.5&&mode<1.5)||mode>3.5)){\n   float b=bayer4(ivec2(gl_FragCoord.xy));\n   outCol=max(vec3(0.),floor(outCol*26.+b+.5)/26.);\n }\n color=vec4(outCol,1.);\n}\n",'size pulse');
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
  add(x,y,z,w,r,s,type,power,green,blue,width){
    const a=this.data;
    if(this.count*12+12>a.length)return;
    let i=this.count++*12;
    a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=w;
    a[i++]=r;a[i++]=s;a[i++]=type;a[i++]=power;
    a[i++]=1;a[i++]=green;a[i++]=blue;a[i]=width;
  }
  lamp(x,y,r,p,g,b){
    this.add(x-r/this.width,y,x+r/this.width,y,r,r,3,p,g,b,r);
  }
  plot(show,d,q){
    const {sin,cos}=Math, {spin,power,pan,perfect,chain,burst,finale}=d;
    const pat=d.laserPattern??0, glare=d.glare??0;
    const h=this.height,w=this.width,unit=Math.max(.75,Math.min(w,h)/420);
    this.count=0;
    // Ambient volumetric fog bed
    this.add(0,.5,1,.5,h/2,h/2,0,1,0,0,1);
    const cold=show.track==='spectrum'||show.track==='tunnel';
    const energy=(power*(.92+.26*d.kick)+.4*burst+.22*(d.strobe??0))*(w>h*2?.82:1);
    const lock=perfect*ve((show.age-1.5)/1.5)*ve((7-show.age)/2);
    const rotation=spin+lock*sin(show.age*Math.PI/2)*1.25;

    // 1. Moving-head volumetric spotlights sweeping across the whole club (ceiling -> crowd -> booth)
    const spotPairs=Math.min(3,lightLevels[q][3]);
    for(let side=-1;side<=1;side+=2){
      for(let j=0;j<spotPairs;j++){
        const sx=.5+side*(.12+.105*j),sy=.095+j*.026;
        const sweepX=j===0?side*(.18+.28*sin(spin*.72+j)):side*(.34*cos(spin*.85+j*1.9)+.16*pan);
        const reachY=.72+.16*sin(spin*.55+j*1.3);
        const white=j===0||j===2;
        const intensity=energy*(.58+.3*cos(spin+j)+.32*d.clap+.28*(d.blinder??0));
        const radius=h*(.052+.028*d.melody);
        this.add(sx,sy,.5+sweepX,reachY,2,radius+2,2,intensity,white?.82:.095,white?.74:.042,radius);
        this.lamp(sx,sy,20*unit,intensity*1.65,.76,.62);
      }
    }

    const laserAmt=typeof H!=='undefined'?(H.fxLaserAmount??100)/100:1;
    const laserInt=typeof H!=='undefined'?(H.fxLaserIntensity??100)/100:1;
    const bloomMul=typeof H!=='undefined'?(H.fxBloom??100)/100:1;
    const oldPxLasers=!!(typeof H!=='undefined'&&H.oldPixelLasers);

    if(laserAmt>.01&&laserInt>.01&&oldPxLasers){
      // Authentic OLD pixel lasers (pre-PR#11 295bae0): 3 banks per side rendered directly on the low-res atmosphere canvas
      const perBank=Math.min(8,Math.max(2,Math.round(lightLevels[q][2]*.72*Math.min(1.6,laserAmt))));
      for(let side=-1;side<=1;side+=2){
        for(let bank=0;bank<3;bank++){
          const rear=bank===0,sideWall=bank===1,ceiling=bank===2;
          const gain=(rear?1:sideWall?R((power-.16)*1.55):(.45+.38*chain+.38*finale+.48*perfect))*Math.min(1.8,laserAmt);
          if(gain<.04)continue;
          const sx=.5+side*(rear?.115:ceiling?.285:.455);
          const sy=rear?.365:ceiling?.115:.305;
          const count=rear?perBank:Math.max(2,Math.ceil(perBank*.68));
          const phase=rotation*(pat===3?1.55:1)+bank*1.68;
          for(let j=0;j<count;j++){
            const v=count>1?j/(count-1):.5;
            const angle=phase+v*6.283;
            let tx,ty;
            if(pat===0){
              const fanX=(v-.5)*1.45+sin(phase*.65)*.28;
              const sheetY=.48+.36*sin(phase*.52+bank*.8)+.08*sin(v*6.28+phase);
              tx=.5+side*fanX*(rear?.72:.92);
              ty=rear?sheetY:.18+v*.72+.16*sin(phase);
            }else if(pat===1){
              const rad=(rear?.46:.56)+.14*sin(phase*.7);
              const rot=angle+side*.5;
              tx=.5+cos(rot)*rad*(sideWall?1.15:1);
              ty=.44+sin(rot)*rad*.78;
            }else if(pat===2){
              const sweep=sin(phase*1.15+v*2.1);
              tx=.5-side*(.22+.62*v)+sweep*.18;
              ty=.12+.78*(1-v)+.16*cos(phase*.9+v*3);
            }else{
              const fast=phase*1.35+v*3.14;
              tx=.5+side*(.08+.86*sin(fast*.62+bank));
              ty=.14+.80*(.5+.5*cos(fast*.58+v*2.2));
            }
            const hot=(.5+.5*cos(angle*2+phase))**3;
            const cyanTint=(cold||ceiling)&&j%3===0;
            const whiteAccent=(pat===3||perfect>.2)&&j%4===0;
            const core=unit*(.62+.42*hot+.2*burst);
            const intensity=gain*energy*(.46+.54*hot+.2*d.bass)*laserInt;
            const gr=whiteAccent?.86:cyanTint?.62:.085;
            const bl=whiteAccent?.82:cyanTint?.92:.035;
            this.add(sx,sy,tx,ty,core*5.8,core*9.8,1,intensity,gr,bl,core);
          }
          this.lamp(sx,sy,30*unit,energy*gain*1.35*laserInt,.22,.08);
          this.lamp(sx,sy,10*unit,energy*gain*2.1*laserInt,.92,.78);
        }
      }
    }else if(laserAmt>.01&&laserInt>.01){
    // 2. Sparse, choreographed club lasers. Most beams stay above the crowd or on the sides.
    // Extra beams fade between phrases; the full fan is reserved for short musical moments.
    const fan=d.laserFan??0;
    const presence=d.laserPresence??1;
    const accent=d.laserAccent??0;
    // Per side: rear beams, ceiling beams, additional rear beams during a fan.
    const [bR,bU,bE]=[[4,2,1],[4,2,1],[4,3,2],[5,3,2]][q];
    const rearCount=Math.max(1,Math.round(bR*Math.min(1.8,laserAmt))),upperCount=Math.max(1,Math.round(bU*Math.min(1.8,laserAmt))),extra=Math.round(bE*Math.min(1.8,laserAmt));
    const portrait=h>w;
    for(let side=-1;side<=1;side+=2){
      for(let bank=0;bank<2;bank++){
        const upper=bank===1;
        const bankGain=upper?(q===0&&fan<.015?accent*.8:Math.max(accent*.85,fan)):1;
        if(bankGain<.015)continue;
        const sx=.5+side*(upper?(portrait?.08:.06):(portrait?.18:.12));
        const sy=upper?.155:(portrait?.44:.45);
        const base=upper?upperCount:rearCount;
        const total=base+(upper?0:extra);
        for(let j=0;j<total;j++){
          const v=j<base?(base>1?j/(base-1):.5):(j-base+.5)/extra;
          let gain=bankGain*(j<base?1:fan);
          if(!upper&&j<base){
            // Quieter phrases remove alternating beams instead of dimming the whole show.
            gain*=j%2===1?R((presence-.45)/.55):.75+.25*presence;
          }
          if(gain<.015)continue;
          const phase=rotation*.55+bank*1.3;
          const sweep=sin(phase)*.045;
          let tx,ty;
          if(!upper){
            // Rear projectors send long, narrow fans upward into the club haze.
            let outward=.02+v*.48+sweep;
            ty=-.08;
            if(pat===0){
              outward=-.01+v*.56+sweep;
            }else if(pat===1){
              outward=.04+v*(.26+.12*(.5+.5*sin(phase*.8)))+sweep*.6;
            }else if(pat===2){
              // Scan toward the side walls, above the note highway.
              tx=.5+side*.64;
              ty=-.12+v*.48+sin(phase)*.06;
            }else if(pat===3){
              outward=-.015+v*.55+sin(phase*1.3+v*1.4)*.045;
            }
            if(pat!==2)tx=.5+side*outward;
          }else{
            // High fixtures spread long beams outward across the upper club.
            tx=.5+side*.68;
            ty=.20+v*.31+sin(phase*.8+bank)*.055;
          }
          const shimmer=.90+.10*sin(rotation*.7+j*1.7+bank);
          const cyanTint=(cold||upper)&&j%2===0;
          const gr=cyanTint?.62:.075;
          const bl=cyanTint?.92:.025;
          const core=Math.max(.65,Math.min(w,h)/420)*(.90+.12*fan)*(portrait?.9:1);
          const intensity=gain*energy*(.88+.12*d.bass)*shimmer*(upper?.88:1)*laserInt;
          this.add(sx,sy,tx,ty,core*10,core*13,1,intensity,gr,bl,core);
        }
        this.add(sx-9*unit/w,sy,sx+9*unit/w,sy,9*unit,9*unit,5,energy*bankGain*.85*laserInt,.28,.16,9*unit);
      }
    }

    }
    // 3. Occasional eye glare (scaled by Bloom & Laser Amount sliders).
    const eyeGlare=glare*bloomMul*Math.min(1.8,laserAmt);
    if(eyeGlare>.02){
      const gx=d.glareX??.5,gy=d.glareY??.35;
      const esx=gx<.5?.21:.79,esy=.115;
      const core=Math.max(.65,Math.min(w,h)/420)*.85;
      this.add(esx,esy,gx,gy,core*10,core*13,1,eyeGlare*1.15,.88,.76,core);
      const fr=Math.min(w,h)*(.19+.15*glare);
      const fw=Math.min(.96,(fr*3.1)/Math.max(1,w));
      this.add(gx-fw*.5,gy,gx+fw*.5,gy,fr,fr,4,eyeGlare*.98,.38,.24,fr);
      this.glareStretch=(fw*w)/(2*fr);
    }
  }
  draw(p,show,q){
    const g=this.gl,d=show.director;
    if(!g)return false;
    const [cap,scale]=lightLevels[q],ratio=Math.min(1,cap/p.w,520/p.h);
    const w=Math.max(1,Math.round(p.w*ratio)),h=Math.max(1,Math.round(p.h*ratio));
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
    let data=this.data,count=this.count;
    const separate=!!this.lasers?.gl&&!(typeof H!=='undefined'&&H.oldPixelLasers);
    if(separate){
      const laserData=this.laserData,baseData=this.baseData;
      let ln=0,bn=0;
      for(let i=0;i<this.count;i++){
        const k=i*12,type=this.data[k+6];
        if(type===1||type===4||type===5){
          for(let j=0;j<12;j++)laserData[ln*12+j]=this.data[k+j];
          ln++;
        }else{
          for(let j=0;j<12;j++)baseData[bn*12+j]=this.data[k+j];
          bn++;
        }
      }
      if(this.lasers.draw(p,show,q,laserData,ln,w,h,this.glareStretch??1)){
        data=baseData;count=bn;
      }
    }else if(this.lasers?.canvas){
      this.lasers.canvas.hidden=true;
    }
    g.bindFramebuffer(g.FRAMEBUFFER,null);
    g.viewport(0,0,w,h);g.useProgram(l.id);
    g.bindTexture(g.TEXTURE_2D,this.map);
    g.uniform2f(l.size,w,h);
    g.uniform4f(l.pulse,d.power,d.kick,d.sub,d.burst);
    g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    g.bindVertexArray(this.vao);
    g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
    g.bufferSubData(g.ARRAY_BUFFER,0,data,0,count*12);
    g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,count);
    return true;
  }
}

class Reflections {
  constructor(canvas){
    this.canvas=canvas;
    this.src=document.createElement('canvas');
    this.src.width=256;this.src.height=128;
    this.ctx=this.src.getContext('2d');
    this.width=this.height=0;this.level=-1;
    if(!canvas)return;
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.gl=null});
    canvas.addEventListener('webglcontextrestored',()=>this.init());
    this.init();
  }
  init(){
    try{
      const g=this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
      if(!g)return;
      const id=g.createProgram();
      g.attachShader(id,Ns(g,g.VERTEX_SHADER,`#version 300 es
      out vec2 uv;
      void main(){
        uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
        gl_Position=vec4(uv*2.-1.,0.,1.);
      }`));
      g.attachShader(id,Ns(g,g.FRAGMENT_SHADER,"#version 300 es\nprecision highp float;\nuniform sampler2D sceneTex;\nuniform vec4 geo;   // horizonY, boothTopY, aspect, time\nuniform vec4 show;  // power, kick, pan, reflection\nuniform vec4 fx;    // impact, flashes, quality, reduce\nuniform vec4 lanes; // pad0, pad1, pad2, pad3\nin vec2 uv;\nout vec4 color;\n\nfloat bayer4(ivec2 p){\n int i=(p.x&3)+((p.y&3)<<2);\n const float m[16]=float[16](\n  0.,8.,2.,10.,\n  12.,4.,14.,6.,\n  3.,11.,1.,9.,\n  15.,7.,13.,5.\n );\n return (m[i]+.5)/16.-.5;\n}\n\nvoid main(){\n float sy=1.-uv.y; // 0 = top, 1 = bottom\n float horizon=geo.x;\n float boothTop=geo.y;\n if(sy<boothTop-.05){\n   color=vec4(0.);\n   return;\n }\n float edgeFade=smoothstep(boothTop-.04,boothTop+.045,sy);\n float t=clamp((sy-boothTop)/max(.06,1.-boothTop),0.,1.);\n\n // Perspective-stretched planar reflection with subtle glossy floor micro-ripples.\n float anim=fx.w>.5?0.:geo.w;\n float ripple=(sin(sy*135.+anim*2.1)*.0028+sin(uv.x*88.-sy*54.+anim*1.4)*.0019)*(.35+.65*t);\n float sx=.5+(uv.x-.5)/mix(.76,1.22,t)+ripple+show.z*.028*(.25+t);\n float ry=clamp(1.-pow(t,.76)*.92,.02,.98);\n\n // Anisotropic vertical streak blur: taps scale with quality tier (0..3).\n int halfTaps=fx.z>=2.5?4:(fx.z>=1.5?3:(fx.z>=.5?2:1));\n float streakSpread=(.028+.052*t)*(1.+.25*show.y);\n vec3 refl=vec3(0.);\n float wsum=0.;\n for(int i=-4;i<=4;i++){\n   if(abs(i)>halfTaps)continue;\n   float fi=float(i)/max(1.,float(halfTaps));\n   float w=exp(-fi*fi*1.85);\n   vec2 suv=vec2(clamp(sx+fi*.009*t,.01,.99),clamp(ry+fi*streakSpread,.01,.99));\n   refl+=texture(sceneTex,suv).rgb*w;\n   wsum+=w;\n }\n refl/=max(.001,wsum);\n\n // Boost bright stage lights into chunky PS2 glossy light streaks.\n vec3 hot=max(vec3(0.),refl-.16)*1.75;\n refl=refl*.88+hot;\n\n // Fresnel reflectivity: stronger at grazing horizon & glossy outer deck wings,\n // gently tempered in the center lane zone so notes stay razor-sharp.\n float dx=abs(uv.x-.5);\n float wing=smoothstep(.14,.42,dx);\n float fresnel=mix(.86,.44,pow(t,.58))*(.76+.52*wing);\n float drive=(.52+.52*show.x+.38*show.w+.28*show.y+.36*fx.x)*(.55+.45*fx.y);\n vec3 outCol=refl*fresnel*drive;\n\n // Specular highlights across left/right DJ decks, platters, and booth front lip.\n float deckBand=exp(-pow((t-.46)/.28,2.))*smoothstep(.16,.34,dx)*(1.-smoothstep(.46,.53,dx));\n float sweepL=exp(-pow((uv.x-(.16+show.z*.085))/.075,2.));\n float sweepR=exp(-pow((uv.x-(.84+show.z*.085))/.075,2.));\n float platterSpec=(sweepL+sweepR)*deckBand*(.42+.58*show.x+.65*fx.x)*(.45+.55*fx.y);\n outCol+=vec3(1.,.78,.66)*platterSpec*.62+vec3(1.,.24,.13)*deckBand*(.18+.28*show.x);\n\n // Metallic booth horizon lip light bleed (catches crowd & stage rim light).\n float lip=exp(-pow((sy-boothTop)/.022,2.));\n float lipSweep=.55+.45*cos((uv.x-.5)*6.283-show.z*2.6);\n outCol+=vec3(1.,.54,.40)*lip*lipSweep*(.32+.44*show.x+.36*fx.x)*(.5+.5*fx.y);\n\n // Glossy light bleed from active pad hits radiating onto the booth surface.\n float padY=exp(-pow((t-.84)/.18,2.));\n float p0=lanes.x*exp(-pow((uv.x-.27)/.11,2.));\n float p1=lanes.y*exp(-pow((uv.x-.42)/.11,2.));\n float p2=lanes.z*exp(-pow((uv.x-.58)/.11,2.));\n float p3=lanes.w*exp(-pow((uv.x-.73)/.11,2.));\n float padGlow=(p0+p1+p2+p3)*padY;\n outCol+=vec3(1.,.26,.16)*padGlow*.52+vec3(1.,.82,.68)*padGlow*.22;\n\n // Subtle brushed-surface micro-sheen along the horizontal booth edge.\n float brush=.92+.08*sin(uv.x*260.+sy*28.);\n outCol*=edgeFade*brush;\n\n // PS2 4x4 Bayer ordered dithering + quantization (keep near-zero black clean).\n float lum=max(outCol.r,max(outCol.g,outCol.b));\n if(lum>.01){\n   float b=bayer4(ivec2(gl_FragCoord.xy));\n   outCol=max(vec3(0.),floor(outCol*20.+b+.5)/20.);\n }\n color=vec4(outCol,1.);\n}\n"));
      g.linkProgram(id);
      if(!g.getProgramParameter(id,g.LINK_STATUS))throw Error(g.getProgramInfoLog(id));
      this.prog={
        id,
        sceneTex:g.getUniformLocation(id,'sceneTex'),
        geo:g.getUniformLocation(id,'geo'),
        show:g.getUniformLocation(id,'show'),
        fx:g.getUniformLocation(id,'fx'),
        lanes:g.getUniformLocation(id,'lanes')
      };
      this.tex=g.createTexture();
      g.bindTexture(g.TEXTURE_2D,this.tex);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,128,0,g.RGBA,g.UNSIGNED_BYTE,null);
      this.gl=g;
    }catch(e){
      console.warn('Reflect',e.message);this.gl=null;
    }
  }
  draw(p,show,rig,atmo,fans,pyro,glow,q,reduce,flashes){
    const g=this.gl;
    if(!g||!show)return false;
    const caps=[260,340,420,520];
    const ratio=Math.min(1,caps[q]/p.w,320/p.h);
    const w=Math.max(1,Math.round(p.w*ratio)),h=Math.max(1,Math.round(p.h*ratio));
    if(w!==this.width||h!==this.height||q!==this.level){
      this.canvas.width=this.width=w;this.canvas.height=this.height=h;this.level=q;
    }
    const c=this.ctx;
    c.globalCompositeOperation='source-over';
    c.fillStyle='#060204';
    c.fillRect(0,0,256,128);
    if(rig&&rig.width&&rig.height)c.drawImage(rig,0,0,256,128);
    const laserCanvas=atmo&&typeof document!=='undefined'?document.getElementById('lasers'):null;
    if(laserCanvas&&!laserCanvas.hidden&&laserCanvas.width&&laserCanvas.height){
      c.globalCompositeOperation='lighter';
      c.drawImage(laserCanvas,0,0,laserCanvas.width,laserCanvas.height*.66,0,0,256,128);
    }
    if(atmo&&!atmo.hidden&&atmo.width&&atmo.height){
      c.globalCompositeOperation='lighter';
      c.drawImage(atmo,0,0,atmo.width,atmo.height*.66,0,0,256,128);
    }
    if(fans&&!fans.hidden&&fans.width&&fans.height){
      c.globalCompositeOperation='source-over';
      c.globalAlpha=.85;
      c.drawImage(fans,0,46,256,82);
      c.globalAlpha=1;
    }
    if(pyro&&!pyro.hidden&&pyro.width&&pyro.height){
      c.globalCompositeOperation='lighter';
      c.drawImage(pyro,0,0,pyro.width,pyro.height*.66,0,0,256,128);
    }
    g.viewport(0,0,w,h);
    g.useProgram(this.prog.id);
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D,this.tex);
    g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,this.src);
    g.uniform1i(this.prog.sceneTex,0);
    const horizon=p.start/p.h;
    const boothTop=p.tall?.585:.565;
    const d=show.director,a=show.audio;
    g.uniform4f(this.prog.geo,horizon,boothTop,p.w/p.h,show.time);
    g.uniform4f(this.prog.show,d.power,Math.max(show.kick,d.kick),a.pan,d.reflection);
    g.uniform4f(this.prog.fx,show.impact,flashes,q,reduce?1:0);
    g.uniform4f(this.prog.lanes,glow[0]||0,glow[1]||0,glow[2]||0,glow[3]||0);
    g.drawArrays(g.TRIANGLES,0,3);
    return true;
  }
}

class FilmGrain {
  constructor(canvas){
    this.canvas=canvas;
    this.ctx=canvas?.getContext('2d',{alpha:true});
    this.seed=0x9e3779b9;
    this.last=-1e3;
    this.staticDone=false;
    this.w=0;this.h=0;
  }
  resize(w,h,tall){
    if(!this.ctx)return;
    const gw=tall?144:256,gh=tall?288:144;
    if(gw===this.w&&gh===this.h)return;
    this.w=gw;this.h=gh;
    this.canvas.width=gw;this.canvas.height=gh;
    this.img=this.ctx.createImageData(gw,gh);
    this.buf=new Uint32Array(this.img.data.buffer);
    this.staticDone=false;
  }
  draw(now,level,reduce,q){
    if(!this.ctx||!this.buf)return;
    if(!level){
      this.canvas.hidden=true;
      return;
    }
    this.canvas.hidden=false;
    const opacities=[0,.075,.14,.21];
    const baseOp=opacities[level]??.14;
    const scale=(reduce?.58:1)*(q===0?.65:1);
    this.canvas.style.opacity=(baseOp*scale).toFixed(3);
    if((reduce||q===0)&&this.staticDone)return;
    if(now-this.last<42)return; // ~24fps classic film grain cadence
    this.last=now;
    let s=this.seed;
    const b=this.buf,len=b.length;
    for(let i=0;i<len;i++){
      s^=s<<13;s^=s>>>17;s^=s<<5;
      const v=(s>>>24);
      // Slight warm PS2/film tint (R slightly warmer than B), full alpha (opacity controlled by CSS)
      const r=v>248?255:v+7;
      const g=v;
      const bl=v<10?0:v-10;
      b[i]=(255<<24)|(bl<<16)|(g<<8)|r;
    }
    this.seed=s||1;
    this.ctx.putImageData(this.img,0,0);
    this.staticDone=true;
  }
}


class PyroShow {
  constructor(canvas){
    this.canvas=canvas;
    this.ctx=canvas?.getContext('2d');
    this.w=0;this.h=0;
  }
  resize(w,h,tall,low,px=0){
    if(!this.ctx)return;
    const scale=(low?.32:.42)*(1-px*.34);
    const pw=Math.max(140,Math.round(Math.min(tall?280:460,w*scale)));
    const ph=Math.max(120,Math.round(pw*(h/Math.max(1,w))));
    this.ctx.imageSmoothingEnabled=px<.15;
    if(pw===this.w&&ph===this.h)return;
    this.w=pw;this.h=ph;
    this.canvas.width=pw;this.canvas.height=ph;
    this.ctx.imageSmoothingEnabled=px<.15;
  }
  flameColumn(c,x,baseY,height,width,t,seed,intensity){
    // Flame jet: narrow licking tongues with a ragged, wavering edge,
    // deep red outer flame, orange body, yellow-white core, rising embers.
    const flick=.88+.12*Math.sin(t*13+seed*2.3)*Math.sin(t*7.1+seed);
    const H0=height*1.55*flick;
    const W=width*.46;
    const tongue=(ox,hs,ws,lean,alpha,kind)=>{
      const steps=22;
      const left=[],right=[];
      const hh=H0*hs;
      for(let i=0;i<=steps;i++){
        const f=i/steps;
        const sway=Math.sin(t*7.6-f*6.2+seed*2.7+ox*3)*.6+Math.sin(t*4.1-f*11.3+seed*1.3)*.4;
        const cx=x+ox*W+lean*W*f*f+sway*W*(.05+1.55*f*f);
        // narrow nozzle, belly in the lower third, long ragged taper to a point
        const belly=Math.sin(Math.min(1,.12+f*.9)*Math.PI*.78);
        const taper=Math.pow(1-f,.72);
        const rag=1-(.22+.28*f)*(.5+.5*Math.sin(t*9.4-f*16+seed*3.1+ox*5))*(.4+.6*f);
        const half=W*ws*Math.max(.02,belly*taper*1.55)*rag+.15;
        left.push([cx-half,baseY-hh*f]);
        right.push([cx+half,baseY-hh*f]);
      }
      c.beginPath();
      c.moveTo(left[0][0],baseY+W*.15);
      for(const p of left)c.lineTo(p[0],p[1]);
      for(let i=right.length-1;i>=0;i--)c.lineTo(right[i][0],right[i][1]);
      c.closePath();
      const g=c.createLinearGradient(0,baseY,0,baseY-hh);
      if(kind===2){
        g.addColorStop(0,'rgba(255,255,240,'+(alpha*intensity).toFixed(3)+')');
        g.addColorStop(.5,'rgba(255,226,110,'+(alpha*intensity*.9).toFixed(3)+')');
        g.addColorStop(1,'rgba(255,150,30,0)');
      }else if(kind===1){
        g.addColorStop(0,'rgba(255,214,90,'+(alpha*intensity).toFixed(3)+')');
        g.addColorStop(.45,'rgba(255,118,18,'+(alpha*intensity*.9).toFixed(3)+')');
        g.addColorStop(.82,'rgba(220,40,4,'+(alpha*intensity*.45).toFixed(3)+')');
        g.addColorStop(1,'rgba(140,12,2,0)');
      }else{
        g.addColorStop(0,'rgba(255,96,20,'+(alpha*intensity*.8).toFixed(3)+')');
        g.addColorStop(.5,'rgba(206,30,4,'+(alpha*intensity*.62).toFixed(3)+')');
        g.addColorStop(.86,'rgba(120,8,2,'+(alpha*intensity*.28).toFixed(3)+')');
        g.addColorStop(1,'rgba(60,3,1,0)');
      }
      c.fillStyle=g;
      c.fill();
    };
    c.save();
    // detached licking tips that break away from the main body
    const tipShift=Math.sin(t*5.3+seed)*W*.9;
    tongue(-.7,.62,.55,-1.35,.8,0);
    tongue(.72,.68,.55,1.4,.8,0);
    tongue(.15*Math.sin(t*3.7+seed),1,1,.25*Math.sin(t*2.9+seed),.95,0);
    tongue(-.05,.84,.72,-.2,.95,1);
    tongue(.08+.1*Math.sin(t*6+seed),.7,.5,.35,.9,1);
    tongue(tipShift/W*.15,.46,.48,tipShift/Math.max(.001,W)*.2,1,2);
    for(let e=0;e<8;e++){
      const life=((t*1.5+seed*.7+e*.125)%1);
      const ex=x+Math.sin(t*4.2+e*4.3+seed)*W*(.4+life*1.8);
      const ey=baseY-H0*(.7+life*.55);
      c.fillStyle=life<.35?'#fff1a8':'#ff7a22';
      c.globalAlpha=R((1-life)*intensity*.9);
      const sz=life<.35?2:1.2;
      c.fillRect(ex,ey,sz,sz);
    }
    c.globalAlpha=1;
    c.restore();
  }
  draw(p,show,q,reduce,flashes=1){
    const c=this.ctx;
    if(!c||!this.w||!this.h)return;
    c.clearRect(0,0,this.w,this.h);
    if(!show||!show.director)return;
    const d=show.director,t=show.time,w=this.w,h=this.h;
    const baseY=h*(p.tall?.605:.585);
    c.save();
    c.globalCompositeOperation='lighter';

    const flameMul=typeof H!=='undefined'?(H.fxFlames??100)/100:1;
    // 0. Crowd Flames — vivid flickering flame pillars rising among the crowd silhouettes
    if(flameMul>.01){
      const bassKick=flashes>0?Math.max(show.kick||0,show.bass||0,d.kick||0)*flashes:0;
      const crowdFire=R(Math.max(d.pyro*1.05,d.power*.72+show.heat*.38+bassKick*.42,.34)*(reduce?.45:1)*flameMul);
      if(crowdFire>.12){
        const pockets=p.tall
          ?[[.21,.465,1.0],[.31,.485,.82],[.69,.485,.82],[.79,.465,1.0]]
          :(q>=2?[[.18,.46,1.0],[.29,.48,.84],[.38,.495,.68],[.62,.495,.68],[.71,.48,.84],[.82,.46,1.0]]
                :[[.20,.46,.95],[.32,.485,.78],[.68,.485,.78],[.80,.46,.95]]);
        const animT=reduce?t*.38:t;
        for(let i=0;i<pockets.length;i++){
          const[px,py,scale]=pockets[i];
          const fx=w*px,fy=h*py;
          const wave=.74+.26*Math.sin(animT*(6.2+i*.8)+i*2.1);
          const intensity=R(crowdFire*scale*(.74+.26*wave));
          if(intensity<.1)continue;
          const fh=h*(p.tall?.20:.22)*scale*(.62+.52*intensity+.24*bassKick);
          const fw=w*(p.tall?.070:.046)*scale*(.85+.22*wave);
          // Warm fire glow illuminating nearby crowd silhouettes
          const gr=fw*5.2;
          const ug=c.createRadialGradient(fx,fy-fh*.05,0,fx,fy-fh*.05,gr);
          ug.addColorStop(0,'rgba(255,150,46,'+(intensity*.42).toFixed(3)+')');
          ug.addColorStop(.45,'rgba(255,78,16,'+(intensity*.22).toFixed(3)+')');
          ug.addColorStop(1,'rgba(180,14,4,0)');
          c.fillStyle=ug;
          c.fillRect(fx-gr,fy-fh*.18-gr,gr*2,gr*2);
          this.flameColumn(c,fx,fy,fh,fw,animT,i*2.37+7.1,intensity*.95);
        }
      }
    }

    // 1. Stage Flame Jets / Tall Pyro Columns & Flame Bursts
    if(d.pyro*flameMul>.04){
      const isBurst=d.pyroType===1;
      const nozzles=p.tall?[.12,.33,.67,.88]:(q>=2?[.08,.22,.37,.63,.78,.92]:[.14,.34,.66,.86]);
      for(let i=0;i<nozzles.length;i++){
        const nx=w*nozzles[i];
        const side=Math.abs(nozzles[i]-.5)>.3;
        const pulse=.75+.25*Math.sin(t*9+i*1.7);
        const colH=h*(isBurst?(.18+.12*pulse):(.29+.17*pulse))*d.pyro*(side?1.15:.92);
        const colW=w*(isBurst?.046:.026)*(.85+.22*d.pyro);
        this.flameColumn(c,nx,baseY,colH*Math.min(1.45,flameMul),colW*Math.min(1.3,Math.sqrt(flameMul)),reduce?t*.35:t,i+1,R(d.pyro*flameMul)*(isBurst?.95:.88));
        // Warm glow pool on the crowd behind the booth
        const glow=c.createRadialGradient(nx,baseY,0,nx,baseY,colW*3.2);
        glow.addColorStop(0,'rgba(255,140,34,'+(d.pyro*.42).toFixed(3)+')');
        glow.addColorStop(1,'rgba(255,30,0,0)');
        c.fillStyle=glow;
        c.fillRect(nx-colW*3.2,baseY-colW*3.2,colW*6.4,colW*6.4);
      }
    }

    // 2. CO2 Cryo Jets (high-pressure cool white-cyan steam plumes)
    if(d.cryo>.05&&q>=1){
      const jets=p.tall?[.24,.76]:[.18,.42,.58,.82];
      for(let i=0;i<jets.length;i++){
        const jx=w*jets[i];
        const jh=h*(.22+.14*d.cryo);
        const jw=w*.038;
        for(let k=0;k<6;k++){
          const f=k/6;
          const drift=Math.sin(t*11+i*2.4+f*4)*jw*(.25+f*.8);
          const cy=baseY-jh*f;
          const r=jw*(.55+f*1.35);
          const g=c.createRadialGradient(jx+drift,cy,0,jx+drift,cy,r);
          g.addColorStop(0,'rgba(218,244,255,'+(d.cryo*(.42-f*.28)).toFixed(3)+')');
          g.addColorStop(.55,'rgba(145,212,255,'+(d.cryo*(.24-f*.18)).toFixed(3)+')');
          g.addColorStop(1,'rgba(110,180,255,0)');
          c.fillStyle=g;
          c.fillRect(jx+drift-r,cy-r,r*2,r*2);
        }
      }
    }

    // 3. Spark Fountains / Cold Pyro Gerbs (cascading golden-white ballistic sparks)
    if(d.sparks>.05){
      const fountains=p.tall?[.18,.82]:[.15,.35,.65,.85];
      const perFountain=q>=3?22:q>=2?16:q>=1?10:6;
      const animT=reduce?t*.35:t;
      for(let f=0;f<fountains.length;f++){
        const fx=w*fountains[f];
        // Bright nozzle core
        const ng=c.createRadialGradient(fx,baseY,0,fx,baseY,w*.045);
        ng.addColorStop(0,'rgba(255,248,210,'+(d.sparks*.75).toFixed(3)+')');
        ng.addColorStop(1,'rgba(255,160,40,0)');
        c.fillStyle=ng;
        c.fillRect(fx-w*.045,baseY-w*.045,w*.09,w*.09);
        for(let i=0;i<perFountain;i++){
          const seed=f*37+i*13.7;
          const life=(animT*(1.15+(i%5)*.18)+seed*.13)%1;
          const spread=(Math.sin(seed*9.3)*w*.075);
          const vx=spread;
          const vy=-h*(.26+(i%4)*.055)*d.sparks;
          const grav=h*.46;
          const sx=fx+vx*life;
          const sy=baseY+vy*life+.5*grav*life*life;
          const px=fx+vx*Math.max(0,life-.045);
          const py=baseY+vy*Math.max(0,life-.045)+.5*grav*Math.max(0,life-.045)**2;
          c.strokeStyle=life<.4?'#fff9d6':'#ffb444';
          c.globalAlpha=R((1-life)*d.sparks*.95);
          c.lineWidth=life<.35?1.8:1.1;
          c.beginPath();c.moveTo(px,py);c.lineTo(sx,sy);c.stroke();
        }
      }
      c.globalAlpha=1;
    }

    c.restore();
  }
}

var xa="#version 300 es\nlayout(location=0) in vec3 p;\nlayout(location=1) in vec3 normal;\nlayout(location=2) in vec3 x;\nlayout(location=3) in vec3 y;\nlayout(location=4) in vec3 z;\nlayout(location=5) in vec4 pos;\nuniform vec2 size;\nuniform vec2 surge;\nuniform float snap;\nout vec3 N;\nout vec3 V;\nout float kind;\nout float trail;\nvoid main(){\n vec3 m=pos.xyz+x*p.x+y*p.y+z*p.z;\n float lens=1000./(1000.-m.z);\n V=m;\n kind=pos.w;\n vec2 view=m.xy-vec2(size.x*.5,0.);\n // The first row moves past the lens faster than the dancers behind it.\n view.x+=surge.x*(m.z+28.)*.09;\n view*=lens;\n // Roll the projection off near the top edge of the fisheye in portrait.\n float cap=size.y*.78;\n float over=max(0.,view.y-cap);\n view.y=min(view.y,cap)+over/(1.+over/(size.y*.57));\n vec4 clip=vec4(view*2./size+vec2(0.,-1.),-m.z/230.,1.);\n // Subtle PS2-era subpixel vertex snapping when motion is enabled.\n if(snap>.5){\n  vec2 grid=vec2(210.,120.);\n  clip.xy=floor(clip.xy*grid+.5)/grid;\n }\n gl_Position=clip;\n float radius=abs(view.x)/size.x*.44+clamp((72.-m.z)*.006,0.,.66);\n trail=surge.y>0.?1.-smoothstep(.02,.23,abs(radius-surge.y)):0.;\n N=normalize(mat3(x/dot(x,x),y/dot(y,y),z/dot(z,z))*normal);\n}\n",La="#version 300 es\nprecision highp float;\nin vec3 N;\nin vec3 V;\nin float kind;\nin float trail;\nuniform vec3 light;\nuniform vec4 rimLight;\nuniform vec4 sweep;\nuniform vec2 size;\nuniform float pyroHeat;\nuniform vec2 calm; // x: 1 normally, 0 with reduced motion; y: light-flash amount 0..1\nout vec4 color;\nfloat bayer4(ivec2 p){\n int i=(p.x&3)+((p.y&3)<<2);\n const float m[16]=float[16](\n  0.,8.,2.,10.,\n  12.,4.,14.,6.,\n  3.,11.,1.,9.,\n  15.,7.,13.,5.\n );\n return (m[i]+.5)/16.-.5;\n}\nvec3 quantPS2(vec3 c, ivec2 px){\n float d=bayer4(px);\n return floor(clamp(c,0.,1.)*20.+d+.5)/20.;\n}\n\nfloat flamePocketX(int i,bool tall){\n // Matches the crowd flame pockets drawn on the pyro layer.\n if(tall){\n  if(i==0)return .21; if(i==1)return .31; if(i==2)return .69; return .79;\n }\n if(i==0)return .18; if(i==1)return .29; if(i==2)return .38;\n if(i==3)return .62; if(i==4)return .71; return .82;\n}\nvec3 lightPalette(float i){\n float k=mod(i,6.);\n if(k<.5)return vec3(1.,.18,.55);\n if(k<1.5)return vec3(.15,.85,1.);\n if(k<2.5)return vec3(.55,1.,.25);\n if(k<3.5)return vec3(1.,.72,.18);\n if(k<4.5)return vec3(.55,.35,1.);\n return vec3(.2,.45,1.);\n}\nfloat flickerLight(float i,float t){\n float tt=t*mix(.35,1.,calm.x);\n float a=sin(tt*7.3+i*2.17)*sin(tt*3.1+i*1.31);\n float b=sin(tt*13.7+i*4.7);\n float f=clamp(.42+.58*smoothstep(-.35,.55,a*.7+b*.3),0.,1.);\n // Light flashes off: steady faint glow. Otherwise scale the flicker depth.\n return mix(.55,f,calm.y);\n}\nvoid main(){\n vec3 n=normalize(N);\n float h=sin(V.x*.022+light.z)*.5+.5;\n vec3 src=normalize(vec3(.7-h*1.4,.51,-1.));\n float rim=pow(1.-clamp(n.z,0.,1.),1.35);\n float topRim=pow(max(0.,n.y),1.45)*(.45+.55*rim);\n float back=pow(max(0.,dot(n,src)),1.15);\n float side=max(0.,dot(n,normalize(vec3(sin(V.x*.023-light.z)*.97,.41,-.27))));\n vec3 lightCol=vec3(1.,.18,.08)+vec3(.34,.48,.40)*light.y;\n float wash=max(.58,light.x)+.88*light.y+.36*h;\n float brightness=.36+.74*kind;\n float red=(.055+rim*.52+topRim*.68+back*1.08+side*side*.45)*wash*brightness;\n // Moving rim of reflected stage light across the crowd silhouettes.\n vec3 edge=vec3(1.,.18,.1)*trail*(.58*rim+.42*back);\n // Moving spots grazing shoulders & raised hands with stronger PS2 glossy rim.\n float lx=V.x/size.x-.5;\n float inBeam=1.-smoothstep(.012,.105,abs(abs(lx)-(.235+sweep.x*.19)));\n vec3 halfVec=normalize(vec3(.74*sweep.x,.95,.28));\n float glossy=pow(max(0.,dot(n,halfVec)),9.)*(.3+.7*kind);\n float intensity=(.38+.62*inBeam)*(sweep.y*.28+sweep.z*.92+.4*sweep.w);\n edge+=vec3(1.,.11,.055)*rim*intensity*.46\n      +vec3(1.,.70,.56)*glossy*intensity*1.2;\n float pool=1.-smoothstep(.015,.125,abs(abs(lx)-rimLight.x));\n float depth=smoothstep(-30.,45.,V.z);\n float response=rimLight.y*(.26+.34*rimLight.w)+rimLight.z;\n edge+=vec3(1.,.15,.07)*response*(.36*rim+.33*back)*(1.-.36*depth);\n edge+=vec3(1.,.82,.68)*pool*response*(.34*rim+.32*glossy+.22*back);\n // Warm upward firelight from crowd flame jets & spark fountains.\n float fireUp=max(0.,dot(n,normalize(vec3(sin(V.x*.05)*0.4,-.45,.8))))*pyroHeat;\n vec3 fireCol=vec3(1.,.48,.12)*fireUp*(.55+.55*rim)+vec3(1.,.74,.32)*pyroHeat*rim*.42;\n // Crisp crimson-amber stage backlight around heads, shoulders and raised hands (PS2 look preserved)\n vec3 stageRim=vec3(1.,.38,.20)*topRim*(.46+.52*wash)+vec3(1.,.64,.40)*pow(rim,1.85)*(.42+.46*wash)*kind;\n // Crowd atmosphere overhaul: bodies are near-black silhouettes; only thin rims,\n // flame light and distant coloured flicker lights pick them out of the dark.\n vec3 col=vec3(.068,.020,.024)+red*lightCol+vec3(.048,.015,.008)*kind+edge+stageRim+fireCol;\n col*=vec3(.20,.17,.19);\n col+=vec3(.006,.0045,.006);\n // Local flame light: warm pools around the flame pockets, stronger on the lower body.\n float flameBand=smoothstep(.30,.50,V.y/size.y);\n float flameLight=0.;\n bool tallCrowd=size.x/size.y<3.6;\n int pockets=tallCrowd?4:6;\n for(int i=0;i<6;i++){\n  if(i>=pockets)break;\n  float fx=flamePocketX(i,tallCrowd);\n  float dx=(V.x/size.x-fx)*size.x/size.y*1.35;\n  float dy=(V.y/size.y-.40)*.9;\n  flameLight+=exp(-(dx*dx+dy*dy)*26.);\n }\n flameLight=min(1.,flameLight)*(.55+.45*pyroHeat);\n float flameFace=max(0.,dot(n,normalize(vec3(0.,-.35,.9))));\n col+=vec3(1.,.46,.14)*flameLight*(.16+.46*flameFace+.34*rim)*(.55+.45*flameBand);\n // Distant flicker lights: faint coloured spill on the far rows only.\n float farRows=1.-smoothstep(-6.,26.,V.z);\n vec3 spill=vec3(0.);\n for(int i=0;i<10;i++){\n  float fi=float(i);\n  float lx2=.5+(fract(fi*.618+.13)-.5)*1.02;\n  float ly2=.335+.05*fract(fi*.377+.41);\n  float dx=(V.x/size.x-lx2)*size.x/size.y;\n  float dy=(V.y/size.y-ly2)*1.6;\n  float flick=flickerLight(fi,light.z);\n  spill+=lightPalette(fi)*exp(-(dx*dx+dy*dy)*150.)*flick;\n }\n col+=spill*farRows*(.14+.30*rim+.14*topRim);\n // PS2 hardware-style depth fog: back rows fade into smoky crimson club haze.\n float farFog=(1.-depth)*(.26+.2*clamp(light.x,0.,1.));\n vec3 fogCol=vec3(.13,.022,.024)*(.55+.65*light.x)+vec3(.06,.02,.015)*rimLight.y;\n col=mix(col,fogCol*.22,clamp(farFog,0.,.40));\n color=vec4(quantPS2(col,ivec2(gl_FragCoord.xy)),1.);\n}\n",Ca={head:[[0,.16,.22,.07],[.09,.255,.305,.066],[.26,.315,.38,.045],[.55,.366,.408,0],[.77,.341,.405,-.015],[.9,.252,.324,-.022],[1,.048,.045,0]],body:[[-2,.87,.49],[0,.86,.46],[.55,.868,.5],[.7,1,.534],[.85,.918,.441],[.945,.61,.364],[1,.27,.25]],oval:[[0,.04,.04],[.09,.57,.57],[.28,.884,.884],[.5,1,1],[.72,.884,.884],[.91,.56,.56],[1,.03,.03]],arm:[[0,.51,.51],[.072,.95,.95],[.29,1,1],[.59,.879,.877],[.89,.7,.711],[1,.57,.57]],palm:[[0,.77,.71],[.31,.96,.93],[.8,1,1],[1,.83,.8]],hat:[[0,.96,.94],[.13,1,1],[.61,.91,.98],[.82,.73,.77],[1,.2,.26]]};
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
    let n=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!0,stencil:!1,powerPreference:"low-power"});
    if(!n)return;
    this.gl=n;
    let s=n.createProgram();
    if(n.attachShader(s,Ns(n,n.VERTEX_SHADER,xa)),n.attachShader(s,Ns(n,n.FRAGMENT_SHADER,La)),n.linkProgram(s),!n.getProgramParameter(s,n.LINK_STATUS))throw Error(n.getProgramInfoLog(s));
    n.useProgram(s),this.size=n.getUniformLocation(s,"size"),this.rim=n.getUniformLocation(s,"rimLight"),this.light=n.getUniformLocation(s,"light"),this.sweep=n.getUniformLocation(s,"sweep"),this.surge=n.getUniformLocation(s,"surge"),this.snap=n.getUniformLocation(s,"snap"),this.pyroHeat=n.getUniformLocation(s,"pyroHeat"),this.calm=n.getUniformLocation(s,"calm"),n.enable(n.DEPTH_TEST),this.mesh=Object.fromEntries(Object.entries(Ca).map(([i,r])=>[i,Ka(n,r)]));
    let a=127,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;
    this.people=[];
    for(let i=0;i<3;i++)for(let r=0;r<32;r++){
      let l=r>=18,c=l?r-18:r,f=i*390+(c+o()*.36)*390/(l?14:18),d=Math.abs(f%390-195)/195,u=(l?33:18)+o()*5+d*(l?5:1),p=l&&c===6;
      this.people.push({id:r,x:f,base:(l?44:60)+d*d*5+o()*9,h:u,z:l?34+c:-22+c,lead:p,phase:o()*w0,speed:o()*.49+.42,right:o(),left:o(),hair:o(),profile:o()*1.25-.625,edge:d})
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
      let h=e.lead&&L===1?.75:(L===1?e.right:e.left)*(l>0?.76:.95),g=it(.46*d+.5*L+r),v=a?.08*a.lift+.09*a.jump+b*.15-.13*a.build:0,K=e.lead&&L===1?.98:R(2.4*(h+.48*s+.09*g+v-.48));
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
    let f=l/c>2.05,d=f?1040:370;
    i.uniform2f(this.size,d,f?168:132),i.uniform1f(this.snap,o&&!H.reduce?1:0),i.uniform1f(this.pyroHeat,o?.director?.pyroHeat??0),i.uniform2f(this.calm,H.reduce?0:1,(H.flashes??70)/100),i.uniform2f(this.surge,o?.sway??0,o?.wave??0);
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
  t.save(),Ve(t,e,0,z,0,c);
  // Almost-transparent glassy obsidian highway surface
  t.fillStyle=le(t,i,l,[0,"#08020520"],[.25,"#1204081a"],[.72,"#0d030622"],[1,"#09020534"]);
  t.fill(),t.clip();
  // Subtle glassy specular sheen across the surface
  let glass=t.createLinearGradient(a(0,.2),i,a(z,.9),l);
  glass.addColorStop(0,"rgba(255,215,205,0.03)");
  glass.addColorStop(.32,"rgba(255,235,230,0.07)");
  glass.addColorStop(.48,"rgba(255,200,190,0.015)");
  glass.addColorStop(.78,"rgba(255,140,125,0.05)");
  glass.addColorStop(1,"rgba(255,60,48,0.04)");
  t.fillStyle=glass,t.fillRect(0,i,n,l-i);
  for(let p=0;p<z;p++){
    let S=p+.5;
    t.save(),t.globalCompositeOperation="screen",re(t,a(S,1),o(1,S),e.width*.13,e.range*.78,"#c5151618"),t.restore();
  }
  t.restore();
  // Delicate translucent lane dividers + crisp glowing red outer rails
  let innerGrad=le(t,i,l,[0,"#ffb5a51a"],[.35,"#ecaa9830"],[.75,"#ffcec154"],[.94,"#ffb4ad66"],[1,"#ff857812"]);
  let edgeGrad=le(t,i,l,[0,"#ff3a2844"],[.3,"#ff2a1e92"],[.75,"#ff5038cc"],[.94,"#ff9a88ee"],[1,"#ff281830"]);
  for(let p=0;p<=z;p++){
    let outer=p===0||p===z;
    t.beginPath(),fn(t,e,p,0,c);
    if(outer)Lt(t,"#ff160c55",f*3.8),Lt(t,edgeGrad,f*1.75);
    else Lt(t,innerGrad,f*.92);
  }
  // Crisp glowing strike line
  t.save(),t.beginPath();
  for(let p=0;p<=48;p++)t.lineTo(a(p/12,1),o(1,p/12));
  t.shadowBlur=r*.22,t.shadowColor="#ff0514",Lt(t,"#fa0006aa",r*.085),Lt(t,"#ff3029",r*.058),Lt(t,"#ffece0",Ft(1.35,r*.028)),t.restore()
}
function _s(t,e,n,s,a,o,i,r){
  let l=e-s*.5,c=l+s,f=l+o-s*i/2,d=c+o+s*i/2,u=n+a;
  t.beginPath(),t.moveTo(l+r,n),t.lineTo(c-r,n),t.quadraticCurveTo(c,n,c+(d-c)*.15,n+r),t.lineTo(d-(d-c)*.15,u-r),t.quadraticCurveTo(d,u,d-r,u),t.lineTo(f+r,u),t.quadraticCurveTo(f,u,f-(f-l)*.15,u-r),t.lineTo(l+(f-l)*.15,n+r),t.quadraticCurveTo(l,n,l+r,n),t.closePath()
}
function Ws(t,e,n,s,a=0,depress=0){
  let o=e.padWidth/z,i=(n-1.5)/1.5,r=o*.18*i,l=o*.84,c=e.padHeight*.74,f=Pt(l*.09,c*.14),d=s??"#ff181c";
  let dy=depress*c*.13;
  t.save(),t.translate(e.w/2+(n-1.5)*o,e.padTop-e.bow*.76*i*i+dy),t.rotate(-i*.074);
  let u=(b,m,y,x,k)=>{
    _s(t,-r/2,b,l+m,c,r,.11,f),t.fillStyle=y,t.fill(),x&&Lt(t,x,k)
  },p=Ft(.85,Pt(l,c)*.026);
  if(a){
    t.globalAlpha=a;
    u(0,0,le(t,0,c,[0,d+"38"],[.55,d+"88"],[1,d+"f0"]),"#ffe4cc",p*1.7);
    re(t,r*.35,c*.55,l*.62,c*.52,"#fff4e8cc");
    // Expanding glossy rim flash on press
    t.globalCompositeOperation="lighter";
    _s(t,-r/2,0,l+a*p*4,c+a*p*2,r,.11,f);
    Lt(t,"#ffdfc8",p*1.2*a);
    t.restore();
    return
  }
  // Soft under-chassis shadow & neon red underglow (compresses on depress)
  let lift=1-depress*.75;
  u(c*.16*lift,2*p,"#050103cc",null,0);
  t.shadowColor=d;t.shadowBlur=c*(.24+depress*.22);
  u(c*.095*lift,p*.8,d+"28",d+"dd",p*1.35);
  t.shadowBlur=0;
  // Sleek flat obsidian glossy top plate
  u(0,0,le(t,0,c,[0,"#1c1519"],[.28,"#110c10"],[.76,"#0b070a"],[1,"#160a0d"]),d+"d8",p*1.1);
  t.save(),t.clip();
  // Smooth diagonal glass specular reflection (zero grit noise)
  let sheen=t.createLinearGradient(-l*.52,-c*.1,l*.42,c*.95);
  sheen.addColorStop(0,"rgba(255,245,240,0.16)");
  sheen.addColorStop(.26,"rgba(255,235,230,0.06)");
  sheen.addColorStop(.48,"rgba(255,220,215,0.0)");
  sheen.addColorStop(.78,"rgba(255,80,68,0.07)");
  sheen.addColorStop(1,"rgba(255,48,38,0.18)");
  t.fillStyle=sheen,t.fillRect(-l*.65,-c*.1,l*1.3,c*1.2);
  // Crisp upper edge bevel highlight
  ce(t,-r/2-l*.42,p*1.1,-r/2+l*.42,p*1.1,"rgba(255,242,236,0.34)",p*.75);
  // Subtle lower red inner glow
  re(t,r*.45,c*.96,l*.58,c*.36,d+"7a");
  t.restore();
  // Crisp glowing front edge lip
  ce(t,r*.45-l*.42,c,r*.45+l*.42,c,"#ffcfc4bb",p*.82);
  t.restore()
}
function js(t){
  let e=document.createElement("canvas").getContext("2d");
  return e.canvas.width=440,e.canvas.height=182,e.translate(220,91),e.lineJoin="round",e.beginPath(),e.moveTo(-92,-26),e.lineTo(92,-26),e.lineTo(132,26),e.lineTo(-132,26),e.closePath(),e.shadowColor="#fb0006",e.shadowBlur=32,Lt(e,"#f0000abb",23),e.shadowBlur=11,Lt(e,"#ff0a15",14),e.shadowBlur=0,e.fillStyle=le(e,-25,26,[0,t?"#fa4e46":"#67060e"],[.42,t?"#d32322":"#27030a"],[1,"#ba0009"]),e.fill(),Lt(e,t?"#fff7e7":"#ffcfc5",7),Lt(e,"#ffffff",3.3),ce(e,-89,-18,89,-18,"#fff5ee91",2.4),ce(e,-127,32,127,32,"#ffb3a5b3",3),e.fillStyle=le(e,-23,10,[0,"#ffaf8a57"],[.76,"#ff453239"],[.79,"#ff450900"]),e.fillRect(-87,-21,174,31),e.canvas
}
function Ua(t,e,n,s,a,o,i){
  if(s<=0)return;
  let r=n.side+.5,c=e.y(s,r),d=Pt(e.padHeight*.27,e.width*.045)*(.34+.66*s);
  let alpha=R((s-.02)*16)*R((1.12-s)*11);
  if(alpha<=.004)return;
  let l0=n.side+.085,l1=n.side+.915;
  let depth=(n.len?.058:.054)*(.55+.45*s);
  let sTop=Ft(.012,s-depth*.72),sBot=Pt(1.045,s+depth*.36);
  let fl=H?H.flashes/100:1,red=!!H?.reduce;
  t.save();
  t.globalAlpha=alpha;
  // Hold tail ribbon in matching glowing red neon style
  if(n.len&&s>a){
    let u=e.y(a,r),hL=n.side+.24,hR=n.side+.76;
    Ve(t,e,hL,hR,a,sTop);
    t.fillStyle=le(t,u,c,[0,a===0?"#ff080500":"#360509cc"],[.35,"#5a060de6"],[.85,o?"#a81518f0":"#68070de8"],[1,o?"#ff5e48":"#c00f18"]);
    t.fill();
    // Glowing neon borders on both edges of the hold tail
    t.save();
    t.strokeStyle=o?"#ffdfc8":"#ff2e22";
    t.lineWidth=Ft(1.4,d*.14);
    t.beginPath();fn(t,e,hL,a,sTop);fn(t,e,hR,a,sTop);t.stroke();
    t.restore();
    // Bright inner energy core
    Ve(t,e,r-.085,r+.085,a,sTop);
    t.fillStyle=le(t,u,c,[0,"#ff030300"],[.62,o?"#ff9d7866":"#ff422844"],[1,o?"#fff4d8dd":"#ffc8b0aa"]);
    t.fill();
    if(a>.02){
      let p=e.extent(a)/z*.52;
      ce(t,e.at(r,a)-p/2,u,e.at(r,a)+p/2,u,"#fff2ea",Ft(1.8,d*.19));
    }
  }
  // Glowing red light streak along the lane behind the tile
  let sTrail=Ft(.008,sTop-(red?.07:.15));
  if(sTop>sTrail+.004){
    let yTrail=e.y(sTrail,r),yTop=e.y(sTop,r);
    t.save();
    t.globalCompositeOperation="lighter";
    Ve(t,e,l0+.02,l1-.02,sTrail,sTop);
    t.fillStyle=le(t,yTrail,yTop,[0,"#ff181000"],[.55,o?"#ff583834":"#ff1e142e"],[1,o?"#ff9e7888":"#ff281878"]);
    t.fill();
    t.restore();
  }
  // Flat perspective-correct glossy dark rectangular tile lying flush on the highway
  let xTL=e.at(l0,sTop),yTL=e.y(sTop,l0);
  let xTR=e.at(l1,sTop),yTR=e.y(sTop,l1);
  let xBR=e.at(l1,sBot),yBR=e.y(sBot,l1);
  let xBL=e.at(l0,sBot),yBL=e.y(sBot,l0);
  t.beginPath();
  t.moveTo(xTL,yTL);t.lineTo(xTR,yTR);t.lineTo(xBR,yBR);t.lineTo(xBL,yBL);t.closePath();
  const nGlow=typeof H!=="undefined"?(H.fxNoteGlow??100)/100:1;
  const hc=!!(typeof H!=="undefined"&&H.highContrastNotes);
  const cb=typeof H!=="undefined"?(H.colorblind||"none"):"none";
  const cbPals={
    deuteranopia:["#2aa7ff","#ffb82e","#d45dff","#fff266"],
    protanopia:["#28b8ff","#ffd23f","#9b7cff","#ffffff"],
    tritanopia:["#ff3b5c","#2ce6e6","#ff9b38","#f2f6ff"],
    lane:["#ff3828","#28d2ff","#42f584","#ffd43b"]
  };
  const laneTint=cb!=="none"&&cbPals[cb]?cbPals[cb][n.side%4]:null;
  // Soft under-tile glow on the highway (scaled by Note Edge Glow slider)
  if(fl>0&&nGlow>.01){
    t.save();
    t.shadowColor=laneTint||(o?"#ff9068":"#ff1410");
    t.shadowBlur=Ft(4,d*(o?1.35:1.05))*(.45+.55*fl)*nGlow;
    t.strokeStyle=laneTint||(o?"#ff8e66cc":"#ff1812cc");
    t.lineWidth=Ft(1.8,d*.22)*Math.min(1.8,.5+nGlow*.65);
    t.globalAlpha=R(nGlow);
    t.stroke();
    t.restore();
  }
  // Dark glossy obsidian fill
  let fg=t.createLinearGradient(xTL,yTL,xBR,yBR);
  fg.addColorStop(0,o?"#4a1414":"#1b080c");
  fg.addColorStop(.45,o?"#2c090d":"#0b0306");
  fg.addColorStop(1,o?"#681a18":"#26070d");
  t.fillStyle=fg;
  t.fill();
  // Subtle diagonal glass specular reflection clipped inside the tile
  t.save();
  t.clip();
  let sheen=t.createLinearGradient(xTL,yTL,xBR,yBR);
  sheen.addColorStop(0,"rgba(255,245,240,0.22)");
  sheen.addColorStop(.32,"rgba(255,220,210,0.06)");
  sheen.addColorStop(.52,"rgba(255,200,190,0)");
  sheen.addColorStop(.82,"rgba(255,50,38,0.14)");
  sheen.addColorStop(1,"rgba(255,90,72,0.3)");
  t.fillStyle=sheen;
  t.fillRect(Math.min(xTL,xBL)-2,Math.min(yTL,yTR)-2,Math.max(xTR,xBR)-Math.min(xTL,xBL)+4,Math.max(yBL,yBR)-Math.min(yTL,yTR)+4);
  t.restore();
  // Crisp neon outer border + hot inner rim (scaled by Note Edge Glow, High Contrast & Colorblind palette)
  t.lineJoin="round";
  t.strokeStyle=hc?"#ffffff":(laneTint||(o?"#ff9878":"#ff241a"));
  t.lineWidth=Ft(1.6,d*(hc?.25:.19))*(.55+.55*nGlow);
  t.globalAlpha=R(hc?1:(.35+.65*Math.min(1.4,nGlow)));
  t.stroke();
  if(nGlow>.12||hc){
    t.strokeStyle=hc?"#ffe875":(o?"#fff7e8":"#ffd8cc");
    t.lineWidth=Ft(.85,d*(hc?.12:.085))*(.45+.65*nGlow);
    t.globalAlpha=R(hc?1:nGlow*.92);
    t.stroke();
  }
  t.restore()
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
function Va(t,e,n,s,a,o,i,r,l,c,depress=null){
  let{at:f,padHeight:d}=e,u=e.padWidth/z;
  // Draw sleek glossy pads with live physical depress
  if(typeof H!=="undefined"&&H.showHitWindow){
    t.save();
    t.globalCompositeOperation="lighter";
    let gTop=e.y(.92,2),gBot=e.y(1.03,2),pTop=e.y(.965,2),pBot=e.y(1.015,2);
    let xL=e.at(0,1),xR=e.at(z,1);
    t.fillStyle="rgba(120,235,255,0.10)";t.fillRect(xL,gTop,xR-xL,gBot-gTop);
    t.fillStyle="rgba(255,230,138,0.18)";t.fillRect(xL,pTop,xR-xL,pBot-pTop);
    t.restore();
  }
  for(let p=0;p<z;p++)Ws(t,e,p,r,0,depress?depress[p]:0);
  if(n){
    let p=n.set.beat*(e.tall?3.85:4.15)/(H?.noteSpeed||1),S=b=>{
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
    let S=n?.active[p],b=Ft(a[p],S?.92:o[p]?.45:0),m=f(p+.5,1),y=e.y(1,p+.5),dp=depress?depress[p]:0;
    if(b>.003&&(t.save(),t.globalAlpha=b*(i?.5:1),n&&(c[p]||S)&&(re(t,m,y,u*.78,d*.48,r??"#ff271c"),ce(t,m-u*.34,y,m+u*.34,y,"#fff3ed",Ft(1.7,d*.05))),t.restore(),Ws(t,e,p,r,b,dp)),!n)continue;
    let x=n.feedback;
    x&&!x.n&&x.side===p&&s-x.time<.21&&(t.save(),t.globalAlpha=R(1-(s-x.time)/.21),ce(t,m-u*.4,y,m+u*.4,y,"#fc2419",d*.065),t.restore())
  }
}
function Qa(t,e,n,s,a,o,gpuReflect=!1){
  let{w:i,h:r,range:l,start:c,at:f,y:d,padHeight:u}=e,{red:p,warm:S}=Ot(),{pan:b,pulse:m,punch:y,level:x,high:k}=n.audio,T=(.31+.22*n.director.reflection+.46*x+.21*n.heat+.16*m)*(1-.89*n.dim),w=R(n.impact+.35*n.jump+.4*y+.26*n.clap+.23*k);
  t.save(),t.globalCompositeOperation="lighter";
  if(!gpuReflect){
    t.save(),Ve(t,e,0,z,0,1),t.clip(),t.translate(i*.5,c),t.scale(1,-1);
    let P=o?1:12;
    for(let B=0;B<P;B++){
      let $=B/P,C=(B+1)/P,E=e.extent(o?.31:($+C)*.5)*1.46,A=s.height*(.846-.78*C),Z=s.height*.78/P,M=(b*.04+n.sway*.1)*E*(.36+$);
      t.globalAlpha=R((.093+T*.29+w*.06)*(o?.72:1-.61*$)),t.drawImage(s,0,A,s.width,Z,M-E*.5,-C*l,E,l/P+.12)
    }
    t.restore();
  }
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
  // Animated red energy ribbons & crackling arcs running along the highway outer edges
  {
    let reduce=!!H?.reduce,fl=H?H.flashes/100:1;
    let bassE=Math.max(n.kick||0,n.bass||0,n.audio.low*.75,y);
    let ePow=R(.55+.35*n.heat+.35*bassE*(fl>0?1:.35)+.22*w)*(1-.7*n.dim);
    let tm=reduce?n.time*1.4:n.time*7.2;
    let segs=o?16:26;
    for(let rail of[0,z]){
      let side=rail?1:-1;
      // Wide fiery red energy aura hugging the rail
      t.beginPath();
      for(let s0=0;s0<=segs;s0++){
        let u0=s0/segs,px=f(rail,u0),py=d(u0,rail);
        let jAmp=reduce?0:(2.2+u0*12.5*(.55+bassE*.95));
        let jit=reduce?0:(Math.sin(u0*20-tm*2.2+rail*1.7)*.55+Math.sin(u0*39-tm*3.6+side*2.3)*.45)*jAmp;
        if(s0===0)t.moveTo(px+jit+side*u0*3,py);else t.lineTo(px+jit+side*u0*3,py);
      }
      t.globalAlpha=R(ePow*.78);
      Lt(t,"#ff1208",h*(5.8+bassE*3.5));
      t.globalAlpha=R(ePow*.95);
      Lt(t,"#ff4d2e",h*(2.1+bassE*1.2));
      // Secondary jagged lightning energy tendril
      if(!reduce&&fl>0){
        t.beginPath();
        for(let s0=0;s0<=segs;s0++){
          let u0=s0/segs,px=f(rail,u0),py=d(u0,rail);
          let jAmp=(2+u0*16*(.45+bassE*1.05))*fl;
          let jit=(Math.sin(u0*29-tm*4.1+side*3.1)*.52+Math.cos(u0*53-tm*5.4+rail)*.48)*jAmp;
          if(s0===0)t.moveTo(px+jit+side*u0*5,py);else t.lineTo(px+jit+side*u0*5,py);
        }
        t.globalAlpha=R(ePow*.88*fl);
        Lt(t,"#ffebd8",h*1.15);
      }
      // Travelling energy surge pulses along the edge synced to the beat
      for(let p0=0;p0<3;p0++){
        let pos=(n.b*.55+p0/3+rail*.12)%1;
        let px=f(rail,pos),py=d(pos,rail),sz=u*(.30+.62*pos);
        U(t,p,px+side*sz*.15,py,sz*.75,sz*1.05,R(ePow*(.58+.35*bassE)));
        U(t,S,px,py,sz*.34,sz*.26,R(ePow*.82));
      }
    }
    t.globalAlpha=1;
  }
  let K=2+1.89*b;
  if(U(t,S,f(K,1),d(1,K),e.width*.32,u*.036,R(.41*T+.79*w)),n.impact>.02||y>.15)for(let B of[-1,1]){
    let $=i*(.5+.49*B);
    U(t,p,$,r*.55,i*.21,r*.68,.14*y+.28*n.impact)
  }
  t.restore()
}

function tapFxColors(fx,q,tNow){
  if(fx==="fire")return{rip:"#ff7b1c",rim:"#ffd260",fill:"#ff3c08",sp1:"#fff2a6",sp2:"#ff7418"};
  if(fx==="electric")return{rip:"#56ecff",rim:"#ffffff",fill:"#10263a",sp1:"#ffffff",sp2:"#3ce2ff"};
  if(fx==="purple")return{rip:"#c25eff",rim:"#f4ccff",fill:"#2d0b44",sp1:"#f6d6ff",sp2:"#a838ff"};
  if(fx==="ice")return{rip:"#8cf2ff",rim:"#e8feff",fill:"#123042",sp1:"#ffffff",sp2:"#68e4ff"};
  if(fx==="gold")return{rip:"#ffd64a",rim:"#fff8c8",fill:"#5c3b06",sp1:"#fff9d0",sp2:"#ffbe2e"};
  if(fx==="glitch")return{rip:"#ff3898",rim:"#58ffea",fill:"#1a0822",sp1:"#58ffea",sp2:"#ff3898"};
  if(fx==="rainbow"){
    let h=((tNow||0)*240)%360;
    return{rip:"hsl("+h.toFixed(0)+",100%,64%)",rim:"hsl("+((h+55)%360).toFixed(0)+",100%,82%)",fill:"hsl("+((h+180)%360).toFixed(0)+",75%,22%)",sp1:"#ffffff",sp2:"hsl("+((h+120)%360).toFixed(0)+",100%,68%)"};
  }
  return{rip:q===3?"#fff4d6":q===2?"#ff9878":"#ff281d",rim:q===3?"#fff2d8":q===2?"#ff7e5c":"#ff3b28",fill:q===3?"#ff3824":"#190a0e",sp1:q===3?"#fff7d8":"#ffb266",sp2:"#ff4c2e"};
}
class HitFX{
  constructor(){
    this.shards=Array.from({length:72},()=>({a:0,x:0,y:0,vx:0,vy:0,rot:0,vr:0,s:0,t:0,life:1,q:2,k:0,fx:"default"}));
    this.sparks=Array.from({length:96},()=>({a:0,x:0,y:0,vx:0,vy:0,t:0,life:1,q:2,fx:"default"}));
    this.ripples=Array.from({length:16},()=>({a:0,x:0,y:0,rx:0,ry:0,t:0,life:1,q:0,col:"#ff281d",fx:"default"}));
    this.popups=Array.from({length:24},()=>({a:0,side:-1,x:0,y:0,t:0,life:.62,pts:"",label:"",col:"#ffe68a",q:3}));
    this.depress=[0,0,0,0];
    this.depVel=[0,0,0,0];
    this.si=0;this.pi=0;this.ri=0;this.ui=0;this.rng=0x51a77e1;
  }
  rand(){this.rng=(Math.imul(this.rng,1664525)+1013904223)>>>0;return this.rng/4294967296;}
  reset(){
    for(let o of this.shards)o.a=0;
    for(let o of this.sparks)o.a=0;
    for(let o of this.ripples)o.a=0;
    for(let o of this.popups)o.a=0;
    this.depress.fill(0);this.depVel.fill(0);
  }
  press(side,p,accent,hitFlash,reduce,fx="default"){
    if(side<0||side>=z)return;
    this.depress[side]=1;
    this.depVel[side]=0;
    if(!p||hitFlash===0)return;
    let pw=p.padWidth/z,x=p.w/2+(side-1.5)*pw,i=(side-1.5)/1.5,y=p.padTop-p.bow*.76*i*i+p.padHeight*.38;
    let r=this.ripples[this.ri++%this.ripples.length];
    let pal=tapFxColors(fx,0,performance.now()/1e3);r.a=1;r.x=x;r.y=y;r.rx=pw*.22;r.ry=p.padHeight*.2;r.t=0;r.life=reduce?.2:.28;r.q=0;r.col=fx==="default"?(accent||"#ff2c20"):pal.rip;r.fx=fx;
  }
  shatter(side,quality,p,accent,hitFlash,reduce,fx="default"){
    if(!p||side<0||side>=z||hitFlash===0)return;
    let x=p.at(side+.5,1),y=p.y(1,side+.5),pw=p.padWidth/z,ph=p.padHeight;
    let scale=hitFlash===1?.55:1;
    // Impact shockwave ripple(s)
    let rCount=quality===3&&!reduce?2:1;
    for(let k=0;k<rCount;k++){
      let r=this.ripples[this.ri++%this.ripples.length];
      r.a=1;r.x=x;r.y=y;r.rx=pw*(.16+k*.08);r.ry=ph*(.14+k*.06);
      let pal=tapFxColors(fx,quality,performance.now()/1e3);r.t=0;r.life=(quality===3?.38:.28)+k*.08;r.q=quality;r.col=fx==="default"?(accent||"#ff281d"):pal.rip;r.fx=fx;
    }
    if(reduce)return;
    // Angular glass/obsidian & glowing-red note shards
    let sCount=Math.round((quality===3?15:quality===2?9:5)*scale);
    for(let i=0;i<sCount;i++){
      let o=this.shards[this.si++%this.shards.length];
      let spread=(this.rand()-.5)*2.5;
      let spd=ph*(2.1+this.rand()*3.4)*(quality===3?1.25:quality===2?1:.75);
      o.a=1;o.x=x+(this.rand()-.5)*pw*.46;o.y=y+(this.rand()-.5)*ph*.14;
      o.vx=Math.sin(spread)*spd*(.7+this.rand()*.5);
      o.vy=-Math.abs(Math.cos(spread))*spd*(.85+this.rand()*.55)-ph*.9;
      o.rot=this.rand()*U0*2;o.vr=(this.rand()-.5)*16;
      o.s=Pt(pw,ph)*(.11+this.rand()*.13)*(quality===3?1.18:.92);
      o.t=0;o.life=.32+this.rand()*.24;o.q=quality;o.k=i%3;o.fx=fx;
    }
    // High-energy bright sparks
    let pCount=Math.round((quality===3?18:quality===2?11:6)*scale);
    for(let i=0;i<pCount;i++){
      let o=this.sparks[this.pi++%this.sparks.length];
      let ang=-U0*.5+(this.rand()-.5)*2.7;
      let spd=ph*(2.8+this.rand()*4.8)*(quality===3?1.2:.88);
      o.a=1;o.x=x+(this.rand()-.5)*pw*.42;o.y=y;
      o.vx=Math.cos(ang)*spd;o.vy=Math.sin(ang)*spd;
      o.t=0;o.life=.24+this.rand()*.22;o.q=quality;o.fx=fx;
    }
  }
  popup(side,quality,pts,p,reduce){
    if(typeof H!=="undefined"&&H.hudPopups===false)return;
    if(!p||side<0||side>=z)return;
    let o=null;
    for(let k=0;k<this.popups.length;k++){
      let c=this.popups[k];
      if(c.a&&c.side===side&&c.t<.18){o=c;break;}
    }
    if(!o)o=this.popups[this.ui++%this.popups.length];
    o.a=1;o.side=side;
    o.x=p.at(side+.5,1);
    o.y=p.y(1,side+.5)-p.padHeight*.42;
    o.t=0;
    o.life=reduce?.4:.64;
    o.q=quality;
    o.pts=quality>0&&pts>0?"+"+pts:"";
    o.label=quality===3?"PERFECT":quality===2?"GREAT":quality===1?"GOOD":"MISS";
    o.col=quality===3?"#ffe68a":quality===2?"#ff7854":quality===1?"#78ebff":"#ff6b78";
  }
  updateDepress(dt,held){
    for(let i=0;i<z;i++){
      let target=held&&held[i]?.88:0;
      let f=(target-this.depress[i])*210-this.depVel[i]*20;
      this.depVel[i]+=f*dt;
      this.depress[i]+=this.depVel[i]*dt;
      if(this.depress[i]<0&&!target){this.depress[i]=0;this.depVel[i]=0;}
      if(this.depress[i]>1.15)this.depress[i]=1.15;
    }
  }
  draw(t,p,dt,reduce){
    let pw=p.padWidth/z,ph=p.padHeight,grav=ph*11.5;
    t.save();
    // 1. Expanding impact ripples
    t.globalCompositeOperation="lighter";
    for(let r of this.ripples){
      if(!r.a)continue;
      r.t+=dt;
      if(r.t>=r.life){r.a=0;continue;}
      let u=r.t/r.life,inv=1-u;
      let rx=r.rx+pw*(r.q===3?.75:r.q>=1?.52:.38)*u;
      let ry=r.ry+ph*(r.q===3?.55:r.q>=1?.38:.28)*u;
      t.globalAlpha=inv*inv*(r.q===3?.92:.68);
      let flM=H?(.45+.55*(H.flashes/100))*((H.fxHitEffects??100)/100):1;
      if(flM<=.01)continue;
      t.globalAlpha*=R(flM);
      t.strokeStyle=r.fx&&r.fx!=="default"?r.col:(r.q===3?"#fff4d6":r.q===2?"#ff9878":r.col);
      t.lineWidth=Ft(1.4,ph*(r.fx==="electric"?.046:.038)*inv);
      if(r.fx==="electric"){
        // Crackling lightning arc ring
        t.beginPath();
        for(let a0=0;a0<=12;a0++){
          let ang=a0/12*U0*2,j=1+(a0%2?.14:-.12);
          let ex=r.x+Math.cos(ang)*rx*j,ey=r.y+Math.sin(ang)*ry*j;
          a0?t.lineTo(ex,ey):t.moveTo(ex,ey);
        }
        t.stroke();
      }else if(r.fx==="glitch"){
        t.strokeRect(r.x-rx,r.y-ry,rx*2,ry*2);
      }else{
        t.beginPath(),t.ellipse(r.x,r.y,rx,ry,0,0,U0*2),t.stroke();
      }
      if(r.q>=2&&u<.4){
        re(t,r.x,r.y,rx*.85,ry*.85,r.q===3?"#fff2d088":"#ff482866");
      }
    }
    t.restore();
    // 1b. Pooled floating hit score popups at each lane's hit line
    {
      let any=false;
      for(let k=0;k<this.popups.length;k++){if(this.popups[k].a){any=true;break;}}
      if(any){
        let fPts=Math.round(Ft(12,Pt(pw*.22,ph*.32)));
        let fLbl=Math.round(Ft(9,fPts*.62));
        t.save();
        t.textAlign="center";
        t.textBaseline="middle";
        for(let o of this.popups){
          if(!o.a)continue;
          o.t+=dt;
          if(o.t>=o.life){o.a=0;continue;}
          let u=o.t/o.life;
          let rise=(reduce?.32:1.18)*ph*(1-(1-u)*(1-u));
          let alpha=u<.16?u/.16:u>.6?1-(u-.6)/.4:1;
          let sc=reduce?1:u<.16?.82+.24*(u/.16):u<.32?1.06-.06*((u-.16)/.16):1;
          t.save();
          t.translate(o.x,o.y-rise);
          if(sc!==1)t.scale(sc,sc);
          t.globalAlpha=R(alpha)*.94;
          t.lineJoin="round";
          if(o.pts){
            t.font="700 "+fPts+"px Score, BarlowB, sans-serif";
            t.lineWidth=Ft(2.4,fPts*.18);
            t.strokeStyle="rgba(8,2,4,0.88)";
            t.strokeText(o.pts,0,-fLbl*.65);
            t.fillStyle="#ffffff";
            t.fillText(o.pts,0,-fLbl*.65);
          }
          t.font="700 "+fLbl+"px BarlowB, sans-serif";
          t.lineWidth=Ft(2,fLbl*.22);
          t.strokeStyle="rgba(8,2,4,0.88)";
          let ly=o.pts?fLbl*.52:0;
          t.strokeText(o.label,0,ly);
          t.fillStyle=o.col;
          t.fillText(o.label,0,ly);
          t.restore();
        }
        t.restore();
      }
    }
    if(reduce)return;
    // 2. Rotating shatter shards (chunkier pixel blocks when pixelLook is active)
    let hitMul=typeof H!=="undefined"?(H.fxHitEffects??100)/100:1;
    if(hitMul<=.01)return;
    let pxAmt=Math.max(0,Math.min(1,(typeof H!=="undefined"&&H.pixelLook!=null?H.pixelLook:55)/100));
    let pxMode=pxAmt>=.15,pxStep=Math.max(2,Math.round(2+pxAmt*3.5));
    t.save();
    for(let o of this.shards){
      if(!o.a)continue;
      o.t+=dt;
      if(o.t>=o.life){o.a=0;continue;}
      o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=grav*dt;o.rot+=o.vr*dt;
      let inv=1-o.t/o.life,sz=o.s*(.55+.45*inv);
      let pal=tapFxColors(o.fx,o.q,o.t*3+o.k);
      if(pxMode){
        let sx=Math.round(o.x/pxStep)*pxStep,sy=Math.round(o.y/pxStep)*pxStep;
        let bsz=Math.max(pxStep,Math.round((sz*1.15)/pxStep)*pxStep);
        t.globalAlpha=R(inv*1.25);
        t.fillStyle=o.fx==="default"?(o.q===3?"#fff2d8":o.q===2?"#ff7e5c":"#ff3b28"):pal.rim;
        t.fillRect(sx-bsz*.5-1,sy-bsz*.5-1,bsz+2,bsz+2);
        t.fillStyle=o.fx==="default"?(o.q===3&&o.k===2?"#ff3824":"#190a0e"):pal.fill;
        t.fillRect(sx-bsz*.5,sy-bsz*.5,bsz,bsz);
        continue;
      }
      t.save(),t.translate(o.x,o.y),t.rotate(o.rot),t.globalAlpha=R(inv*1.25);
      t.beginPath();
      if(o.fx==="gold"){t.arc(0,0,sz*.68,0,U0*2);}
      else if(o.fx==="glitch"){t.rect(-sz*.65,-sz*.5,sz*1.3,sz);}
      else if(o.fx==="ice"){t.moveTo(0,-sz);t.lineTo(sz*.55,0);t.lineTo(0,sz);t.lineTo(-sz*.55,0);}
      else if(o.k===0){t.moveTo(-sz,-sz*.45);t.lineTo(sz*.9,-sz*.25);t.lineTo(sz*.15,sz*.85);}
      else if(o.k===1){t.moveTo(-sz*.8,-sz*.5);t.lineTo(sz*.75,-sz*.3);t.lineTo(sz*.55,sz*.65);t.lineTo(-sz*.55,sz*.45);}
      else{t.moveTo(0,-sz);t.lineTo(sz*.7,sz*.55);t.lineTo(-sz*.65,sz*.35);}
      t.closePath();
      t.fillStyle=o.fx==="default"?(o.q===3&&o.k===2?"#ff3824":"#190a0e"):pal.fill;
      t.fill();
      t.strokeStyle=o.fx==="default"?(o.q===3?"#fff2d8":o.q===2?"#ff7e5c":"#ff3b28"):pal.rim;
      t.lineWidth=Ft(1.1,sz*.13);
      t.stroke();
      t.restore();
    }
    // 3. Streaking hot sparks
    t.globalCompositeOperation="lighter";
    for(let o of this.sparks){
      if(!o.a)continue;
      o.t+=dt;
      if(o.t>=o.life){o.a=0;continue;}
      let px=o.x,py=o.y;
      o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=grav*.85*dt;
      let inv=1-o.t/o.life;
      t.globalAlpha=inv*.95;
      let sp=tapFxColors(o.fx,o.q,o.t*4);t.strokeStyle=o.fx==="default"?(o.q===3?"#fff7d8":o.q===2?"#ffb266":"#ff4c2e"):(o.q===3?sp.sp1:sp.sp2);
      t.lineWidth=Ft(1.1,ph*.024*inv);
      if(pxMode){
        let sq=Math.max(2,Math.round((2+pxAmt*3)*inv));
        let sx=Math.round(o.x/pxStep)*pxStep,sy=Math.round(o.y/pxStep)*pxStep;
        t.fillStyle=t.strokeStyle;
        t.fillRect(sx,sy,sq,sq);
        t.globalAlpha*=0.5;
        t.fillRect(Math.round((px-o.vx*.014)/pxStep)*pxStep,Math.round((py-o.vy*.014)/pxStep)*pxStep,sq,sq);
      }else{
        t.beginPath(),t.moveTo(px-o.vx*.018,py-o.vy*.018),t.lineTo(o.x,o.y),t.stroke();
      }
    }
    t.restore();
  }
}

class StageFX{
  constructor(){
    // 1. Speaker springs + 32 pre-allocated bouncing particles (16 per speaker)
    this.spk=[{y:0,vy:0,pump:0},{y:0,vy:0,pump:0}];
    this.spkParts=Array.from({length:32},(_,i)=>({
      side:i<16?0:1,ang:(i%16)/16*U0*2,dist:0,v:0,phase:i*.73,kind:i%3,sz:1.5+(i%4)*.75
    }));
    // 3. Potted plants (left & right) with hop physics
    this.pots=[{y:0,vy:0,rot:0,squash:0,cd:0,dust:0},{y:0,vy:0,rot:0,squash:0,cd:0,dust:0}];
    this.lastBass=0;this.potTurn=0;
    // 4. Crowd phone camera flashes (4 slots, strictly < 3/sec)
    this.flashes=Array.from({length:4},()=>({a:0,x:0,y:0,t:0,life:.24,sz:1}));
    this.flashTimer=1.2;this.fi=0;this.rng=0x2026f1a5;
  }
  rand(){this.rng=(Math.imul(this.rng,1664525)+1013904223)>>>0;return this.rng/4294967296;}
  reset(){
    for(let s of this.spk){s.y=0;s.vy=0;s.pump=0;}
    for(let p of this.spkParts){p.dist=0;p.v=0;}
    for(let pt of this.pots){pt.y=0;pt.vy=0;pt.rot=0;pt.squash=0;pt.cd=0;pt.dust=0;}
    for(let f of this.flashes)f.a=0;
    this.lastBass=0;this.flashTimer=1.1;
  }
  draw(t,p,dt,show,reduce,flashesOpt){
    if(!show)return;
    let{w,h,tall}=p;
    let d=show.director||{power:.3,kick:0};
    let bass=R(Math.max(show.kick||0,show.bass||0,(show.audio?.low||0)*.88,show.audio?.punch||0,d.kick||0));
    let bassRise=bass-this.lastBass;
    this.lastBass=bass;
    let beatSin=Math.sin(show.b*U0*2);
    let beatPulse=Math.pow(Math.max(0,Math.cos(show.b*U0)),2);
    let motion=reduce?.18:1;

    // --- 4. Occasional crowd phone camera flashes (respects Light flashes Off & fxCameraFlashes) ---
    let camMul=typeof H!=="undefined"?(H.fxCameraFlashes??100)/100:1;
    flashesOpt=(flashesOpt??1)*camMul;
    if(flashesOpt>0){
      this.flashTimer-=dt*(1+.45*show.heat);
      if(this.flashTimer<=0){
        // Space flashes 0.9s..2.5s apart so always well below 3/sec
        this.flashTimer=.95+this.rand()*1.6;
        let fl=this.flashes[this.fi++%this.flashes.length];
        // Pick left or right crowd band, avoiding center combo text
        let left=this.rand()<.5;
        fl.x=w*(left?.14+this.rand()*.24:.62+this.rand()*.24);
        fl.y=h*(tall?.35+this.rand()*.13:.33+this.rand()*.14);
        fl.t=0;fl.life=.19+this.rand()*.09;fl.sz=Pt(w,h)*(.022+this.rand()*.016);fl.a=1;
      }
      t.save();
      t.globalCompositeOperation="lighter";
      for(let fl of this.flashes){
        if(!fl.a)continue;
        fl.t+=dt;
        if(fl.t>=fl.life){fl.a=0;continue;}
        let u=fl.t/fl.life;
        let env=(u<.16?u/.16:Math.pow(1-(u-.16)/.84,2.1))*flashesOpt;
        let rad=fl.sz*(.65+.85*u);
        // Soft white camera bloom
        let g=t.createRadialGradient(fl.x,fl.y,0,fl.x,fl.y,rad*2.2);
        g.addColorStop(0,"rgba(255,255,255,"+(env*.95).toFixed(3)+")");
        g.addColorStop(.28,"rgba(235,245,255,"+(env*.52).toFixed(3)+")");
        g.addColorStop(1,"rgba(180,210,255,0)");
        t.fillStyle=g;
        t.fillRect(fl.x-rad*2.2,fl.y-rad*2.2,rad*4.4,rad*4.4);
        // Crisp 4-point lens flare cross
        t.globalAlpha=R(env*.92);
        t.strokeStyle="#ffffff";
        t.lineWidth=Ft(1.1,rad*.09);
        t.beginPath();
        t.moveTo(fl.x-rad*1.45,fl.y);t.lineTo(fl.x+rad*1.45,fl.y);
        t.moveTo(fl.x,fl.y-rad*1.45);t.lineTo(fl.x,fl.y+rad*1.45);
        t.stroke();
      }
      t.restore();
    }

    // --- 1. Music-reactive speakers on both screen edges ---
    let spkW=w*(tall?.15:.095),spkH=h*(tall?.19:.23);
    for(let sIdx=0;sIdx<2;sIdx++){
      let side=sIdx===0?-1:1;
      let st=this.spk[sIdx];
      let targetPump=R(bass*.95+beatPulse*.28);
      st.pump+=(targetPump-st.pump)*Math.min(1,dt*22);
      // Bass hit triggers visible speaker jump!
      if(!reduce&&bass>.44&&bassRise>.12&&Math.abs(st.y)<4){
        st.vy=-(110+bass*135)*Pt(w,h)/520;
      }
      st.vy+=980*dt;
      st.y+=st.vy*dt;
      if(st.y>0){st.y=0;st.vy=0;}
      let sx=sIdx===0?spkW*.04:w-spkW*.04;
      let sy=h*(tall?.52:.525)+st.y*motion;
      let tilt=side*(.03+st.pump*.045*motion);
      let sc=1+st.pump*.095*motion;

      t.save();
      t.translate(sx,sy);
      t.rotate(tilt);
      t.scale(sc,sc);
      // Stylized PS2 speaker cabinet rim & acoustic glow
      let cw=spkW*.86,ch=spkH*.92;
      t.fillStyle="rgba(16,6,8,0.68)";
      t.strokeStyle="rgba(255,66,44,"+(.28+.5*st.pump).toFixed(2)+")";
      t.lineWidth=Ft(1.2,cw*.035);
      t.beginPath();t.roundRect(-cw*.5,-ch*.5,cw,ch,cw*.08);t.fill();t.stroke();
      // Upper tweeter + lower woofer cones pumping to the beat
      for(let cIdx=0;cIdx<2;cIdx++){
        let cy=cIdx===0?-ch*.23:ch*.17;
        let cr=cw*(cIdx===0?.24:.38)*(1+st.pump*(cIdx===0?.14:.24)*motion);
        // Dark surround
        t.beginPath();t.arc(0,cy,cr*1.12,0,U0*2);
        t.fillStyle="#0b0406";t.fill();
        t.strokeStyle="rgba(255,90,62,"+(.35+.55*st.pump).toFixed(2)+")";
        t.lineWidth=Ft(1.2,cr*.12);t.stroke();
        // Cone gradient
        let cg=t.createRadialGradient(-cr*.2,cy-cr*.2,cr*.1,0,cy,cr);
        cg.addColorStop(0,"#4a2224");cg.addColorStop(.55,"#1a090c");cg.addColorStop(1,"#080305");
        t.beginPath();t.arc(0,cy,cr,0,U0*2);t.fillStyle=cg;t.fill();
        // Center dust cap with red rim reflection
        t.beginPath();t.arc(0,cy,cr*.34*(1+st.pump*.18*motion),0,U0*2);
        t.fillStyle="#240c10";t.fill();
        t.strokeStyle="rgba(255,160,120,"+(.3+.6*st.pump).toFixed(2)+")";
        t.lineWidth=Ft(1,cr*.07);t.stroke();
      }
      // Expanding acoustic shockwave ring on bass thump
      if(st.pump>.25){
        t.globalCompositeOperation="lighter";
        let ringR=cw*(.38+st.pump*.68);
        t.strokeStyle="rgba(255,72,44,"+(st.pump*.55).toFixed(3)+")";
        t.lineWidth=Ft(1.2,cw*.04*st.pump);
        t.beginPath();t.arc(0,ch*.17,ringR,0,U0*2);t.stroke();
      }
      t.restore();

      // Bouncing elements shooting out of and pulling back into the speaker cone
      let coneX=sx-side*spkW*.28,coneY=sy+spkH*.14;
      let maxD=spkW*(tall?1.35:1.55);
      t.save();
      t.globalCompositeOperation="lighter";
      for(let k=sIdx*16;k<sIdx*16+16;k++){
        let pt=this.spkParts[k];
        // On bass/kick hits, kick particles outward; between beats, elastic pull draws them back into the cone!
        let targetD=(.12+st.pump*.85+(.18*Math.sin(show.b*U0*2+pt.phase)))*maxD*motion;
        if(!reduce&&bass>.48&&bassRise>.1){
          pt.v+=(110+160*((k*37%10)/10))*dt*24;
        }
        let acc=(targetD-pt.dist)*52-pt.v*9.5;
        pt.v+=acc*dt;pt.dist+=pt.v*dt;
        if(pt.dist<0){pt.dist=0;pt.v*=-.35;}
        if(pt.dist>maxD*1.25){pt.dist=maxD*1.25;pt.v*=-.4;}
        // Aim mostly inward toward the room from the edge speaker
        let fanAng=(sIdx===0?0:U0)+(Math.sin(pt.phase+show.time*.9)*1.05);
        let px=coneX+Math.cos(fanAng)*pt.dist;
        let py=coneY+Math.sin(fanAng)*pt.dist*.72;
        let alpha=R((.22+st.pump*.72)*(1-pt.dist/(maxD*1.35)));
        if(alpha<.05)continue;
        t.globalAlpha=alpha;
        if(pt.kind===0){
          t.fillStyle="#ffd8b4";
          t.fillRect(px-pt.sz*.5,py-pt.sz*.5,pt.sz,pt.sz);
        }else if(pt.kind===1){
          t.fillStyle="#ff3b22";
          t.beginPath();t.arc(px,py,pt.sz*.7,0,U0*2);t.fill();
        }else{
          // Small acoustic arc/ring fragment
          t.strokeStyle="#ff8460";
          t.lineWidth=1.2;
          t.beginPath();t.arc(px,py,pt.sz*1.35,fanAng-.6,fanAng+.6);t.stroke();
        }
      }
      t.restore();
    }

    // --- 3. Plants: vibrating wall ivy + dark club-lit potted plants that shake & hop on heavy bass ---
    // 3a. Wall ivy clusters on the upper-left wall (marker 3) blended into the club's crimson-dark lighting
    {
      let vib=(beatSin*(2.5+bass*6.2)+Math.sin(show.time*31)*bass*3.5)*motion;
      let ivyX=w*(tall?.022:.016),ivyY=h*(tall?.255:.28),ivyS=Pt(w,h)*(tall?.068:.058);
      t.save();
      // Dark climbing vine stem
      t.strokeStyle="rgba(32,12,10,0.85)";t.lineWidth=Ft(1.5,ivyS*.09);
      t.beginPath();t.moveTo(ivyX,ivyY-ivyS*.3);t.quadraticCurveTo(ivyX+ivyS*.3+vib*.5,ivyY+ivyS*1.1,ivyX+ivyS*.08+vib*.8,ivyY+ivyS*2.5);t.stroke();
      for(let f=0;f<6;f++){
        let fx=ivyX+ivyS*(.12+(f%2)*.22)+vib*(.12+f*.04);
        let fy=ivyY+f*ivyS*.42;
        let ang=.25+(f%2?.42:-.28)+(vib*.04)*(f%2?1:-1);
        t.save();t.translate(fx,fy);t.rotate(ang);
        let lg=t.createLinearGradient(0,0,ivyS*.75,0);
        lg.addColorStop(0,"#141810");lg.addColorStop(.65,"#25301a");lg.addColorStop(1,"#5a1d14");
        t.fillStyle=lg;
        t.strokeStyle="rgba(255,68,42,"+(.22+.38*bass).toFixed(2)+")";
        t.lineWidth=.9;
        // Pointed ivy leaf silhouette
        t.beginPath();
        t.moveTo(0,0);
        t.quadraticCurveTo(ivyS*.28,-ivyS*.24,ivyS*.72,0);
        t.quadraticCurveTo(ivyS*.28,ivyS*.24,0,0);
        t.fill();t.stroke();
        t.restore();
      }
      t.restore();
    }
    // 3b. Two PS2 club-lit potted plants (left & right near speakers) — vibrate to beat & hop on heavy bass!
    let potBaseY=h*(tall?.59:.595),potSize=Pt(w,h)*(tall?.048:.042);
    if(!reduce&&bass>.50&&bassRise>.11){
      let both=show.impact>.22||bass>.75;
      for(let k=0;k<2;k++){
        let pt=this.pots[k];
        if((both||k===this.potTurn)&&pt.y>=0&&pt.cd<=0){
          pt.vy=-(195+bass*175)*(potSize/36);
          pt.cd=.26;
          pt.dust=1;
        }
      }
      this.potTurn=1-this.potTurn;
    }
    for(let k=0;k<2;k++){
      let pt=this.pots[k];
      pt.cd=Math.max(0,pt.cd-dt);
      pt.dust=Math.max(0,pt.dust-dt*3.0);
      if(!reduce){
        let wasAir=pt.y<0;
        pt.vy+=1120*(potSize/36)*dt;
        pt.y+=pt.vy*dt;
        if(pt.y>=0){
          if(wasAir){pt.squash=.30;pt.dust=1;}
          pt.y=0;pt.vy=0;
        }
        pt.squash+=(0-pt.squash)*Math.min(1,dt*14);
        pt.rot=pt.y<0?(k===0?-1:1)*Math.min(.26,Math.abs(pt.y)/(potSize*2.4)):0;
      }
      let px=w*(k===0?(tall?.058:.045):(tall?.942:.955));
      let py=potBaseY+pt.y;
      let shakeX=(Math.sin(show.time*26+k*2.1)*bass*3.4+beatSin*1.7)*motion;
      let leafVib=(Math.sin(show.b*U0*2+k*1.5)*.09+bass*.18*Math.sin(show.time*33+k))*motion;

      // Ground shadow (shrinks when pot hops into the air)
      let airFrac=R(Math.abs(pt.y)/(potSize*1.8));
      t.save();
      t.fillStyle="rgba(6,1,2,"+(.55*(1-airFrac*.65)).toFixed(2)+")";
      t.beginPath();t.ellipse(px,potBaseY+potSize*.46,potSize*.56*(1-airFrac*.35),potSize*.14*(1-airFrac*.35),0,0,U0*2);t.fill();
      t.restore();

      // Landing dust puff
      if(pt.dust>.05&&!reduce){
        t.save();t.globalAlpha=pt.dust*.5;t.fillStyle="#ffaa80";
        for(let d0=-1;d0<=1;d0+=2){
          t.beginPath();t.arc(px+d0*potSize*(.45+(1-pt.dust)*.52),potBaseY+potSize*.44,potSize*.15*pt.dust,0,U0*2);t.fill();
        }
        t.restore();
      }
      t.save();
      t.translate(px+shakeX,py);
      t.rotate(pt.rot);
      t.scale(1+pt.squash,1-pt.squash*.75);
      // Layered tropical fronds shaded in moody PS2 club greens with warm red/amber rim highlights
      for(let l0=-4;l0<=4;l0++){
        let la=l0*.31+leafVib*(l0%2?1:-1.25);
        let len=potSize*(1.08-Math.abs(l0)*.095);
        t.save();t.translate(l0*potSize*.06,-potSize*.32);t.rotate(la);
        let fg=t.createLinearGradient(0,0,0,-len);
        fg.addColorStop(0,"#10190c");
        fg.addColorStop(.55,Math.abs(l0)%2?"#243d18":"#192c12");
        fg.addColorStop(1,"#52301a");
        t.fillStyle=fg;
        t.strokeStyle="rgba(255,95,52,"+(.22+.42*bass).toFixed(2)+")";
        t.lineWidth=.95;
        t.beginPath();
        t.moveTo(0,0);
        t.quadraticCurveTo(-potSize*.16,-len*.52,0,-len);
        t.quadraticCurveTo(potSize*.16,-len*.52,0,0);
        t.fill();t.stroke();
        t.restore();
      }
      // Dark red-lit terracotta pot with PS2 specular edge
      let pw0=potSize*.56,ph0=potSize*.64;
      let pg=t.createLinearGradient(-pw0,0,pw0,0);
      pg.addColorStop(0,"#1e0806");pg.addColorStop(.32,"#682014");pg.addColorStop(.68,"#3d110a");pg.addColorStop(1,"#140404");
      t.fillStyle=pg;
      t.beginPath();
      t.moveTo(-pw0,-ph0*.42);t.lineTo(pw0,-ph0*.42);
      t.lineTo(pw0*.72,ph0*.56);t.lineTo(-pw0*.72,ph0*.56);
      t.closePath();t.fill();
      t.strokeStyle="rgba(255,86,52,0.48)";t.lineWidth=1.1;t.stroke();
      // Pot rim lip
      t.fillStyle="#7a2616";
      t.fillRect(-pw0*1.08,-ph0*.56,pw0*2.16,ph0*.18);
      t.strokeRect(-pw0*1.08,-ph0*.56,pw0*2.16,ph0*.18);
      t.restore();
    }
  }
}

var On=class{
  constructor(){
    this.director=new LightingDirector();
    this.auto=this.level=2;this.fast=0;
    this.atmosphere=new Atmosphere(rt("atmosphere"));
    this.reflections=new Reflections(rt("reflect"));
    this.grain=new FilmGrain(rt("grain"));
    this.pyro=new PyroShow(rt("pyro"));
    this.hitFx=new HitFX();this.tapFx="default";this.handFx="none";
    this.stageFx=new StageFX();
    this.anticipate=[0,0,0,0];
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
    this.heat=.35,this.glow=Array(z).fill(-1e3),this.scored=Array(z).fill(!1),this.pressure=Array(z).fill(.65),this.lastLight=this.lastCrowd=this.lastFrame=-100,this.layer=null,this.hitFx?.reset(),this.stageFx?.reset()
  }
  quality(e){
    this.low!==e&&(this.low=e,this.resize())
  }
  setPixelLook(v){
    v=Math.max(0,Math.min(100,Number(v)||0));
    if(this.pixelLook!==v){this.pixelLook=v;this.resize();}
  }
  strike(e,n=!1,q=0){
    this.scored[e]=n,this.glow[e]=performance.now();
    this.hitFx?.press(e,this.p,this.accent,H?.hitFlash??2,!!H?.reduce,this.tapFx);
    if(q>0)this.hitFx?.shatter(e,q,this.p,this.accent,H?.hitFlash??2,!!H?.reduce,this.tapFx);
  }
  shatter(e,q=2){
    this.hitFx?.shatter(e,q,this.p,this.accent,H?.hitFlash??2,!!H?.reduce,this.tapFx);
  }
  popup(e,q,pts){
    this.hitFx?.popup(e,q,pts,this.p,!!H?.reduce);
  }
  pressEffect(e){
    this.hitFx?.press(e,this.p,this.accent,H?.hitFlash??2,!!H?.reduce,this.tapFx);
  }
  resize(){
    let e=rt("stage").getBoundingClientRect(),n=rt("hands").getBoundingClientRect();
    if(!n.width||!e.width)return;
    let{width:s,height:a}=e,o=matchMedia("(max-aspect-ratio:11/10)").matches;
    this.p=Ys(s,a,n.top-e.top,n.width,n.height,o);
    let px=Math.max(0,Math.min(1,(typeof H!=="undefined"&&H.pixelLook!=null?H.pixelLook:this.pixelLook??55)/100));
    let rScale=typeof H!=="undefined"?Math.max(.5,Math.min(1,(H.resScale??100)/100)):1;
    let i=Pt(devicePixelRatio||1,this.low?1.2:2,Math.sqrt(235e4/(s*a)))*rScale;
    let fieldScale=px>0?Pt(i,Ft(.46,1-px*.44)):i;
    let ps2Rig=Pt(this.low?.48:.72,620/s)*(1-px*.46);
    let ps2Back=Pt(this.low?.54:.76,720/s)*(1-px*.44);
    Je(this.rig,s,a*.62,ps2Rig),Je(this.back,s,a,ps2Back),Je(this.field,s,a,fieldScale),Je(this.static,s,a,fieldScale),Je(this.edge,s,a,i),Aa(this.edge,s,a,o);
    let smooth=px<.15;
    for(let ctx of [this.rig,this.back,this.field,this.static,this.fallback])if(ctx)ctx.imageSmoothingEnabled=smooth;
    this.grain.resize(s,a,o);
    this.pyro.resize(s,a,o,this.low,px);
    let r=rt("fans"),fw=Math.max(180,Math.round((o?380:640)*(1-px*.42))),fh=Math.max(96,Math.round((o?192:220)*(1-px*.42)));
    r.width=fw,r.height=fh,Je(this.fallback,fw,fh),this.reset()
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
      if(this.atmosphere.lasers&&(!gpu||!this.atmosphere.lasers.gl))this.atmosphere.lasers.canvas.hidden=true;
      hs(this.rig,this.p,u,this.low,gpu,this.level);
      this.back.clearRect(0,0,c,f);
      Ts(this.back,this.p,d,u,this.low,this.disc,this.deck);
      drawBoothUpgrades(this.back,this.p,this.booth,d,u);
      this.pyro.draw(this.p,u,this.level,o,H.flashes/100);
      this.gpuReflect=!!u&&!this.canvasOnly&&this.reflections.draw(this.p,u,this.rig.canvas,this.atmosphere.canvas,rt("fans"),rt("pyro"),this.glow.map(y=>R(1-(e-y)/244)**2),this.level,o,H.flashes/100);
      if(this.reflections.canvas)this.reflections.canvas.hidden=!this.gpuReflect;
      this.lastLight=e;
    }
    let S=u?.heat??(n?.18+n.energy*.46:.44);
    this.heat+=R(p/350)*(S-this.heat);
    let b=this.glow.map(y=>R(1-(e-y)/244)**2),m=u&&qs(u,this.p.tall);
    if(rt("venue").style.transform=m?.venue??"none",rt("judge").style.transform=m?.counter??"none",rt("room").style.transform=m?.room??"none",rt("fans").style.transform=rt("dance").style.transform=m?.audience??"none",rt("shade").style.opacity=u?(u.dim*.82).toFixed(3):"0",e-this.lastCrowd>=(this.low?55:29)&&(this.crowdDraw(o?d*.22:d,this.heat,.63+this.heat*.59,u?u.impact*.8+u.clap*.17+u.audio.high*.11+u.audio.punch*.14:0,u),this.lastCrowd=e),this.layer!==!!n){
      this.static.clearRect(0,0,c,f),n&&wa(this.static,this.p);
      this.layer=!!n,this.dirty=!0
    }
    if(n||this.dirty||b.some(y=>y>0)||a.some(Boolean)){
      let y=this.field,dt=Math.min(.05,Math.max(.004,p/1e3||.016));
      let held=n?a.map((x,k)=>x||!!n.active[k]):a;
      this.hitFx.updateDepress(dt,held);
      // Compute hand anticipation for notes within 0.24s of strike line
      this.anticipate[0]=this.anticipate[1]=this.anticipate[2]=this.anticipate[3]=0;
      if(n&&!o){
        let notes=n.set.notes,bt=n.set.beat;
        for(let k=0;k<notes.length;k++){
          let m=notes[k];
          if(n.grade.has(m.id))continue;
          let rem=m.b*bt-s;
          if(rem>.01&&rem<.25){
            let v=1-rem/.25;
            if(v>this.anticipate[m.side])this.anticipate[m.side]=v;
          }
        }
      }
      y.clearRect(0,0,c,f);
      if(n&&u)this.stageFx.draw(y,this.p,dt,u,o,H.flashes/100);
      y.drawImage(this.static.canvas,0,0,c,f);
      u&&(Qa(y,this.p,u,this.rig.canvas,b,this.low,this.gpuReflect),u.wave&&Ja(y,this.p,u.wave));
      Va(y,this.p,n,s,b,a,o,this.accent,this.tiles,this.scored,this.hitFx.depress);
      this.hitFx.draw(y,this.p,dt,o);
      n&&Rs(y,this.p,b,held,e,o,u,this.hand,this.pressure,this.anticipate,this.handFx);
      this.dirty=b.some(x=>x>0)||a.some(Boolean)||this.hitFx.depress.some(x=>x>.005)
    }
    this.grain.draw(e,H.grain,o,this.level);
  }
};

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

})();
