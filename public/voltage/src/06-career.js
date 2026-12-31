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
