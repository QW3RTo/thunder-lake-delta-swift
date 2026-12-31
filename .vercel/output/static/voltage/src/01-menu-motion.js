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
