// One transport for all fixtures. Times below are chart beats, not display frames.
class LightingDirector {
  constructor(){
    this.bands=new Float32Array(2);
    this.last=-Infinity;
  }
  update(show,game,flash){
    const {record,drop,duration}=game.set, b=show.b, age=b-drop;
    const seek=this.game!==game||b<this.last||b-this.last>1;
    if(this.game!==game){
      this.game=game;
      let end=duration;
      for(const [a,z] of record.breaks) if(z===duration)end=a;
      this.final=Math.max(drop+8,Math.floor((end-6)/4)*4);
      this.end=end;
      this.seed=Mt.indexOf(record);
    }
    const dt=seek?0:b-this.last;
    this.last=b;
    let rest=0,returnBeat=-100;
    for(const [a,z] of record.breaks){
      if(a>=drop-8&&z===drop)continue;
      if(b>=a&&b<z)rest=ve(b-a)*ve((z-b)*1.5);
      if(z<=b&&z-a>=4)returnBeat=z;
    }
    const build=ve((age+8)/8)*(1-ve(age/.45)), final=b-this.final;
    const climax=ve((final+.5)/.8)*(1-ve(b-this.end));
    const dropLevel=ve((age+.1)/.4)*(1-ve((age-6)/2));
    const intro=1-ve((b-record.intro+2)/2);
    this.phase=b<record.intro?'intro':age<0&&age>=-8?'build':rest>0?'breakdown':
      age>=0&&age<8?'drop':final>=0&&b<this.end?'final':'groove';
    const a=show.audio, bins=this.bands;
    const slow=seek?1:1-Math.exp(-dt*2);
    const strength=.28*game.livePrecision+.42*game.energy+.3*R(game.combo/48);
    this.skill=seek?strength:this.skill+(strength-this.skill)*slow;
    this.chain=seek?+!!(game.combo>=24):this.chain+(+(game.combo>=24)-this.chain)*slow;
    // Smooth the non-transient bed even with flashes disabled.
    this.bed=seek?a.level:this.bed+(a.level-this.bed)*slow;
    this.sub=(a.sub||0)*flash;
    this.kick=Math.max(show.kick,a.punch,a.pulse*.78)*flash;
    this.clap=Math.max(show.clap,a.snap||0)*flash;
    this.hat=a.high*flash;
    const bass=Math.max(a.low,show.bass), melody=Math.max(a.mid,show.keys);
    bins[0]+=(bass-bins[0])*(seek?1:1-Math.exp(-dt*5));
    bins[1]+=(melody-bins[1])*(seek?1:1-Math.exp(-dt*3));
    this.bass=bins[0];this.melody=bins[1];
    this.build=build;
    this.finale=climax;
    this.perfect=show.perfect?ve(age*3)*ve((8-age)/2):0;
    this.power=R((.35+.24*this.skill+.17*this.bass+.28*build+.32*dropLevel+.43*climax+
      .12*this.perfect)*(1-.68*intro)*(1-.72*rest));
    this.fog=.28+.38*this.power+.32*build+.12*this.sub;
    this.jet=age>=0&&age<6?age:final>=0&&final<5?final:b-returnBeat;
    this.pressure=age>=0&&age<6?.79+.21*this.perfect:final>=0&&final<5?1:.33;
    this.burst=flash*Math.max(show.impact,final>=0?R(1-final/2)**2:0,age>=0?R(1-age/1.6)**2*.67:0);
    const reduced=typeof H!=='undefined'&&H.reduce;
    const velScale=reduced?.45:1;
    const velocity=(.24+.38*this.power+.24*this.bass+build*1.6+.38*this.perfect)*(show.track==='drift'?.77:1)*velScale;
    this.spin=seek?b*.48+this.seed:this.spin+dt*velocity;
    this.pan=Math.sin(this.spin*.64+this.melody*.58);
    this.spot=.21+.15*this.pan;

    // Laser phrases leave breathing room between short fans and drop moments.
    const bar8=Math.max(0,Math.floor(b/8))+Math.max(0,this.seed);
    const windowEnv=(t,from,to,fade=.8)=>ve((t-from)/fade)*(1-ve((t-(to-fade))/fade));
    const cycle32=((b%32)+32)%32;
    const cycle16=((b%16)+16)%16;
    let fan=0,presence=1,accent=0,pattern=1;
    if(this.phase==='intro'){
      presence=.55;pattern=1;
    }else if(this.phase==='build'){
      presence=.65+.35*build;accent=.65*build;pattern=2;
    }else if(this.phase==='drop'){
      fan=windowEnv(age,-.1,4.6,.4);
      presence=1;accent=.65;pattern=age<8?3:1;
    }else if(this.phase==='final'){
      fan=windowEnv(final,0,3.5,.45);
      presence=.9;accent=.5;pattern=3;
    }else if(this.phase==='breakdown'){
      presence=.7;pattern=1;
    }else{
      const phrase=Math.floor(bar8/4);
      // One four-beat fan every 32 beats, alternating with quieter grooves.
      fan=phrase%2===0?windowEnv(cycle32,8,12,1):0;
      presence=cycle16<10?1:1-.55*windowEnv(cycle16,10,16,1.5);
      accent=1-ve((cycle16-7)/2);
      pattern=[1,2,1,2][Math.floor(cycle32/8)];
    }
    if(reduced)fan*=.6;
    this.laserFan=R(fan);
    this.laserPresence=R(presence);
    this.laserAccent=R(accent);
    this.laserPattern=fan>.02&&this.phase==='groove'?0:pattern;
    this.ledMode=this.phase==='drop'?3:this.phase==='build'?1:this.phase==='breakdown'?2:(bar8%3);

    // Occasional eye glare: when a sweeping laser crosses the camera eye-line (~once per 8 beats, <0.3 Hz).
    const mod8=((b%8)+8)%8;
    const glareWin=(this.phase==='groove'||this.phase==='drop'||this.phase==='final')&&mod8>=.15&&mod8<=1.08;
    const glareEnv=glareWin?Math.sin(((mod8-.15)/.93)*Math.PI)**1.55:0;
    const glareGate=flash*(reduced?.35:1)*(.45+.55*this.power);
    this.glare=R(glareEnv*glareGate*(this.phase==='drop'||this.phase==='final'?1.05:.78));
    this.glareX=.5+(bar8%2?-1:1)*(.27+.045*Math.sin(this.spin*.95+bar8*1.3));
    this.glareY=.29+.05*Math.cos(this.spin*.72+bar8*.9);

    // Safe low-frequency strobes (max 1 pulse per 2 beats -> ~1.06 Hz at 128 BPM, well under 3 Hz).
    const mod2=((b%2)+2)%2;
    const strobeEnv=mod2<.18?Math.pow(1-mod2/.18,2.2):0;
    const strobeGate=(this.phase==='drop'||this.phase==='final'?1:build>.55?.75:0)*flash*(reduced?.25:1);
    this.strobe=R(strobeEnv*strobeGate);

    // Warm tungsten audience blinders on drops, builds, and finales.
    this.blinder=R((dropLevel*.88+climax*.95+build*.55+.25*this.burst)*flash*(reduced?.45:1));

    // Authentic underground flickering neon (steady when flashes=0 or reduced motion).
    const flick=Math.sin(b*19.3+this.seed)*Math.sin(b*7.1+1.4)*Math.sin(b*3.7);
    this.neonFlicker=flash<=.01||reduced?.82:R(.74+.26*(flick>-.35?1:.25));

    // Twinkle / sparkle lights & beat-synced par washes.
    this.twinkle=R((this.phase==='breakdown'?.95:this.phase==='final'?.88:.42+.45*this.power)*(reduced?.45:1));
    this.parWash=R((.28+.48*this.power+.32*this.bass+.24*this.kick)*(.65+.35*flash));

    // Crowd pyro & flame effects: flame jets, flame bursts, CO2 cryo jets, spark fountains.
    const comboPulse=game.combo>=24&&(((b%4)+4)%4)<1.6?Math.sin((((b%4)+4)%4)/1.6*Math.PI):0;
    const retAge=b-returnBeat;
    const retPulse=retAge>=0&&retAge<2.2?Math.sin((retAge/2.2)*Math.PI):0;
    this.pyroType=(Math.max(0,Math.floor(b/4))+Math.max(0,this.seed))%4;
    const dropFire=age>=0&&age<7.5?ve(age*2.8)*ve((7.5-age)/1.4):0;
    const finalFire=climax*.95;
    this.pyro=R(Math.max(dropFire,finalFire,comboPulse*.78,retPulse*.72)*(reduced?.55:1));
    this.cryo=R((this.jet>=0&&this.jet<4.5?Math.sin(Math.min(1,this.jet/4.5)*Math.PI)*this.pressure:0)+(this.pyroType===2?this.pyro*.85:0));
    this.sparks=R(Math.max(this.pyroType===3?this.pyro:0,dropFire*.75,finalFire*.92,comboPulse*.65)*(reduced?.5:1));
    this.pyroHeat=R(this.pyro*.78+this.sparks*.42+this.blinder*.22);

    // Optional deterministic capture hook (used only by automated screenshot tests).
    const ov=typeof globalThis!=='undefined'&&globalThis.__voltageFxOverride;
    if(ov){
      if(ov.glare!=null){this.glare=R(ov.glare);this.glareX=ov.glareX??.52;this.glareY=ov.glareY??.36;}
      if(ov.laserPattern!=null)this.laserPattern=ov.laserPattern;
      if(ov.laserFan!=null)this.laserFan=R(ov.laserFan);
      if(ov.laserPresence!=null)this.laserPresence=R(ov.laserPresence);
      if(ov.laserAccent!=null)this.laserAccent=R(ov.laserAccent);
      if(ov.pyro!=null)this.pyro=R(ov.pyro);
      if(ov.pyroType!=null)this.pyroType=ov.pyroType;
      if(ov.sparks!=null)this.sparks=R(ov.sparks);
      if(ov.cryo!=null)this.cryo=R(ov.cryo);
      if(ov.strobe!=null)this.strobe=R(ov.strobe);
      if(ov.blinder!=null)this.blinder=R(ov.blinder);
      if(ov.power!=null)this.power=R(ov.power);
      this.pyroHeat=R(this.pyro*.85+this.sparks*.45+this.blinder*.25);
    }

    this.reflection=this.power*(.17+.28*this.kick+.14*this.clap)+.48*this.burst+.28*this.pyroHeat+.22*this.glare;
    // Keep the older room, decks and crowd on the same envelope.
    show.heat=.25*show.heat+.75*this.power;
    show.bass*=flash;show.keys*=flash;
    show.kick*=flash;show.clap*=flash;show.impact*=flash;show.wave*=flash;
    show.dim*=.68;
    show.audio={...a,pan:this.pan,pulse:a.pulse*flash,punch:a.punch*flash,high:this.hat,
      level:this.bed+(a.level-this.bed)*flash,low:this.bass+(a.low-this.bass)*flash,
      mid:this.melody+(a.mid-this.melody)*flash};
    show.director=this;
    return this;
  }
}

