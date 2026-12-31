[... earlier output omitted: 5056 lines, 280164 characters dropped from the start ...]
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
    let i=Pt(devicePixelRatio||1,this.low?1.2:2,Math.sqrt(235e4/(s*a)));
    let ps2Rig=Pt(this.low?.48:.72,620/s),ps2Back=Pt(this.low?.54:.76,720/s);
    Je(this.rig,s,a*.62,ps2Rig),Je(this.back,s,a,ps2Back),Je(this.field,s,a,i),Je(this.static,s,a,i),Je(this.edge,s,a,i),Aa(this.edge,s,a,o);
    this.grain.resize(s,a,o);
    this.pyro.resize(s,a,o,this.low);
    let r=rt("fans");
    r.width=o?380:640,r.height=o?192:220,Je(this.fallback,o?380:640,o?192:220),this.reset()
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

var I=t=>document.getElementById(t),so="voltage.four.v6",H={volume:94,muted:!1,music:!0,offset:0,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches,lite:!1,graphics:-1,flashes:70,grain:2,difficulty:"Normal",tutorialSeen:!1,track:Mt[0].id,playable:Mt[0].id,sfx:94,noteSpeed:1,padSize:"comfort",hitFlash:2,autoPause:!0,haptics:!0,...Object.fromEntries(Mt.map(t=>[t.id,0]))};
try{
  let t=JSON.parse(localStorage.getItem(so))||JSON.parse(localStorage.getItem("voltage.basement.v4"))||{};
  for(let e of Object.keys(H))typeof t[e]==typeof H[e]&&(H[e]=t[e])
}catch{}
if(H.lite)H.graphics=0;
if(![-1,0,1,2,3].includes(H.graphics))H.graphics=-1;
if(![0,35,70,100].includes(H.flashes))H.flashes=70;
if(![0,1,2,3].includes(H.grain))H.grain=2;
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
  I("sound").querySelector("use").setAttribute("href",H.muted?"#silent":"#speaker"),I("sound").setAttribute("aria-label",H.muted?"Unmute":"Mute"),I("volume").value=H.muted?0:H.volume,I("volume").style.setProperty("--value",I("volume").value+"%"),F(I("volValue"),I("volume").value+"%"),I("offset").value=H.offset,I("offset").style.setProperty("--value",(H.offset+150)/5.5+"%"),F(I("offValue"),(H.offset>0?"+":"")+H.offset+" ms"),I("musicEnabled").checked=H.music,I("reduce").checked=H.reduce,I("lite").value=H.graphics,I("flashes").value=H.flashes,I("grainLevel")&&(I("grainLevel").value=H.grain),I("sfx").value=H.sfx,I("sfx").style.setProperty("--value",H.sfx+"%"),F(I("sfxValue"),H.sfx+"%"),I("noteSpeed").value=H.noteSpeed,I("padSize").value=H.padSize,I("hitFlash").value=H.hitFlash,I("autoPause").checked=H.autoPause,I("haptics").checked=H.haptics,lt.level=H.graphics<0?lt.auto:H.graphics,I("stage").toggleAttribute("data-reduce",H.reduce),I("stage").toggleAttribute("data-no-flash",H.flashes===0),I("stage").toggleAttribute("data-lite",H.lite||Be),I("stage").dataset.padSize=H.padSize,H.reduce&&e0.stopMotion(),lt.quality(H.lite||Be),Wt&&Wt.level.gain.setTargetAtTime(H.muted?0:H.volume/100,Y.currentTime,.012),Bt(),s0()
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
    Xt=t,e?nt.restart(Fe):(nt=new qe(a,Ya),Fe=0);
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
  I("judge").classList.toggle("count",r),l?(F(a,In[s.dropped]),F(o,"DROP")):r?(F(a,R(Math.ceil(Yt-n),1,4)),F(o,ge?"DEMO":gt?"REPLAY":"GET READY")):(F(a,s.combo+"\xD7"),F(o,c?In[i.n]:s.active.some(Boolean)?"FILTER":as(s.set,n)));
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
  O==="game"?po(t):O!=="calibration"&&t-eo>(H.lite||Be?48:29)&&(Na(t),eo=t),requestAnimationFrame(mo)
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

})();
