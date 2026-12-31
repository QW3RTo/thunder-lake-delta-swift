// Tiled turbulence, generated once. Two independent channels advect at different depths.
function cloudMap(){
  const data=new Uint8Array(256*256*2);
  let seed=213;
  for(let n=4;n<=128;n*=2){
    const grid=new Float32Array(n*n*2);
    for(let i=0;i<grid.length;i++)grid[i]=(seed=Math.imul(seed,16807)>>>0)/4294967296;
    for(let j=0;j<256;j++)for(let i=0;i<256;i++){
      const x=i*n/256,y=j*n/256,a=Math.floor(x),b=Math.floor(y);
      const u=ve(x-a),v=ve(y-b),w=111*Math.pow(4/n,.75);
      for(let k=0;k<2;k++){
        const left=2*a+k,right=2*((a+1)%n)+k,top=b*n*2,bottom=((b+1)%n)*n*2;
        data[(j*256+i)*2+k]+=w*((1-v)*(grid[top+left]*(1-u)+grid[top+right]*u)+
          v*(grid[bottom+left]*(1-u)+grid[bottom+right]*u));
      }
    }
  }
  return data;
}
const lightLevels=[
  // width cap, fog scale, laser pairs per bank, spot pairs, frame interval
  [320,.25,4,1,50],[440,.33,6,2,33],[560,.42,8,3,24],[720,.55,10,4,16]
];
class Atmosphere {
  constructor(canvas){
    this.canvas=canvas;
    this.data=new Float32Array(12*160);
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();this.gl=null});
    canvas.addEventListener('webglcontextrestored',()=>this.init());
    this.init();
  }
  init(){
    try{
      const g=this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false});
      if(!g)return;
      const program=(vert,frag,names)=>{
        const id=g.createProgram();
        g.attachShader(id,Ns(g,g.VERTEX_SHADER,vert));
        g.attachShader(id,Ns(g,g.FRAGMENT_SHADER,frag));
        g.linkProgram(id);
        if(!g.getProgramParameter(id,g.LINK_STATUS))throw Error(g.getProgramInfoLog(id));
        const p={id};
        for(const name of names.split(' '))p[name]=g.getUniformLocation(id,name);
        return p;
      };
      this.fog=program(`#version 300 es
      out vec2 uv;
      void main(){
        uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
        gl_Position=vec4(uv*2.-1.,0.,1.);
      }`,__FOG__,'flow jet');
      this.beams=program(__BEAMVERT__,__BEAMFRAG__,'size pulse');
      this.buffer=g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
      g.bufferData(g.ARRAY_BUFFER,this.data.byteLength,g.DYNAMIC_DRAW);
      this.vao=g.createVertexArray();
      g.bindVertexArray(this.vao);
      for(let i=0;i<3;i++){
        g.enableVertexAttribArray(i);
        g.vertexAttribPointer(i,4,g.FLOAT,false,48,16*i);
        g.vertexAttribDivisor(i,1);
      }
      const texture=()=>{
        const id=g.createTexture();
        g.bindTexture(g.TEXTURE_2D,id);
        g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
        g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
        return id;
      };
      this.noise=texture();
      g.texImage2D(g.TEXTURE_2D,0,g.RG8,256,256,0,g.RG,g.UNSIGNED_BYTE,cloudMap());
      this.map=texture();
      this.target=g.createFramebuffer();
      this.gl=g;this.width=0;
    }catch(error){console.warn('Atmosphere fallback',error);this.gl=null}
  }
  add(x,y,z,w,r,s,type,power,green,blue,width){
    const a=this.data;
    if(this.count*12+12>a.length)return;
    let i=this.count++*12;
    a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=w;
    a[i++]=r;a[i++]=s;a[i++]=type;a[i++]=power;
    a[i++]=1;a[i++]=green;a[i++]=blue;a[i]=width;
  }
  lamp(x,y,r,p,g,b){
    this.add(x-r/this.width,y,x+r/this.width,y,r,r,3,p,g,b,r);
  }
  plot(show,d,q){
    const {sin,cos}=Math, {spin,power,pan,perfect,chain,burst,finale}=d;
    const pat=d.laserPattern??0, glare=d.glare??0;
    const h=this.height,w=this.width,unit=Math.max(.75,Math.min(w,h)/420);
    this.count=0;
    // Ambient volumetric fog bed
    this.add(0,.5,1,.5,h/2,h/2,0,1,0,0,1);
    const cold=show.track==='spectrum'||show.track==='tunnel';
    const energy=(power*(.92+.26*d.kick)+.4*burst+.22*(d.strobe??0))*(w>h*2?.82:1);
    const lock=perfect*ve((show.age-1.5)/1.5)*ve((7-show.age)/2);
    const rotation=spin+lock*sin(show.age*Math.PI/2)*1.25;

    // 1. Moving-head volumetric spotlights sweeping across the whole club (ceiling -> crowd -> booth)
    const spotPairs=Math.min(3,lightLevels[q][3]);
    for(let side=-1;side<=1;side+=2){
      for(let j=0;j<spotPairs;j++){
        const sx=.5+side*(.12+.105*j),sy=.095+j*.026;
        const sweepX=j===0?side*(.18+.28*sin(spin*.72+j)):side*(.34*cos(spin*.85+j*1.9)+.16*pan);
        const reachY=.72+.16*sin(spin*.55+j*1.3);
        const white=j===0||j===2;
        const intensity=energy*(.58+.3*cos(spin+j)+.32*d.clap+.28*(d.blinder??0));
        const radius=h*(.052+.028*d.melody);
        this.add(sx,sy,.5+sweepX,reachY,2,radius+2,2,intensity,white?.82:.095,white?.74:.042,radius);
        this.lamp(sx,sy,20*unit,intensity*1.65,.76,.62);
      }
    }

    // 2. Programmed Real-Club Laser Emitters (rear ring + high trusses + side walls)
    const perBank=Math.min(7,Math.max(3,Math.round(lightLevels[q][2]*.72)));
    for(let side=-1;side<=1;side+=2){
      for(let bank=0;bank<3;bank++){
        const rear=bank===0, sideWall=bank===1, ceiling=bank===2;
        const gain=rear?1:sideWall?R((power-.16)*1.55):(.45+.38*chain+.38*finale+.48*perfect);
        if(gain<.04)continue;
        const sx=.5+side*(rear?.115:ceiling?.285:.455);
        const sy=rear?.365:ceiling?.115:.305;
        const count=rear?perBank:Math.max(3,Math.ceil(perBank*.68));
        const phase=rotation*(pat===3?1.55:1)+bank*1.68;
        for(let j=0;j<count;j++){
          const v=count>1?j/(count-1):.5;
          const angle=phase+v*6.283;
          let tx,ty;
          if(pat===0){
            // Pattern 0: Wide Horizontal Liquid-Sky Fan sweeping over the crowd & toward viewer
            const fanX=(v-.5)*1.45+sin(phase*.65)*.28;
            const sheetY=.48+.36*sin(phase*.52+bank*.8)+.08*sin(v*6.28+phase);
            tx=.5+side*fanX*(rear?.72:.92);
            ty=rear?sheetY:.18+v*.72+.16*sin(phase);
          }else if(pat===1){
            // Pattern 1: Rotating 3D Laser Tunnel / Cone projecting toward the lens
            const rad=(rear?.46:.56)+.14*sin(phase*.7);
            const rot=angle+side*.5;
            tx=.5+cos(rot)*rad*(sideWall?1.15:1);
            ty=.44+sin(rot)*rad*.78;
          }else if(pat===2){
            // Pattern 2: Crisscross / X-Chase across the entire club (walls, ceiling & crowd)
            const sweep=sin(phase*1.15+v*2.1);
            tx=.5-side*(.22+.62*v)+sweep*.18;
            ty=.12+.78*(1-v)+.16*cos(phase*.9+v*3);
          }else{
            // Pattern 3: Drop Full-Club Scan — fast sweeping beams across ceiling, crowd & booth
            const fast=phase*1.35+v*3.14;
            tx=.5+side*(.08+.86*sin(fast*.62+bank));
            ty=.14+.80*(.5+.5*cos(fast*.58+v*2.2));
          }
          const hot=(.5+.5*cos(angle*2+phase))**3;
          const cyanTint=(cold||ceiling)&&j%3===0;
          const whiteAccent=(pat===3||perfect>.2)&&j%4===0;
          const core=unit*(.62+.42*hot+.2*burst);
          const intensity=gain*energy*(.46+.54*hot+.2*d.bass);
          const gr=whiteAccent?.86:cyanTint?.62:.085;
          const bl=whiteAccent?.82:cyanTint?.92:.035;
          this.add(sx,sy,tx,ty,core*5.8,core*9.8,1,intensity,gr,bl,core);
        }
        this.lamp(sx,sy,30*unit,energy*gain*1.35,.22,.08);
        this.lamp(sx,sy,10*unit,energy*gain*2.1,.92,.78);
      }
    }

    // 3. Occasional Eye Glare: a laser sweeps directly into the camera eye-line!
    if(glare>.02){
      const gx=d.glareX??.5,gy=d.glareY??.35;
      const esx=gx<.5?.21:.79,esy=.115;
      // Camera-bound laser shaft connecting emitter -> eye-line hot spot
      this.add(esx,esy,gx,gy,unit*3.5,unit*11,1,glare*1.55,.88,.76,unit*1.25);
      // Mode 4: Anamorphic eye-glare flare + bloom bleed + mild wash-out
      const fr=Math.min(w,h)*(.24+.20*glare);
      const fw=Math.min(.96,(fr*3.1)/Math.max(1,w));
      this.add(gx-fw*.5,gy,gx+fw*.5,gy,fr,fr,4,glare*.98,.38,.24,fr);
    }
  }
  draw(p,show,q){
    const g=this.gl,d=show.director;
    if(!g)return false;
    const [cap,scale]=lightLevels[q],ratio=Math.min(1,cap/p.w,520/p.h);
    const w=Math.max(1,Math.round(p.w*ratio)),h=Math.max(1,Math.round(p.h*ratio));
    if(w!==this.width||h!==this.height||q!==this.level){
      this.canvas.width=this.width=w;this.canvas.height=this.height=h;this.level=q;
      this.fw=Math.max(1,Math.round(w*scale));this.fh=Math.max(1,Math.round(h*scale));
      g.bindTexture(g.TEXTURE_2D,this.map);
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA,this.fw,this.fh,0,g.RGBA,g.UNSIGNED_BYTE,null);
      g.bindFramebuffer(g.FRAMEBUFFER,this.target);
      g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.map,0);
      if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE){this.gl=null;return false}
    }
    const f=this.fog,l=this.beams;
    g.bindFramebuffer(g.FRAMEBUFFER,this.target);
    g.viewport(0,0,this.fw,this.fh);
    g.disable(g.BLEND);g.bindVertexArray(null);g.useProgram(f.id);
    g.bindTexture(g.TEXTURE_2D,this.noise);
    g.uniform4f(f.flow,show.time,w/h,q,d.fog);
    g.uniform3f(f.jet,d.jet,d.pressure,q>0?.67:0);
    g.drawArrays(g.TRIANGLES,0,3);
    this.plot(show,d,q);
    g.bindFramebuffer(g.FRAMEBUFFER,null);
    g.viewport(0,0,w,h);g.useProgram(l.id);
    g.bindTexture(g.TEXTURE_2D,this.map);
    g.uniform2f(l.size,w,h);
    g.uniform4f(l.pulse,d.power,d.kick,d.sub,d.burst);
    g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    g.bindVertexArray(this.vao);
    g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
    g.bufferSubData(g.ARRAY_BUFFER,0,this.data,0,this.count*12);
    g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,this.count);
    return true;
  }
}