function panelLights(ctx,w,h,show,q){
  const d=show.director,step=Math.min(w,h)*.012;
  // 1. Beat-synced par-can wall washes (left & right pillars/walls)
  for(let side=-1;side<=1;side+=2){
    const wx=w*(.5+side*.41),wy=h*(.26+.04*Math.sin(show.b*.78+side));
    const washPulse=d.parWash*(.65+.35*Math.sin(show.b*1.57+side*1.57));
    if(washPulse>.05)U(ctx,ft.red,wx,wy,w*.18,h*.22,washPulse*.46);
  }
  // 2. Flickering underground neon accent tubes along side columns & arch
  const nf=d.neonFlicker;
  ctx.save();
  ctx.globalAlpha=R((.32+.45*d.power)*nf);
  ctx.strokeStyle='#ff3c26';
  ctx.lineWidth=Math.max(1.2,step*.26);
  for(let side=-1;side<=1;side+=2){
    const nx=w*(.5+side*.435);
    ctx.beginPath();
    ctx.moveTo(nx,h*.11);ctx.lineTo(nx-side*w*.022,h*.44);
    ctx.stroke();
    if(q>0)U(ctx,ft.red,nx,h*.27,step*4.5,h*.18,nf*d.power*.32);
  }
  ctx.restore();

  // 3. LED pixel chases / wave patterns along top truss & side strips (4 section modes)
  for(let side=-1;side<=1;side+=2){
    for(let i=0;i<14;i++){
      const v=i/13,x=w*(.5+side*(.04+v*.33)),y=h*(.188+.052*v*v);
      let chase=0;
      if(d.ledMode===0)chase=(.5+.5*Math.cos(v*6.28-show.b*2.1+side*d.pan))**4;
      else if(d.ledMode===1)chase=(.5+.5*Math.sin((1-v)*9.42-show.b*3.14))**3;
      else if(d.ledMode===2)chase=((Math.floor(v*6+show.b*2)+Math.max(0,side))%2)?1:.12;
      else chase=(.5+.5*Math.cos(v*12.56-show.b*4.2))**2*(.5+.5*d.strobe+.5*d.kick);
      ctx.globalAlpha=R(d.power*(.28+.54*chase+.32*d.hat+.34*d.clap));
      ctx.fillStyle=chase>.74?'#ffe6cf':'#ff2d16';
      ctx.fillRect(x-step*.38,y,step*.76,step*(.34+chase*.85));
      if(chase>.62&&q>0)U(ctx,ft.red,x,y,step*4.4,step*3.2,d.power*.38);
    }
  }

  // 4. Warm tungsten audience blinder pods (4-cell banks on upper truss)
  if(d.blinder>.04){
    for(let side=-1;side<=1;side+=2){
      for(let k=0;k<2;k++){
        const bx=w*(.5+side*(.16+k*.14)),by=h*(.165+k*.032);
        U(ctx,ft.warm,bx,by,step*6.5,step*4.5,d.blinder*.75);
        U(ctx,ft.red,bx,by,step*13,step*9,d.blinder*.48);
        ctx.globalAlpha=R(d.blinder*.95);
        ctx.fillStyle='#fff6df';
        ctx.fillRect(bx-step*.55,by-step*.35,step*1.1,step*.7);
      }
    }
  }

  // 5. Safe low-frequency truss strobes (< 2.5 Hz)
  if(d.strobe>.04){
    for(let side=-1;side<=1;side+=2){
      const sx=w*(.5+side*.26),sy=h*.14;
      U(ctx,ft.warm,sx,sy,step*12,step*7,d.strobe*.85);
      ctx.globalAlpha=R(d.strobe);
      ctx.fillStyle='#ffffff';
      ctx.fillRect(sx-step*.7,sy-step*.3,step*1.4,step*.6);
    }
  }

  // 6. Sparkle / twinkle lights & floating club dust
  const sparkCount=Math.max(12,q*28);
  for(let i=0;i<sparkCount;i++){
    const [x,y,z]=ft.dust[i%ft.dust.length],v=(y+show.time*(.019+.026*z)+1)%1;
    const tw=(.5+.5*Math.sin(show.time*(4.5+z*7.5)+i*2.3))**6;
    const alpha=R(Math.sin(v*Math.PI)*(.14+.42*d.hat+.2*d.power+tw*d.twinkle*.85));
    ctx.globalAlpha=alpha;
    ctx.fillStyle=tw>.65?'#fff6e6':'#ffbaa1';
    const px=w*x+h*.013*Math.sin(5*y+show.time*.67),py=h*(.46-.36*v);
    const sz=.6+z*step*.24+(tw>.7?step*.28:0);
    ctx.fillRect(px,py,sz,sz);
    if(tw>.78&&q>=1){
      ctx.fillRect(px-sz*1.4,py+sz*.25,sz*3.8,Math.max(.8,sz*.45));
      ctx.fillRect(px+sz*.25,py-sz*1.4,Math.max(.8,sz*.45),sz*3.8);
    }
  }
}
