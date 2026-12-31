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
// Lasers and eye glare use a separate, smooth canvas above the CRT scanlines.
class LaserLayer {
  constructor(canvas){
    this.canvas=canvas;
    this.width=0;this.height=0;
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.gl=null;canvas.hidden=true});
    canvas.addEventListener('webglcontextrestored',()=>this.init());
    this.init();
  }
  init(){
    try{
      const g=this.canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,dither:false});
      if(!g)return;
      const id=g.createProgram();
      g.attachShader(id,Ns(g,g.VERTEX_SHADER,__BEAMVERT_LASER__));
      g.attachShader(id,Ns(g,g.FRAGMENT_SHADER,__LASERFRAG__));
      g.linkProgram(id);
      if(!g.getProgramParameter(id,g.LINK_STATUS))throw Error(g.getProgramInfoLog(id));
      this.prog={id};
      for(const name of ['size','pixels','flow','lanes','clouds'])this.prog[name]=g.getUniformLocation(id,name);
      this.buffer=g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
      g.bufferData(g.ARRAY_BUFFER,48*160,g.DYNAMIC_DRAW);
      this.vao=g.createVertexArray();
      g.bindVertexArray(this.vao);
      for(let i=0;i<3;i++){
        g.enableVertexAttribArray(i);
        g.vertexAttribPointer(i,4,g.FLOAT,false,48,16*i);
        g.vertexAttribDivisor(i,1);
      }
      this.noise=g.createTexture();
      g.bindTexture(g.TEXTURE_2D,this.noise);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT);
      g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.REPEAT);
      g.texImage2D(g.TEXTURE_2D,0,g.RG8,256,256,0,g.RG,g.UNSIGNED_BYTE,cloudMap());
      g.disable(g.DITHER);
      this.gl=g;this.width=0;
    }catch(error){console.warn('Laser fallback',error);this.gl=null;this.canvas.hidden=true}
  }
  draw(p,show,q,data,count,lw,lh,stretch){
    const g=this.gl,l=this.prog;
    if(!g){this.canvas.hidden=true;return false}
    const dpr=Math.max(1,typeof devicePixelRatio==='number'?devicePixelRatio:1);
    // Lower tiers limit pixel cost while retaining smooth, antialiased beams.
    const limits=[1,1.5,Infinity,Infinity];
    let ratio=Math.min(dpr,limits[q]);
    const maxPixels=[1600*1000,1920*1080,3840*2160,Infinity][q];
    ratio=Math.min(ratio,Math.sqrt(maxPixels/Math.max(1,p.w*p.h)));
    const pxAmt=Math.max(0,Math.min(1,(typeof H!=="undefined"&&H.pixelLook!=null?H.pixelLook:55)/100));
    if(pxAmt>0)ratio=Math.min(ratio,Math.max(.38,1-pxAmt*.48));
    const maxSize=this.maxSize||(this.maxSize=g.getParameter(g.MAX_RENDERBUFFER_SIZE)||4096);
    ratio=Math.min(ratio,maxSize/Math.max(1,p.w),maxSize/Math.max(1,p.h));
    const w=Math.max(1,Math.round(p.w*ratio)),h=Math.max(1,Math.round(p.h*ratio));
    if(w!==this.width||h!==this.height){
      this.canvas.width=this.width=w;this.canvas.height=this.height=h;
    }
    this.canvas.hidden=false;
    g.bindFramebuffer(g.FRAMEBUFFER,null);
    g.viewport(0,0,w,h);
    g.useProgram(l.id);
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D,this.noise);
    g.uniform1i(l.clouds,0);
    // Geometry is expressed in the atmosphere layer's logical pixel units.
    g.uniform2f(l.size,lw,lh);
    g.uniform2f(l.pixels,w,h);
    const reduced=typeof H!=='undefined'&&H.reduce;
    g.uniform4f(l.flow,show.time*(reduced?.35:1),q,reduced?1:0,stretch);
    const top=p.width*(p.tall?.275:.302)*.5/Math.max(1,p.w);
    const bottom=p.width*.5/Math.max(1,p.w);
    g.uniform4f(l.lanes,p.start/p.h,p.strike/p.h,top,bottom);
    g.clearColor(0,0,0,1);
    g.clear(g.COLOR_BUFFER_BIT);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    g.bindVertexArray(this.vao);
    g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
    if(count){
      g.bufferSubData(g.ARRAY_BUFFER,0,data,0,count*12);
      g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,count);
    }
    return true;
  }
}