class Reflections {
  constructor(canvas){
    this.canvas=canvas;
    this.src=document.createElement('canvas');
    this.src.width=256;this.src.height=128;
    this.ctx=this.src.getContext('2d');
    this.width=this.height=0;this.level=-1;
    if(!canvas)return;
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.gl=null});
    canvas.addEventListener('webglcontextrestored',()=>this.init());
    this.init();
  }
  init(){
    try{
      const g=this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
      if(!g)return;
      const id=g.createProgram();
      g.attachShader(id,Ns(g,g.VERTEX_SHADER,`#version 300 es
      out vec2 uv;
      void main(){
        uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
        gl_Position=vec4(uv*2.-1.,0.,1.);
      }`));
      g.attachShader(id,Ns(g,g.FRAGMENT_SHADER,__REFLECTFRAG__));
      g.linkProgram(id);
      if(!g.getProgramParameter(id,g.LINK_STATUS))throw Error(g.getProgramInfoLog(id));
      this.prog={
        id,
        sceneTex:g.getUniformLocation(id,'sceneTex'),
        geo:g.getUniformLocation(id,'geo'),
        show:g.getUniformLocation(id,'show'),
        fx:g.getUniformLocation(id,'fx'),
        lanes:g.getUniformLocation(id,'lanes')
      };
      this.tex=g.createTexture();
      g.bindTexture(g.TEXTURE_2D,this.tex);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,128,0,g.RGBA,g.UNSIGNED_BYTE,null);
      this.gl=g;
    }catch(e){
      console.warn('Reflect',e.message);this.gl=null;
    }
  }
  draw(p,show,rig,atmo,fans,pyro,glow,q,reduce,flashes){
    const g=this.gl;
    if(!g||!show)return false;
    const caps=[260,340,420,520];
    const ratio=Math.min(1,caps[q]/p.w,320/p.h);
    const w=Math.max(1,Math.round(p.w*ratio)),h=Math.max(1,Math.round(p.h*ratio));
    if(w!==this.width||h!==this.height||q!==this.level){
      this.canvas.width=this.width=w;this.canvas.height=this.height=h;this.level=q;
    }
    const c=this.ctx;
    c.globalCompositeOperation='source-over';
    c.fillStyle='#060204';
    c.fillRect(0,0,256,128);
    if(rig&&rig.width&&rig.height)c.drawImage(rig,0,0,256,128);
    if(atmo&&!atmo.hidden&&atmo.width&&atmo.height){
      c.globalCompositeOperation='lighter';
      c.drawImage(atmo,0,0,atmo.width,atmo.height*.66,0,0,256,128);
    }
    if(fans&&!fans.hidden&&fans.width&&fans.height){
      c.globalCompositeOperation='source-over';
      c.globalAlpha=.85;
      c.drawImage(fans,0,46,256,82);
      c.globalAlpha=1;
    }
    if(pyro&&!pyro.hidden&&pyro.width&&pyro.height){
      c.globalCompositeOperation='lighter';
      c.drawImage(pyro,0,0,pyro.width,pyro.height*.66,0,0,256,128);
    }
    g.viewport(0,0,w,h);
    g.useProgram(this.prog.id);
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D,this.tex);
    g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,this.src);
    g.uniform1i(this.prog.sceneTex,0);
    const horizon=p.start/p.h;
    const boothTop=p.tall?.585:.565;
    const d=show.director,a=show.audio;
    g.uniform4f(this.prog.geo,horizon,boothTop,p.w/p.h,show.time);
    g.uniform4f(this.prog.show,d.power,Math.max(show.kick,d.kick),a.pan,d.reflection);
    g.uniform4f(this.prog.fx,show.impact,flashes,q,reduce?1:0);
    g.uniform4f(this.prog.lanes,glow[0]||0,glow[1]||0,glow[2]||0,glow[3]||0);
    g.drawArrays(g.TRIANGLES,0,3);
    return true;
  }
}

