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