class Atmosphere {
  constructor(canvas){
    this.canvas=canvas;
    this.data=new Float32Array(12*160);
    const laserCanvas=typeof document!=='undefined'?document.getElementById('lasers'):null;
    if(laserCanvas){
      this.lasers=new LaserLayer(laserCanvas);
      this.laserData=new Float32Array(12*160);
      this.baseData=new Float32Array(12*160);
    }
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

    const laserAmt=typeof H!=='undefined'?(H.fxLaserAmount??100)/100:1;
    const laserInt=typeof H!=='undefined'?(H.fxLaserIntensity??100)/100:1;
    const bloomMul=typeof H!=='undefined'?(H.fxBloom??100)/100:1;
    const oldPxLasers=!!(typeof H!=='undefined'&&H.oldPixelLasers);

    if(laserAmt>.01&&laserInt>.01&&oldPxLasers){
      // Authentic OLD pixel lasers (pre-PR#11 295bae0): 3 banks per side rendered directly on the low-res atmosphere canvas
      const perBank=Math.min(8,Math.max(2,Math.round(lightLevels[q][2]*.72*Math.min(1.6,laserAmt))));
      for(let side=-1;side<=1;side+=2){
        for(let bank=0;bank<3;bank++){
          const rear=bank===0,sideWall=bank===1,ceiling=bank===2;
          const gain=(rear?1:sideWall?R((power-.16)*1.55):(.45+.38*chain+.38*finale+.48*perfect))*Math.min(1.8,laserAmt);
          if(gain<.04)continue;
          const sx=.5+side*(rear?.115:ceiling?.285:.455);
          const sy=rear?.365:ceiling?.115:.305;
          const count=rear?perBank:Math.max(2,Math.ceil(perBank*.68));
          const phase=rotation*(pat===3?1.55:1)+bank*1.68;
          for(let j=0;j<count;j++){
            const v=count>1?j/(count-1):.5;
            const angle=phase+v*6.283;
            let tx,ty;
            if(pat===0){
              const fanX=(v-.5)*1.45+sin(phase*.65)*.28;
              const sheetY=.48+.36*sin(phase*.52+bank*.8)+.08*sin(v*6.28+phase);
              tx=.5+side*fanX*(rear?.72:.92);
              ty=rear?sheetY:.18+v*.72+.16*sin(phase);
            }else if(pat===1){
              const rad=(rear?.46:.56)+.14*sin(phase*.7);
              const rot=angle+side*.5;
              tx=.5+cos(rot)*rad*(sideWall?1.15:1);
              ty=.44+sin(rot)*rad*.78;
            }else if(pat===2){
              const sweep=sin(phase*1.15+v*2.1);
              tx=.5-side*(.22+.62*v)+sweep*.18;
              ty=.12+.78*(1-v)+.16*cos(phase*.9+v*3);
            }else{
              const fast=phase*1.35+v*3.14;
              tx=.5+side*(.08+.86*sin(fast*.62+bank));
              ty=.14+.80*(.5+.5*cos(fast*.58+v*2.2));
            }
            const hot=(.5+.5*cos(angle*2+phase))**3;
            const cyanTint=(cold||ceiling)&&j%3===0;
            const whiteAccent=(pat===3||perfect>.2)&&j%4===0;
            const core=unit*(.62+.42*hot+.2*burst);
            const intensity=gain*energy*(.46+.54*hot+.2*d.bass)*laserInt;
            const gr=whiteAccent?.86:cyanTint?.62:.085;
            const bl=whiteAccent?.82:cyanTint?.92:.035;
            this.add(sx,sy,tx,ty,core*5.8,core*9.8,1,intensity,gr,bl,core);
          }
          this.lamp(sx,sy,30*unit,energy*gain*1.35*laserInt,.22,.08);
          this.lamp(sx,sy,10*unit,energy*gain*2.1*laserInt,.92,.78);
        }
      }
    }else if(laserAmt>.01&&laserInt>.01){
    // 2. Sparse, choreographed club lasers. Most beams stay above the crowd or on the sides.
    // Extra beams fade between phrases; the full fan is reserved for short musical moments.
    const fan=d.laserFan??0;
    const presence=d.laserPresence??1;
    const accent=d.laserAccent??0;
    // Per side: rear beams, ceiling beams, additional rear beams during a fan.
    const [bR,bU,bE]=[[4,2,1],[4,2,1],[4,3,2],[5,3,2]][q];
    const rearCount=Math.max(1,Math.round(bR*Math.min(1.8,laserAmt))),upperCount=Math.max(1,Math.round(bU*Math.min(1.8,laserAmt))),extra=Math.round(bE*Math.min(1.8,laserAmt));
    const portrait=h>w;
    for(let side=-1;side<=1;side+=2){
      for(let bank=0;bank<2;bank++){
        const upper=bank===1;
        const bankGain=upper?(q===0&&fan<.015?accent*.8:Math.max(accent*.85,fan)):1;
        if(bankGain<.015)continue;
        const sx=.5+side*(upper?(portrait?.08:.06):(portrait?.18:.12));
        const sy=upper?.155:(portrait?.44:.45);
        const base=upper?upperCount:rearCount;
        const total=base+(upper?0:extra);
        for(let j=0;j<total;j++){
          const v=j<base?(base>1?j/(base-1):.5):(j-base+.5)/extra;
          let gain=bankGain*(j<base?1:fan);
          if(!upper&&j<base){
            // Quieter phrases remove alternating beams instead of dimming the whole show.
            gain*=j%2===1?R((presence-.45)/.55):.75+.25*presence;
          }
          if(gain<.015)continue;
          const phase=rotation*.55+bank*1.3;
          const sweep=sin(phase)*.045;
          let tx,ty;
          if(!upper){
            // Rear projectors send long, narrow fans upward into the club haze.
            let outward=.02+v*.48+sweep;
            ty=-.08;
            if(pat===0){
              outward=-.01+v*.56+sweep;
            }else if(pat===1){
              outward=.04+v*(.26+.12*(.5+.5*sin(phase*.8)))+sweep*.6;
            }else if(pat===2){
              // Scan toward the side walls, above the note highway.
              tx=.5+side*.64;
              ty=-.12+v*.48+sin(phase)*.06;
            }else if(pat===3){
              outward=-.015+v*.55+sin(phase*1.3+v*1.4)*.045;
            }
            if(pat!==2)tx=.5+side*outward;
          }else{
            // High fixtures spread long beams outward across the upper club.
            tx=.5+side*.68;
            ty=.20+v*.31+sin(phase*.8+bank)*.055;
          }
          const shimmer=.90+.10*sin(rotation*.7+j*1.7+bank);
          const cyanTint=(cold||upper)&&j%2===0;
          const gr=cyanTint?.62:.075;
          const bl=cyanTint?.92:.025;
          const core=Math.max(.65,Math.min(w,h)/420)*(.90+.12*fan)*(portrait?.9:1);
          const intensity=gain*energy*(.88+.12*d.bass)*shimmer*(upper?.88:1)*laserInt;
          this.add(sx,sy,tx,ty,core*10,core*13,1,intensity,gr,bl,core);
        }
        this.add(sx-9*unit/w,sy,sx+9*unit/w,sy,9*unit,9*unit,5,energy*bankGain*.85*laserInt,.28,.16,9*unit);
      }
    }

    }
    // 3. Occasional eye glare (scaled by Bloom & Laser Amount sliders).
    const eyeGlare=glare*bloomMul*Math.min(1.8,laserAmt);
    if(eyeGlare>.02){
      const gx=d.glareX??.5,gy=d.glareY??.35;
      const esx=gx<.5?.21:.79,esy=.115;
      const core=Math.max(.65,Math.min(w,h)/420)*.85;
      this.add(esx,esy,gx,gy,core*10,core*13,1,eyeGlare*1.15,.88,.76,core);
      const fr=Math.min(w,h)*(.19+.15*glare);
      const fw=Math.min(.96,(fr*3.1)/Math.max(1,w));
      this.add(gx-fw*.5,gy,gx+fw*.5,gy,fr,fr,4,eyeGlare*.98,.38,.24,fr);
      this.glareStretch=(fw*w)/(2*fr);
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
    let data=this.data,count=this.count;
    const separate=!!this.lasers?.gl&&!(typeof H!=='undefined'&&H.oldPixelLasers);
    if(separate){
      const laserData=this.laserData,baseData=this.baseData;
      let ln=0,bn=0;
      for(let i=0;i<this.count;i++){
        const k=i*12,type=this.data[k+6];
        if(type===1||type===4||type===5){
          for(let j=0;j<12;j++)laserData[ln*12+j]=this.data[k+j];
          ln++;
        }else{
          for(let j=0;j<12;j++)baseData[bn*12+j]=this.data[k+j];
          bn++;
        }
      }
      if(this.lasers.draw(p,show,q,laserData,ln,w,h,this.glareStretch??1)){
        data=baseData;count=bn;
      }
    }else if(this.lasers?.canvas){
      this.lasers.canvas.hidden=true;
    }
    g.bindFramebuffer(g.FRAMEBUFFER,null);
    g.viewport(0,0,w,h);g.useProgram(l.id);
    g.bindTexture(g.TEXTURE_2D,this.map);
    g.uniform2f(l.size,w,h);
    g.uniform4f(l.pulse,d.power,d.kick,d.sub,d.burst);
    g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    g.bindVertexArray(this.vao);
    g.bindBuffer(g.ARRAY_BUFFER,this.buffer);
    g.bufferSubData(g.ARRAY_BUFFER,0,data,0,count*12);
    g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,count);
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
    const laserCanvas=atmo&&typeof document!=='undefined'?document.getElementById('lasers'):null;
    if(laserCanvas&&!laserCanvas.hidden&&laserCanvas.width&&laserCanvas.height){
      c.globalCompositeOperation='lighter';
      c.drawImage(laserCanvas,0,0,laserCanvas.width,laserCanvas.height*.66,0,0,256,128);
    }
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
  resize(w,h,tall,low,px=0){
    if(!this.ctx)return;
    const scale=(low?.32:.42)*(1-px*.34);
    const pw=Math.max(140,Math.round(Math.min(tall?280:460,w*scale)));
    const ph=Math.max(120,Math.round(pw*(h/Math.max(1,w))));
    this.ctx.imageSmoothingEnabled=px<.15;
    if(pw===this.w&&ph===this.h)return;
    this.w=pw;this.h=ph;
    this.canvas.width=pw;this.canvas.height=ph;
    this.ctx.imageSmoothingEnabled=px<.15;
  }
  flameColumn(c,x,baseY,height,width,t,seed,intensity){
    // Flame jet: narrow licking tongues with a ragged, wavering edge,
    // deep red outer flame, orange body, yellow-white core, rising embers.
    const flick=.88+.12*Math.sin(t*13+seed*2.3)*Math.sin(t*7.1+seed);
    const H0=height*1.55*flick;
    const W=width*.46;
    const tongue=(ox,hs,ws,lean,alpha,kind)=>{
      const steps=22;
      const left=[],right=[];
      const hh=H0*hs;
      for(let i=0;i<=steps;i++){
        const f=i/steps;
        const sway=Math.sin(t*7.6-f*6.2+seed*2.7+ox*3)*.6+Math.sin(t*4.1-f*11.3+seed*1.3)*.4;
        const cx=x+ox*W+lean*W*f*f+sway*W*(.05+1.55*f*f);
        // narrow nozzle, belly in the lower third, long ragged taper to a point
        const belly=Math.sin(Math.min(1,.12+f*.9)*Math.PI*.78);
        const taper=Math.pow(1-f,.72);
        const rag=1-(.22+.28*f)*(.5+.5*Math.sin(t*9.4-f*16+seed*3.1+ox*5))*(.4+.6*f);
        const half=W*ws*Math.max(.02,belly*taper*1.55)*rag+.15;
        left.push([cx-half,baseY-hh*f]);
        right.push([cx+half,baseY-hh*f]);
      }
      c.beginPath();
      c.moveTo(left[0][0],baseY+W*.15);
      for(const p of left)c.lineTo(p[0],p[1]);
      for(let i=right.length-1;i>=0;i--)c.lineTo(right[i][0],right[i][1]);
      c.closePath();
      const g=c.createLinearGradient(0,baseY,0,baseY-hh);
      if(kind===2){
        g.addColorStop(0,'rgba(255,255,240,'+(alpha*intensity).toFixed(3)+')');
        g.addColorStop(.5,'rgba(255,226,110,'+(alpha*intensity*.9).toFixed(3)+')');
        g.addColorStop(1,'rgba(255,150,30,0)');
      }else if(kind===1){
        g.addColorStop(0,'rgba(255,214,90,'+(alpha*intensity).toFixed(3)+')');
        g.addColorStop(.45,'rgba(255,118,18,'+(alpha*intensity*.9).toFixed(3)+')');
        g.addColorStop(.82,'rgba(220,40,4,'+(alpha*intensity*.45).toFixed(3)+')');
        g.addColorStop(1,'rgba(140,12,2,0)');
      }else{
        g.addColorStop(0,'rgba(255,96,20,'+(alpha*intensity*.8).toFixed(3)+')');
        g.addColorStop(.5,'rgba(206,30,4,'+(alpha*intensity*.62).toFixed(3)+')');
        g.addColorStop(.86,'rgba(120,8,2,'+(alpha*intensity*.28).toFixed(3)+')');
        g.addColorStop(1,'rgba(60,3,1,0)');
      }
      c.fillStyle=g;
      c.fill();
    };
    c.save();
    // detached licking tips that break away from the main body
    const tipShift=Math.sin(t*5.3+seed)*W*.9;
    tongue(-.7,.62,.55,-1.35,.8,0);
    tongue(.72,.68,.55,1.4,.8,0);
    tongue(.15*Math.sin(t*3.7+seed),1,1,.25*Math.sin(t*2.9+seed),.95,0);
    tongue(-.05,.84,.72,-.2,.95,1);
    tongue(.08+.1*Math.sin(t*6+seed),.7,.5,.35,.9,1);
    tongue(tipShift/W*.15,.46,.48,tipShift/Math.max(.001,W)*.2,1,2);
    for(let e=0;e<8;e++){
      const life=((t*1.5+seed*.7+e*.125)%1);
      const ex=x+Math.sin(t*4.2+e*4.3+seed)*W*(.4+life*1.8);
      const ey=baseY-H0*(.7+life*.55);
      c.fillStyle=life<.35?'#fff1a8':'#ff7a22';
      c.globalAlpha=R((1-life)*intensity*.9);
      const sz=life<.35?2:1.2;
      c.fillRect(ex,ey,sz,sz);
    }
    c.globalAlpha=1;
    c.restore();
  }
  draw(p,show,q,reduce,flashes=1){
    const c=this.ctx;
    if(!c||!this.w||!this.h)return;
    c.clearRect(0,0,this.w,this.h);
    if(!show||!show.director)return;
    const d=show.director,t=show.time,w=this.w,h=this.h;
    const baseY=h*(p.tall?.605:.585);
    c.save();
    c.globalCompositeOperation='lighter';

    const flameMul=typeof H!=='undefined'?(H.fxFlames??100)/100:1;
    // 0. Crowd Flames — vivid flickering flame pillars rising among the crowd silhouettes
    if(flameMul>.01){
      const bassKick=flashes>0?Math.max(show.kick||0,show.bass||0,d.kick||0)*flashes:0;
      const crowdFire=R(Math.max(d.pyro*1.05,d.power*.72+show.heat*.38+bassKick*.42,.34)*(reduce?.45:1)*flameMul);
      if(crowdFire>.12){
        const pockets=p.tall
          ?[[.21,.465,1.0],[.31,.485,.82],[.69,.485,.82],[.79,.465,1.0]]
          :(q>=2?[[.18,.46,1.0],[.29,.48,.84],[.38,.495,.68],[.62,.495,.68],[.71,.48,.84],[.82,.46,1.0]]
                :[[.20,.46,.95],[.32,.485,.78],[.68,.485,.78],[.80,.46,.95]]);
        const animT=reduce?t*.38:t;
        for(let i=0;i<pockets.length;i++){
          const[px,py,scale]=pockets[i];
          const fx=w*px,fy=h*py;
          const wave=.74+.26*Math.sin(animT*(6.2+i*.8)+i*2.1);
          const intensity=R(crowdFire*scale*(.74+.26*wave));
          if(intensity<.1)continue;
          const fh=h*(p.tall?.20:.22)*scale*(.62+.52*intensity+.24*bassKick);
          const fw=w*(p.tall?.070:.046)*scale*(.85+.22*wave);
          // Warm fire glow illuminating nearby crowd silhouettes
          const gr=fw*5.2;
          const ug=c.createRadialGradient(fx,fy-fh*.05,0,fx,fy-fh*.05,gr);
          ug.addColorStop(0,'rgba(255,150,46,'+(intensity*.42).toFixed(3)+')');
          ug.addColorStop(.45,'rgba(255,78,16,'+(intensity*.22).toFixed(3)+')');
          ug.addColorStop(1,'rgba(180,14,4,0)');
          c.fillStyle=ug;
          c.fillRect(fx-gr,fy-fh*.18-gr,gr*2,gr*2);
          this.flameColumn(c,fx,fy,fh,fw,animT,i*2.37+7.1,intensity*.95);
        }
      }
    }

    // 1. Stage Flame Jets / Tall Pyro Columns & Flame Bursts
    if(d.pyro*flameMul>.04){
      const isBurst=d.pyroType===1;
      const nozzles=p.tall?[.12,.33,.67,.88]:(q>=2?[.08,.22,.37,.63,.78,.92]:[.14,.34,.66,.86]);
      for(let i=0;i<nozzles.length;i++){
        const nx=w*nozzles[i];
        const side=Math.abs(nozzles[i]-.5)>.3;
        const pulse=.75+.25*Math.sin(t*9+i*1.7);
        const colH=h*(isBurst?(.18+.12*pulse):(.29+.17*pulse))*d.pyro*(side?1.15:.92);
        const colW=w*(isBurst?.046:.026)*(.85+.22*d.pyro);
        this.flameColumn(c,nx,baseY,colH*Math.min(1.45,flameMul),colW*Math.min(1.3,Math.sqrt(flameMul)),reduce?t*.35:t,i+1,R(d.pyro*flameMul)*(isBurst?.95:.88));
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