class FilmGrain {
  constructor(canvas){
    this.canvas=canvas;
    this.ctx=canvas?.getContext('2d',{alpha:true});
    this.seed=0x9e3779b9;
    this.last=-1e3;
    this.staticDone=false;
    this.w=0;this.h=0;
  }
  resize(w,h,tall){
    if(!this.ctx)return;
    const gw=tall?144:256,gh=tall?288:144;
    if(gw===this.w&&gh===this.h)return;
    this.w=gw;this.h=gh;
    this.canvas.width=gw;this.canvas.height=gh;
    this.img=this.ctx.createImageData(gw,gh);
    this.buf=new Uint32Array(this.img.data.buffer);
    this.staticDone=false;
  }
  draw(now,level,reduce,q){
    if(!this.ctx||!this.buf)return;
    if(!level){
      this.canvas.hidden=true;
      return;
    }
    this.canvas.hidden=false;
    const opacities=[0,.075,.14,.21];
    const baseOp=opacities[level]??.14;
    const scale=(reduce?.58:1)*(q===0?.65:1);
    this.canvas.style.opacity=(baseOp*scale).toFixed(3);
    if((reduce||q===0)&&this.staticDone)return;
    if(now-this.last<42)return; // ~24fps classic film grain cadence
    this.last=now;
    let s=this.seed;
    const b=this.buf,len=b.length;
    for(let i=0;i<len;i++){
      s^=s<<13;s^=s>>>17;s^=s<<5;
      const v=(s>>>24);
      // Slight warm PS2/film tint (R slightly warmer than B), full alpha (opacity controlled by CSS)
      const r=v>248?255:v+7;
      const g=v;
      const bl=v<10?0:v-10;
      b[i]=(255<<24)|(bl<<16)|(g<<8)|r;
    }
    this.seed=s||1;
    this.ctx.putImageData(this.img,0,0);
    this.staticDone=true;
  }
}


