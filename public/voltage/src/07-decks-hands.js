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
