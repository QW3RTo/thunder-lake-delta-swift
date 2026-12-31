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