class PyroShow {
  constructor(canvas){
    this.canvas=canvas;
    this.ctx=canvas?.getContext('2d');
    this.w=0;this.h=0;
  }
  resize(w,h,tall,low){
    if(!this.ctx)return;
    const scale=low?.32:.42;
    const pw=Math.max(180,Math.round(Math.min(tall?280:460,w*scale)));
    const ph=Math.max(160,Math.round(pw*(h/Math.max(1,w))));
    if(pw===this.w&&ph===this.h)return;
    this.w=pw;this.h=ph;
    this.canvas.width=pw;this.canvas.height=ph;
  }
  flameColumn(c,x,baseY,height,width,t,seed,intensity){
    const layers=7;
    for(let i=0;i<layers;i++){
      const f=i/layers;
      const sway=Math.sin(t*13+seed*3.1+f*5.2)*width*(.14+.26*f);
      const y=baseY-height*f;
      const rx=width*(1.05-f*.68)*(.86+.22*Math.sin(t*19+i*2.1+seed));
      const ry=height*(.28-f*.12);
      const g=c.createRadialGradient(x+sway,y,0,x+sway,y,Math.max(2,rx*1.4));
      if(f<.28){
        g.addColorStop(0,'rgba(255,252,224,'+(intensity*.95).toFixed(3)+')');
        g.addColorStop(.45,'rgba(255,172,46,'+(intensity*.85).toFixed(3)+')');
        g.addColorStop(1,'rgba(255,48,8,0)');
      }else if(f<.68){
        g.addColorStop(0,'rgba(255,198,64,'+(intensity*.85).toFixed(3)+')');
        g.addColorStop(.5,'rgba(255,82,16,'+(intensity*.68).toFixed(3)+')');
        g.addColorStop(1,'rgba(180,14,4,0)');
      }else{
        g.addColorStop(0,'rgba(255,104,24,'+(intensity*.62).toFixed(3)+')');
        g.addColorStop(.55,'rgba(210,24,8,'+(intensity*.38).toFixed(3)+')');
        g.addColorStop(1,'rgba(120,6,2,0)');
      }
      c.save();
      c.translate(x+sway,y);
      c.scale(1,Math.max(.5,ry/Math.max(1,rx)));
      c.fillStyle=g;
      c.fillRect(-rx*1.5,-rx*1.5,rx*3,rx*3);
      c.restore();
    }
    // Chunky PS2 ember pixels rising above the column
    for(let e=0;e<6;e++){
      const life=((t*1.9+seed*.7+e*.17)%1);
      const ex=x+Math.sin(t*7+e*4.3+seed)*width*(.5+life*.9);
      const ey=baseY-height*(.35+life*.95);
      c.fillStyle=life<.45?'#fff3b0':'#ff7820';
      c.globalAlpha=R((1-life)*intensity*.9);
      const sz=life<.4?2.5:1.6;
      c.fillRect(ex,ey,sz,sz);
    }
    c.globalAlpha=1;
  }
  draw(p,show,q,reduce){
    const c=this.ctx;
    if(!c||!this.w||!this.h)return;
    c.clearRect(0,0,this.w,this.h);
    if(!show||!show.director)return;
    const d=show.director,t=show.time,w=this.w,h=this.h;
    const baseY=h*(p.tall?.605:.585);
    c.save();
    c.globalCompositeOperation='lighter';

    // 1. Stage Flame Jets / Tall Pyro Columns & Flame Bursts
    if(d.pyro>.04){
      const isBurst=d.pyroType===1;
      const nozzles=p.tall?[.12,.33,.67,.88]:(q>=2?[.08,.22,.37,.63,.78,.92]:[.14,.34,.66,.86]);
      for(let i=0;i<nozzles.length;i++){
        const nx=w*nozzles[i];
        const side=Math.abs(nozzles[i]-.5)>.3;
        const pulse=.75+.25*Math.sin(t*9+i*1.7);
        const colH=h*(isBurst?(.18+.12*pulse):(.29+.17*pulse))*d.pyro*(side?1.15:.92);
        const colW=w*(isBurst?.046:.026)*(.85+.22*d.pyro);
        this.flameColumn(c,nx,baseY,colH,colW,reduce?t*.35:t,i+1,d.pyro*(isBurst?.95:.88));
        // Warm glow pool on the crowd behind the booth
        const glow=c.createRadialGradient(nx,baseY,0,nx,baseY,colW*3.2);
        glow.addColorStop(0,'rgba(255,140,34,'+(d.pyro*.42).toFixed(3)+')');
        glow.addColorStop(1,'rgba(255,30,0,0)');
        c.fillStyle=glow;
        c.fillRect(nx-colW*3.2,baseY-colW*3.2,colW*6.4,colW*6.4);
      }
    }

    // 2. CO2 Cryo Jets (high-pressure cool white-cyan steam plumes)
    if(d.cryo>.05&&q>=1){
      const jets=p.tall?[.24,.76]:[.18,.42,.58,.82];
      for(let i=0;i<jets.length;i++){
        const jx=w*jets[i];
        const jh=h*(.22+.14*d.cryo);
        const jw=w*.038;
        for(let k=0;k<6;k++){
          const f=k/6;
          const drift=Math.sin(t*11+i*2.4+f*4)*jw*(.25+f*.8);
          const cy=baseY-jh*f;
          const r=jw*(.55+f*1.35);
          const g=c.createRadialGradient(jx+drift,cy,0,jx+drift,cy,r);
          g.addColorStop(0,'rgba(218,244,255,'+(d.cryo*(.42-f*.28)).toFixed(3)+')');
          g.addColorStop(.55,'rgba(145,212,255,'+(d.cryo*(.24-f*.18)).toFixed(3)+')');
          g.addColorStop(1,'rgba(110,180,255,0)');
          c.fillStyle=g;
          c.fillRect(jx+drift-r,cy-r,r*2,r*2);
        }
      }
    }

    // 3. Spark Fountains / Cold Pyro Gerbs (cascading golden-white ballistic sparks)
    if(d.sparks>.05){
      const fountains=p.tall?[.18,.82]:[.15,.35,.65,.85];
      const perFountain=q>=3?22:q>=2?16:q>=1?10:6;
      const animT=reduce?t*.35:t;
      for(let f=0;f<fountains.length;f++){
        const fx=w*fountains[f];
        // Bright nozzle core
        const ng=c.createRadialGradient(fx,baseY,0,fx,baseY,w*.045);
        ng.addColorStop(0,'rgba(255,248,210,'+(d.sparks*.75).toFixed(3)+')');
        ng.addColorStop(1,'rgba(255,160,40,0)');
        c.fillStyle=ng;
        c.fillRect(fx-w*.045,baseY-w*.045,w*.09,w*.09);
        for(let i=0;i<perFountain;i++){
          const seed=f*37+i*13.7;
          const life=(animT*(1.15+(i%5)*.18)+seed*.13)%1;
          const spread=(Math.sin(seed*9.3)*w*.075);
          const vx=spread;
          const vy=-h*(.26+(i%4)*.055)*d.sparks;
          const grav=h*.46;
          const sx=fx+vx*life;
          const sy=baseY+vy*life+.5*grav*life*life;
          const px=fx+vx*Math.max(0,life-.045);
          const py=baseY+vy*Math.max(0,life-.045)+.5*grav*Math.max(0,life-.045)**2;
          c.strokeStyle=life<.4?'#fff9d6':'#ffb444';
          c.globalAlpha=R((1-life)*d.sparks*.95);
          c.lineWidth=life<.35?1.8:1.1;
          c.beginPath();c.moveTo(px,py);c.lineTo(sx,sy);c.stroke();
        }
      }
      c.globalAlpha=1;
    }

    c.restore();
  }
}
