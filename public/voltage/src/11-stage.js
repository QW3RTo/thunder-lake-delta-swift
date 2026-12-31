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
