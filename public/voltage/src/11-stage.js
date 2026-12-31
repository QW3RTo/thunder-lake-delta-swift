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
  t.save(),Ve(t,e,0,z,0,c),t.fillStyle=le(t,i,l,[0,"#0502049e"],[.2,"#0e040688"],[.64,"#0d030568"],[1,"#08020496"]),t.fill(),t.clip();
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
  let o=e.padWidth/z,i=(n-1.5)/1.5,r=o*.18*i,l=o*.83,c=e.padHeight*.745,f=Pt(l*.08,c*.122),d=s??"#ff1012";
  t.save(),t.translate(e.w/2+(n-1.5)*o,e.padTop-e.bow*.76*i*i),t.rotate(-i*.074);
  let u=(b,m,y,x,k)=>{
    _s(t,-r/2,b,l+m,c,r,.11,f),t.fillStyle=y,t.fill(),x&&Lt(t,x,k)
  },p=Ft(.8,Pt(l,c)*.027);
  if(a){
    t.globalAlpha=a,u(0,0,le(t,0,c,[0,d+"2a"],[1,d+"ed"]),"#ffd8b9",p*1.5),re(t,r/2,c,l*.66,c*.56,"#fff2e3"),t.restore();
    return
  }
  u(c*.28,3*p,"#080003","#1d0a0a",p),u(c*.245,2*p,"#190609","#513438",p*.57),t.shadowColor=d,t.shadowBlur=c*.27,u(c*.19,p,d,d,p*1.6),t.shadowBlur=0,u(c*.135,0,"#0d0105",d+"97",p*.68),u(c*.08,0,"#250305","#0b0103",p),u(0,0,le(t,0,c,[0,"#10090c"],[.42,"#200e10"],[.84,"#361015"],[1,"#481315"]),s??"#de362e",p),t.save(),t.clip(),re(t,0,c*.45,l*.72,c*.75,"#f8e1de28"),re(t,r/2,c,l*.65,c*.46,d+"89");
  let S=jn(680+n);
  for(let b=0;b<l*10;b++)t.fillStyle=S()<.4?"#ffe2ce1a":"#10000555",t.fillRect(l*(S()-.5),S()*c,S()*1.7,S()*1.9);
  t.restore(),re(t,r/2,c*1.2,l*.56,c*.15,d+"ee"),ce(t,r/2-l*.41,c,r/2+l*.41,c,"#ffddd9ca",p*.76),ce(t,r/2-l*.36,c*1.183,r/2+l*.36,c*1.183,"#ffefddc9",p*.79),t.restore()
}
function js(t){
  let e=document.createElement("canvas").getContext("2d");
  return e.canvas.width=440,e.canvas.height=182,e.translate(220,91),e.lineJoin="round",e.beginPath(),e.moveTo(-92,-26),e.lineTo(92,-26),e.lineTo(132,26),e.lineTo(-132,26),e.closePath(),e.shadowColor="#fb0006",e.shadowBlur=32,Lt(e,"#f0000abb",23),e.shadowBlur=11,Lt(e,"#ff0a15",14),e.shadowBlur=0,e.fillStyle=le(e,-25,26,[0,t?"#fa4e46":"#67060e"],[.42,t?"#d32322":"#27030a"],[1,"#ba0009"]),e.fill(),Lt(e,t?"#fff7e7":"#ffcfc5",7),Lt(e,"#ffffff",3.3),ce(e,-89,-18,89,-18,"#fff5ee91",2.4),ce(e,-127,32,127,32,"#ffb3a5b3",3),e.fillStyle=le(e,-23,10,[0,"#ffaf8a57"],[.76,"#ff453239"],[.79,"#ff450900"]),e.fillRect(-87,-21,174,31),e.canvas
}
function Ua(t,e,n,s,a,o,i){
  if(s<=0)return;
  let r=n.side+.5,l=e.at(r,s),c=e.y(s,r),f=e.extent(s)/z*(n.len?.655:.574),d=Pt(e.padHeight*.27,e.width*.045)*(.34+.66*s);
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
    let S=n?.active[p],b=Ft(a[p],S?.92:o[p]?.45:0),m=f(p+.5,1),y=e.y(1,p+.5);
    if(b>.003&&(t.save(),t.globalAlpha=b*(i?.5:1),n&&(c[p]||S)&&(re(t,m,y,u*.75,d*.45,r??"#ff271c"),ce(t,m-u*.31,y,m+u*.31,y,"#fff3ed",Ft(1.6,d*.046))),t.restore(),Ws(t,e,p,r,b)),!n)continue;
    !i&&a[p]>.003&&c[p]&&Za(t,m,y,d,a[p],p);
    let x=n.feedback;
    x&&!x.n&&x.side===p&&s-x.time<.21&&(t.save(),t.globalAlpha=R(1-(s-x.time)/.21),ce(t,m-u*.4,y,m+u*.4,y,"#fc2419",d*.065),t.restore())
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
    this.auto=this.level=2;this.fast=0;
    this.atmosphere=new Atmosphere(rt("atmosphere"));
    this.reflections=new Reflections(rt("reflect"));
    this.grain=new FilmGrain(rt("grain"));
    this.pyro=new PyroShow(rt("pyro"));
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
      this.pyro.draw(this.p,u,this.level,o);
      this.gpuReflect=!!u&&!this.canvasOnly&&this.reflections.draw(this.p,u,this.rig.canvas,this.atmosphere.canvas,rt("fans"),rt("pyro"),this.glow.map(y=>R(1-(e-y)/244)**2),this.level,o,H.flashes/100);
      if(this.reflections.canvas)this.reflections.canvas.hidden=!this.gpuReflect;
      this.lastLight=e;
    }
    let S=u?.heat??(n?.18+n.energy*.46:.44);
    this.heat+=R(p/350)*(S-this.heat);
    let b=this.glow.map(y=>R(1-(e-y)/244)**2),m=u&&qs(u,this.p.tall);
    if(rt("venue").style.transform=m?.venue??"none",rt("judge").style.transform=m?.counter??"none",rt("room").style.transform=m?.room??"none",rt("fans").style.transform=rt("dance").style.transform=m?.audience??"none",rt("shade").style.opacity=u?(u.dim*.82).toFixed(3):"0",e-this.lastCrowd>=(this.low?55:29)&&(this.crowdDraw(o?d*.22:d,this.heat,.63+this.heat*.59,u?u.impact*.8+u.clap*.17+u.audio.high*.11+u.audio.punch*.14:0,u),this.lastCrowd=e),this.layer!==!!n){
      this.static.clearRect(0,0,c,f),n&&wa(this.static,this.p);
      for(let y=0;y<z;y++)Ws(this.static,this.p,y,this.accent);
      this.layer=!!n,this.dirty=!0
    }
    if(n||this.dirty||b.some(y=>y>0)||a.some(Boolean)){
      let y=this.field;
      y.clearRect(0,0,c,f),y.drawImage(this.static.canvas,0,0,c,f),u&&(Qa(y,this.p,u,this.rig.canvas,b,this.low,this.gpuReflect),u.wave&&Ja(y,this.p,u.wave)),Va(y,this.p,n,s,b,a,o,this.accent,this.tiles,this.scored),n&&Rs(y,this.p,b,a.map((x,k)=>x||!!n.active[k]),e,o,u,this.hand,this.pressure),this.dirty=b.some(x=>x>0)||a.some(Boolean)
    }
    this.grain.draw(e,H.grain,o,this.level);
  }
};
