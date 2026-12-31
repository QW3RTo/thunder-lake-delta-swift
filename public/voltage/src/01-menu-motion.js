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
