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
    const h=this.height,w=this.width,unit=Math.max(.78,Math.min(w,h)/420);
    this.count=0;
    this.add(0,.5,1,.5,h/2,h/2,0,1,0,0,1);
    const cold=show.track==='spectrum'||show.track==='tunnel';
    const cross=show.track==='cross'?1:.45+.4*sin(spin*.53);
    const energy=(power*(.88+.24*d.kick)+.35*burst)*(w>h*2?.77:1);
    // Perfect: sweep outwards, lock into a helix, then release on the second bar.
    const lock=perfect*ve((show.age-1.5)/1.5)*ve((7-show.age)/2);
    const rotation=spin+lock*Math.sin(show.age*Math.PI/2)*1.25;
    for(let side=-1;side<=1;side+=2){
      for(let j=0;j<lightLevels[q][3];j++){
        const sx=.5+side*(.118+.083*j),sy=.196+j*.039;
        const aim=j===0?side*d.spot:side*(.28*cos(spin*.7+j*1.7)+.09*pan);
        const white=j===0||j===2;
        const intensity=energy*(.61+.28*cos(spin+j)+.28*d.clap);
        const radius=h*(.077+.039*d.melody);
        this.add(sx,sy,.5+aim,.89,2,radius+2,2,intensity,white?.82:.095,white?.74:.042,radius);
        this.lamp(sx,sy,26*unit,intensity*1.8,.72,.56);
      }
      for(let bank=0;bank<3;bank++){
        const rear=bank===0, ceiling=bank===2;
        const gain=rear?1:ceiling?(.48*chain+.38*finale+.52*perfect):R((power-.24)*1.6);
        if(gain<.01)continue;
        const sx=.5+side*(rear?.123:ceiling?.31:.402),sy=rear?.675:ceiling?.24:.495;
        const count=rear?lightLevels[q][2]:Math.ceil(lightLevels[q][2]*.62);
        const phase=rotation+bank*1.74;
        for(let j=0;j<count;j++){
          const v=j/(count-1),angle=phase+v*6.283;
          // Project a rotating ring towards the lens. Opposite trusses scan through it.
          const twist=R(.28+.26*sin(phase*.42)+perfect*.72+finale*.34);
          const z=1-.29*cos(angle)*twist;
          const fan=(v-.5)*(.62+.23*burst+.11*d.bass);
          const sweep=.11*sin(phase+v*2.3)+.075*d.melody;
          let dx=rear?.56+.17*sin(angle)*twist:ceiling?-.42+.23*cos(angle):-.69-.24*cross;
          let dy=rear?-.45+fan+sweep:ceiling?.38+fan*.53:.04+fan+.17*cos(phase);
          dx+=perfect*.24*sin(show.age*Math.PI*.5+v*2);
          const x=sx+side*dx/z,y=sy+(dy+.16*twist*sin(angle))/z;
          const hot=(.5+.5*cos(angle*2+phase))**3;
          const pale=(ceiling||perfect>.1||cold)&&j%4===0;
          const core=unit*(.78+.51*hot+.23*burst);
          const intensity=gain*energy*(.39+.54*hot+.17*d.bass);
          this.add(sx,sy,x,y,core*7,core*11,1,intensity,pale?.63:.072,pale?(cold?.84:.47):.032,core);
        }
        this.lamp(sx,sy,49*unit,energy*gain*1.35,.17,.055);
        this.lamp(sx,sy,13*unit,energy*gain*2,.88,.71);
      }
    }
  }
  draw(p,show,q){
    const g=this.gl,d=show.director;
    if(!g)return false;
    const [cap,scale]=lightLevels[q],ratio=Math.min(1,cap/p.w,480/(p.h*.62));
    const w=Math.max(1,Math.round(p.w*ratio)),h=Math.max(1,Math.round(p.h*.62*ratio));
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
  draw(p,show,rig,atmo,fans,glow,q,reduce,flashes){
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
      c.drawImage(atmo,0,0,256,128);
    }
    if(fans&&!fans.hidden&&fans.width&&fans.height){
      c.globalCompositeOperation='source-over';
      c.globalAlpha=.85;
      c.drawImage(fans,0,46,256,82);
      c.globalAlpha=1;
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
