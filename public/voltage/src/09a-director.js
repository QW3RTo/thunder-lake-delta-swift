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
    const velocity=(.24+.38*this.power+.24*this.bass+build*1.6+.38*this.perfect)*(show.track==='drift'?.77:1);
    this.spin=seek?b*.48+this.seed:this.spin+dt*velocity;
    this.pan=Math.sin(this.spin*.64+this.melody*.58);
    this.spot=.21+.15*this.pan;
    this.reflection=this.power*(.17+.28*this.kick+.14*this.clap)+.48*this.burst;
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
  for(let side=-1;side<=1;side+=2){
    for(let i=0;i<14;i++){
      const v=i/13,x=w*(.5+side*(.04+v*.31)),y=h*(.194+.049*v*v);
      const chase=(.5+.5*Math.cos(v*6.28-show.b*1.57+side*d.pan))**4;
      ctx.globalAlpha=R(d.power*(.25+.49*chase+.33*d.hat+.37*d.clap));
      ctx.fillStyle=chase>.76?'#ffdbc4':'#ff2a13';
      ctx.fillRect(x-step*.36,y,step*.72,step*(.32+chase*.76));
      if(chase>.6&&q>0)U(ctx,ft.red,x,y,step*4,step*3,d.power*.35);
    }
  }
  for(let i=0;i<q*22;i++){
    const [x,y,z]=ft.dust[i%ft.dust.length],v=(y+show.time*(.019+.026*z)+1)%1;
    ctx.globalAlpha=R(Math.sin(v*Math.PI)*(.16+.48*d.hat+.22*d.power));
    ctx.fillStyle='#ffbaa1';
    const size=.5+z*step*.23;
    ctx.fillRect(w*x+h*.013*Math.sin(5*y+show.time*.67),h*(.36-.26*v),size,size);
  }
}
