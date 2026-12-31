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
