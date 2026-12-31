var yn=class{
  constructor(e,n){
    this.node=e.createAnalyser(),this.node.fftSize=2048,this.samples=new Float32Array(this.node.fftSize),this.spectrum=new Uint8Array(1024),this.node.smoothingTimeConstant=.32,this.fs=e.sampleRate,this.state=new b0,n.connect(this.node)
  }
  read(e,n){
    this.node.getFloatTimeDomainData(this.samples);
    let s=ko(this.samples,this.fs);
    const state=this.state.follow(s,e,n), bins=this.spectrum;
    this.node.getByteFrequencyData(bins);
    const hz=this.fs/2048;
    let sub=0,snap=0;
    for(let i=1;i*hz<72;i++)sub=Math.max(sub,bins[i]);
    for(let i=Math.ceil(1250/hz);i*hz<3650&&i<bins.length;i++)snap+=bins[i];
    snap*=hz/(2400*255);
    state.sub=R((sub-124)/128);
    state.snap=R((snap-(this.clapFloor??snap))*4);
    this.clapFloor=snap;
    return state
  }
};
function ko(t,e){
  let n=1-Math.exp(-2*Math.PI*105/e),s=1-Math.exp(-2*Math.PI*5e3/e),a=0,o=0,i=0,r=0,l=0;
  for(let f=0;f<t.length;f++){
    let d=t[f];
    a+=n*(d-a),o+=s*(d-o),i+=a*a,r+=(o-a)**2,l+=(d-o)**2
  }
  let c=f=>Math.sqrt(f/Math.max(1,t.length));
  return[R(c(i)*2.45),R(c(r)*3.8),R(c(l)*20)]
}
var Et=Object.freeze({low:0,mid:0,high:0,pulse:0,punch:0,level:0,pan:0,age:1}),b0=class{
  constructor(){
    this.last=-1/0,this.onset=-1/0,this.levels=Et
  }
  follow([e,n,s],a,o){
    let i=a-this.last;
    (i<0||i>.32)&&(this.levels=Et,this.onset=-1/0);
    let r=this.levels,l=T=>Math.exp(-Math.max(0,i)/T),c=Math.max(e,r.low*l(.11)),f=Math.max(n,r.mid*l(.082)),d=Math.max(s,r.high*l(.069)),u=Math.max(0,e-r.low),p=R((u-.043)*3.2)*R((e-.095)*2.1),S=a-this.onset>.115&&p>.12;
    S&&(this.onset=a);
    let b=Math.max(S?p:0,r.punch*l(.098)),m=o-Math.floor(o),y=R(.58*c+.45*f+.32*d),x=Math.max(b,Math.exp(-5.3*m)*(.83*c+.17*y)),k=.7*Math.sin(o*Math.PI/4)+.3*Math.sin(o*Math.PI/2+.24);
    return this.last=a,this.levels={low:c,mid:f,high:d,pulse:x,punch:b,level:y,pan:k,age:Math.min(1,a-this.onset)},this.levels
  }
};
function vn(t,e,n=0){
  let{age:s,low:a,punch:o,pulse:i}=t,r=Math.max(o,n*.86,.5*i*a),l=r+.16*a*a,c=l*(.54*Math.sin(e*47)+.46*Math.cos(e*72)),f=o*Math.cos(s*58)+(l-o)*Math.sin(e*49)+.28*i,d=l*Math.sin(e*37+.5),u=1+.035*i+.015*a*a+.022*r;
  return{x:c,y:f,twist:d,zoom:u}
}
function Ye(t,e=1){
  let n=(.86*t.x*e).toFixed(3),s=(1.13*t.y*e).toFixed(3),a=(.52*t.twist*e).toFixed(3),o=(1+(t.zoom-1)*e).toFixed(4);
  return"translate3d("+n+"cqmin,"+s+"cqmin,0) rotate("+a+"deg) scale("+o+")"
}
function rs(t){
  let e=atob(t),n=new Uint8Array(e.length);
  for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);
  return n.buffer
}
async function ls(t){
  let e=await S0(t,"kit","assets/audio/kit.wav"),n=e.sampleRate;
  function s(a,o){
    let i=t.createBuffer(e.numberOfChannels,Math.round(o*n),n),r=Math.round(a*n);
    for(let l=0;l<e.numberOfChannels;l++)i.copyToChannel(e.getChannelData(l).subarray(r,r+i.length),l);
    return i
  }
  return{clap:s(0,.187),snap:s(.187,.066)}
}
function kn(t,e,n=1){
  let s=t.createGain();
  return s.gain.value=n,s.connect(e),s
}
function cs(t){
  let e=t.createWaveShaper(),n=new Float32Array(4097);
  for(let o=0;o<n.length;o++){
    let i=(o/2048-1)*2,r=Math.abs(i);
    n[o]=Math.sign(i)*(r<.71?r:.71+.255*Math.tanh((r-.71)/.255))
  }
  e.curve=n;
  let s=kn(t,t.destination,.85);
  return e.connect(s),{input:kn(t,e,.5),level:s}
}
function Mo(t,e,n){
  e={...e,notes:e.audioNotes??e.notes};
  let{sampleRate:s,numberOfChannels:a,length:o}=n,i=t.createBuffer(a,o,s),r=[];
  for(let f=0;f<a;f++)i.copyToChannel(n.getChannelData(f),f);
  let l=f=>Math.min(o,Math.round(f*e.beat*s)),c=1-Math.exp(-2*Math.PI*210/s);
  for(let f=0;f<e.notes.length;){
    let d=e.notes[f++],u=e.notes[f]?.b===d.b;
    u&&f++;
    let p=l(d.b),S=d.len||(d.sound==="C"?.35:.55),m=l(Math.min(d.b+S,e.notes[f]?.b??e.duration))-p,y=t.createBuffer(a,m,s),x=u?t.createBuffer(a,m,s):null;
    r.push(y),x&&r.push(x);
    for(let k=0;k<a;k++){
      let T=i.getChannelData(k),w=y.getChannelData(k),P=x?.getChannelData(k),L=0;
      for(let h=0;h<m;h++){
        let g=T[p+h];
        L+=(g-L)*c;
        let K=Math.min(1,h/(s*.0015),(m-h-1)/(s*.028))*(d.len?.86:.94),B=u||d.len?g:d.side<2?L+(g-L)*.63:g-L*.59;
        w[h]=(u?L:B)*K,P&&(P[h]=(g-L)*K),T[p+h]-=B*K
      }
    }
  }
  return{id:e.mode,master:n,backing:i,slices:r}
}
async function S0(t,e,n){
  let s=document.getElementById("mp3-"+e),a;
  if(s)a=rs(s.textContent);else{
    let o=new AbortController,i=setTimeout(()=>o.abort(),2e4);
    try{
      let r=await fetch(e==="kit"?n:"assets/audio/"+e+".mp3",{signal:o.signal});
      if(!r.ok)throw Error("Could not load "+n);
      a=await r.arrayBuffer()
    }finally{
      clearTimeout(i)
    }
  }
  return t.decodeAudioData(a)
}
function renderSynthTrack(ctx,chart){
  let sr=ctx.sampleRate||44100,dur=chart.duration*chart.beat,len=Math.max(1,Math.round(dur*sr));
  let buf=ctx.createBuffer(2,len,sr),L=buf.getChannelData(0),R0=buf.getChannelData(1);
  let rec=chart.record,syn=rec.synth||{root:40,scale:[0,3,5,7,10,12],style:"tech",acid:.3,cutoff:1300};
  let beatS=chart.beat*sr,midiHz=m=>440*Math.pow(2,(m-69)/12);
  let seed=0;for(let c of rec.id)seed=(seed*31+c.charCodeAt(0))>>>0;
  let rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  let isBreak=b=>rec.breaks.some(([a,z0])=>b>=a&&b<z0);
  // Pre-build a deterministic bass & arp pattern per track
  let bassPat=Array.from({length:16},(_,i)=>syn.scale[(i*3+Math.floor(rnd()*3))%syn.scale.length]);
  let arpPat=Array.from({length:16},(_,i)=>syn.scale[(i*2+Math.floor(rnd()*4))%syn.scale.length]+12);
  let hard=syn.style==="hard"||syn.style==="peak";
  let deep=syn.style==="deep"||syn.style==="prog"||syn.style==="melodic";

  // 1. Render per-beat drums (909 kick, crisp clap/snare, offbeat open/closed hats)
  for(let b=0;b<chart.duration;b++){
    let inBrk=isBreak(b),inIntro=b<rec.intro,inBuild=b>=rec.drop-4&&b<rec.drop,inDrop=b>=rec.drop;
    let start=Math.round(b*beatS);
    // Four-on-the-floor kick (skip during breaks except buildup rolls)
    if((!inBrk&&!inIntro)||inBuild){
      let kLen=Math.min(len-start,Math.round(sr*.28));
      let f0=hard?168:142,fEnd=hard?44:48,drive=hard?1.9:1.35;
      let ph=0;
      for(let i=0;i<kLen;i++){
        let t=i/sr,env=Math.exp(-t*(hard?11:13));
        let f=fEnd+(f0-fEnd)*Math.exp(-t*38);
        ph+=2*Math.PI*f/sr;
        let v=Math.tanh(Math.sin(ph)*drive)*env*(inDrop?.68:.56);
        L[start+i]+=v;R0[start+i]+=v;
      }
    }
    // Snare/clap on beats 2 & 4 (plus buildup 8th/16th snare roll)
    let clapHits=(!inBrk&&b%2===1)?[0]:inBuild?[0,.5,.75]:[];
    for(let off of clapHits){
      let s0=Math.round((b+off)*beatS),cLen=Math.min(len-s0,Math.round(sr*.16));
      let lp=0;
      for(let i=0;i<cLen;i++){
        let t=i/sr,env=Math.exp(-t*28)*(1+.35*Math.exp(-Math.abs(t-.012)*420));
        let n=(rnd()*2-1);lp+=(n-lp)*.42;
        let v=(n-lp)*.34*env*(inBuild?.75:1);
        L[s0+i]+=v*.95;R0[s0+i]+=v*1.05;
      }
    }
    // Crisp offbeat hi-hats (every 8th & 16th groove)
    for(let sub=0;sub<4;sub++){
      if(inBrk&&sub%2===1)continue;
      let s0=Math.round((b+sub*.25)*beatS),open=sub===2;
      let hLen=Math.min(len-s0,Math.round(sr*(open?.11:.042)));
      let prev=0;
      for(let i=0;i<hLen;i++){
        let t=i/sr,env=Math.exp(-t*(open?24:75));
        let n=(rnd()*2-1),hp=n-prev;prev=n;
        let g=(open?.18:.09)*(inDrop?1.15:.9);
        L[s0+i]+=hp*g*env*(sub%2?.85:1.1);
        R0[s0+i]+=hp*g*env*(sub%2?1.1:.85);
      }
    }
  }

  // 2. Render driving bassline / 303 acid line on 16th grid
  let lpL=0,lpR=0,resL=0;
  let totalSteps=chart.duration*4,stepS=beatS/4;
  for(let st=0;st<totalSteps;st++){
    let b=st/4;
    if(isBreak(b)&&b<rec.drop-4)continue;
    let s0=Math.round(st*stepS),sLen=Math.min(len-s0,Math.round(stepS*.94));
    let note=syn.root+bassPat[st%16]+(st%8===6&&syn.acid>.4?12:0);
    let hz=midiHz(note),inDrop=b>=rec.drop;
    let ph=0,ac=syn.acid||0;
    let cutBase=syn.cutoff*(inDrop?1.35:1)*(1+.55*Math.sin(b*.35));
    for(let i=0;i<sLen;i++){
      let t=i/sr,env=Math.min(1,t*280)*Math.exp(-t*(ac>.4?9.5:6.5));
      ph=(ph+hz/sr)%1;
      let saw=ph*2-1,sub=Math.sin(ph*Math.PI*2);
      let raw=ac>.4?(saw*.72+sub*.28):(sub*.58+saw*.42);
      let fc=Math.min(sr*.42,Math.max(120,cutBase*(.35+1.4*env)));
      let alpha=1-Math.exp(-2*Math.PI*fc/sr);
      // Resonant lowpass for acid squelch
      let fb=ac*1.35*(lpL-resL);
      lpL+=alpha*(raw-fb-lpL);resL+=alpha*.6*(lpL-resL);
      let v=Math.tanh(lpL*(1.2+ac*1.5))*env*(inDrop?.36:.28);
      // Sidechain duck on kick beats
      let beatFrac=b-Math.floor(b)+(i/beatS);
      let duck=Math.min(1,Math.pow(beatFrac%1,.32)*1.15);
      L[s0+i]+=v*duck;R0[s0+i]+=v*duck;
    }
  }

  // 3. Render house/techno chord stabs, pads & arps for stereo width and musical identity
  let chordSteps=deep?4:2;
  for(let b=0;b<chart.duration;b+=chordSteps){
    let s0=Math.round(b*beatS),inBuild=b>=rec.drop-4&&b<rec.drop,inDrop=b>=rec.drop;
    let cLen=Math.min(len-s0,Math.round(beatS*(deep?3.6:1.4)));
    let deg=(Math.floor(b/chordSteps)%4);
    let rootN=syn.root+12+syn.scale[deg%syn.scale.length];
    let freqs=[midiHz(rootN),midiHz(rootN+3),midiHz(rootN+7),midiHz(rootN+10)];
    let phs=[0,0,0,0];
    for(let i=0;i<cLen;i++){
      let t=i/sr,env=Math.min(1,t*(deep?12:120))*Math.exp(-t*(deep?1.1:4.2));
      let sL=0,sR=0;
      for(let f=0;f<4;f++){
        phs[f]=(phs[f]+freqs[f]*(1+(f-1.5)*.0025)/sr)%1;
        let w=deep?Math.sin(phs[f]*Math.PI*2)*.65+(phs[f]*2-1)*.35:(phs[f]*2-1);
        if(f%2===0)sL+=w;else sR+=w;
      }
      let amp=(inDrop?.16:inBuild?.19:.13)*env;
      L[s0+i]+=sL*amp;R0[s0+i]+=sR*amp;
    }
  }

  // 4. Melodic/progressive/techno 8th-note synth arp + build riser
  for(let st=0;st<chart.duration*2;st++){
    let b=st/2,inDrop=b>=rec.drop,inBuild=b>=rec.drop-4&&b<rec.drop;
    if(!inDrop&&!inBuild&&b<rec.intro)continue;
    let s0=Math.round(b*beatS),aLen=Math.min(len-s0,Math.round(beatS*.44));
    let hz=midiHz(syn.root+arpPat[st%16]+(inDrop?12:0));
    let ph=0;
    for(let i=0;i<aLen;i++){
      let t=i/sr,env=Math.min(1,t*200)*Math.exp(-t*11);
      ph=(ph+hz/sr)%1;
      let v=((ph<.5?1:-1)*.35+Math.sin(ph*Math.PI*2)*.65)*env*(inDrop?.14:.09);
      let pan=.5+.35*Math.sin(st*.7);
      L[s0+i]+=v*(1-pan*.5);R0[s0+i]+=v*(.5+pan*.5);
    }
  }

  // Soft master limiter so stereo output is punchy, loud, and clip-free
  for(let i=0;i<len;i++){
    L[i]=Math.tanh(L[i]*1.15)*.92;
    R0[i]=Math.tanh(R0[i]*1.15)*.92;
  }
  return buf;
}
async function fs(t,e){
  let n=e.record.synth?renderSynthTrack(t,e):await S0(t,e.mode,"subshift/"+ns(e.record));
  if(Math.abs(n.duration-e.duration*e.beat)>.12)throw Error("Wrong recording duration");
  return Mo(t,e,n)
}
var Ne=class{
  constructor(e,n,s,a,o=0,i=!1){
    this.ctx=e,this.bus=kn(e,s),this.set=a,this.start=o,this.kit=n,this.original=i,this.active=new Set,this.holds=new Map
  }
  audioFrame(){
    let e=this.now;
    return e<this.start*this.set.beat?Et:(this.meter??=new yn(this.ctx,this.bus),this.meter.read(e,e/this.set.beat))
  }
  get now(){
    return this.ctx.currentTime-this.t0
  }
  play(e,n,s=1,a=0){
    let o=this.ctx.createBufferSource();
    o.buffer=e;
    let i=kn(this.ctx,this.bus,s);
    return o.connect(i),this.active.add(o),o.onended=()=>{
      this.active.delete(o),i.disconnect()
    },o.start(n,a),i.gain
  }
  begin(e){
    this.t0=e;
    let n=this.set.beat,s=this.start*n,a=e+s,o=this.kit.song;
    for(let r=4;r>0;r--){
      let l=a-r*n;
      l>=this.ctx.currentTime&&this.play(this.kit.snap,l,r===4?.72:.52)
    }
    let i=this.ctx.sampleRate;
    this.zeroFrame=Math.round(a*i)-Math.round(s*i),this.play(this.original?o.master:o.backing,Math.round(a*i)/i,1,Math.round(s*i)/i);
    // Notes removed from an easier chart still belong to the song. Play their
    // slices automatically so the backing track stays complete.
    if(!this.original&&this.set.audioNotes&&o?.slices){
      const playable=new Set(this.set.notes.map(note=>note.id));
      for(const note of this.set.audioNotes){
        if(playable.has(note.id))continue;
        const slice=o.slices[note.id];
        if(!slice)continue;
        const at=note.b*n;
        if(at+slice.duration<=s+1e-4)continue;
        const offset=Math.max(0,s-at);
        const when=(this.zeroFrame+Math.round(at*i))/i;
        if(when+slice.duration-offset<this.ctx.currentTime)continue;
        this.play(slice,Math.max(when,this.ctx.currentTime),1,offset+Math.max(0,this.ctx.currentTime-when));
      }
    }
  }
  strike({note:e},n=this.ctx.currentTime){
    if(this.original)return;
    let s=this.ctx.sampleRate,a=e.b*this.set.beat;
    Math.abs(n-this.t0-a)<.5/s&&(n=(this.zeroFrame+Math.round(a*s))/s);
    let o=this.play(this.kit.song.slices[e.id],n);
    e.len&&this.holds.set(e.id,o)
  }
  grade({note:e,tail:n},s=this.ctx.currentTime){
    if(!n||!e)return;
    let a=this.holds.get(e.id);
    a&&a.setTargetAtTime(0,s,.008),this.holds.delete(e.id)
  }
  stop(){
    let e=this.ctx.currentTime;
    this.bus.gain.cancelScheduledValues(e),this.bus.gain.setTargetAtTime(0,e,.006);
    for(let n of this.active)n.stop(e+.035);
    this.holds.clear(),setTimeout(()=>this.bus.disconnect(),75)
  }
};
function ds(t){
  if(Math.abs(t-45)>.08)throw Error("Unexpected menu track duration");
  let n=t>45+.02?1105/48e3:0;
  return{lead:n,length:Math.min(45,t-n)}
}
var $0=64;
function Bn(t,e=0,n=t.duration){
  let s=t.sampleRate,a=t.getChannelData(0),o=t.getChannelData(t.numberOfChannels-1),i=1-Math.exp(-2*Math.PI*105/s),r=1-Math.exp(-2*Math.PI*5e3/s),l=new Float32Array(Math.ceil(n*$0)*3),c=0,f=0,d=Math.round(e*s);
  for(let u=0;u<l.length;u+=3){
    let p=Math.min(t.length,Math.round((e+(u/3+1)/$0)*s)),S=Math.max(1,p-d),b=0,m=0,y=0;
    for(;d<p;d++){
      let x=.5*(a[d]+o[d]);
      c+=(x-c)*i,f+=(x-f)*r,b+=c*c,m+=(f-c)**2,y+=(x-f)**2
    }
    l[u]=Math.min(1,Math.sqrt(b/S)*1.95),l[u+1]=Math.min(1,Math.sqrt(m/S)*3),l[u+2]=Math.min(1,Math.sqrt(y/S)*18),u>0&&(l[u]=Math.max(l[u],l[u-3]*.86),l[u+1]=Math.max(l[u+1],l[u-2]*.82),l[u+2]=Math.max(l[u+2],l[u-1]*.77))
  }
  return l
}
