#version 300 es
precision highp float;
uniform sampler2D haze;
uniform vec4 pulse; // room, kick, sub, transient
uniform vec2 size;
in vec2 uv;
in vec2 local;
flat in vec4 paint;
flat in float mode;
out vec4 color;

float bayer4(ivec2 p){
 int i=(p.x&3)+((p.y&3)<<2);
 const float m[16]=float[16](
  0.,8.,2.,10.,
  12.,4.,14.,6.,
  3.,11.,1.,9.,
  15.,7.,13.,5.
 );
 return (m[i]+.5)/16.-.5;
}

void main(){
 // Sample fog/haze from upper stage space; extend smoothly into lower club air.
 vec2 fuv=vec2(uv.x,clamp((uv.y-.28)/.72,.02,.98));
 vec3 fog=texture(haze,fuv).rgb;
 float x=local.x, d=abs(local.y);
 // Softly protect top HUD score bar and bottom pad edge while allowing full-club sweeps.
 float mask=smoothstep(.04,.16,uv.y)*(1.-smoothstep(.93,1.,uv.y));
 float wide=smoothstep(1.9,3.4,size.x/size.y);
 float corner=smoothstep(.24,.45,abs(uv.x-.5));
 mask*=1.-wide*(.45+.35*corner)*smoothstep(.76,.94,uv.y);

 vec3 rgb=vec3(0.);
 if(mode<.5){
   // Ambient volumetric club haze + CO2 cryo plume scatter
   float stageBand=smoothstep(.22,.46,uv.y)*(1.-smoothstep(.88,1.,uv.y));
   float glow=1.-smoothstep(.04,.58,abs(uv.y-.62));
   float sides=smoothstep(.08,.46,abs(uv.x-.5));
   rgb=vec3(.86,.095,.055)*(.14+.62*glow)*fog.r*(.28+.46*pulse.x+.24*pulse.z)*stageBand;
   rgb+=vec3(.92,.96,1.)*fog.g*(.52+.22*pulse.y+.24*pulse.w)*stageBand;
   rgb+=vec3(.62,.03,.01)*sides*glow*(.08+.26*pulse.y)*stageBand;
 }else if(mode<1.5){
   // Real-club sharp laser beam with visible smoke/haze scattering along the beam.
   float width=max(.15,paint.a);
   float beamR=d/(width*(.48+.72*x));
   float razor=exp(-beamR*beamR*3.4);
   float body=1.-smoothstep(.05,1.15,beamR);
   float halo=1./(1.+beamR*beamR*.38);
   // Visible haze/smoke pockets dancing along the laser shaft.
   float smokeSpeck=.52+.95*fog.r+1.1*fog.g+.45*fog.b;
   float shaftFade=(1.-smoothstep(.74,1.,x))*smoothstep(0.,.03,x);
   vec3 hotCore=vec3(1.,.96,.92)*razor*1.15;
   vec3 satBeam=paint.rgb*(.78*body+.46*halo+.16*exp(-beamR*.32))*smokeSpeck;
   rgb=(satBeam+hotCore*(.42+.58*smokeSpeck))*shaftFade;
 }else if(mode<2.5){
   // Moving-head volumetric spotlight cone cutting through club haze.
   float width=max(.1,paint.a);
   float r=d/(2.2+width*x);
   float cone=(1.-smoothstep(.46,1.,r))*.54+.56*exp(-2.8*r*r);
   float air=.34+1.35*fog.r+1.1*fog.g;
   float fade=1.-smoothstep(.72,1.,x);
   rgb=paint.rgb*cone*air*fade*(.24+.76/(1.+6.5*x));
 }else if(mode<3.5){
   // Fixture emitter lens / strobe point source.
   float width=max(.1,paint.a);
   float r=length(vec2((x-.5)*2.,d/width));
   rgb=paint.rgb*(exp(-r*3.2)*1.15+1.05*exp(-r*20.))*(1.+fog.r*.9);
  }else if(mode>4.5){
   float width=max(.1,paint.a);
   float r=length(vec2((x-.5)*2.,d/width));
   rgb=paint.rgb*exp(-r*r*9.);
 }else{
   // Mode 4: Eye Glare — camera-facing laser lens flare, anamorphic streak & soft wash-out.
   float width=max(.1,paint.a);
   vec2 p=vec2((x-.5)*2.,local.y/width);
   float r=length(p);
   float hot=exp(-r*r*42.)*1.28;
   float bloom=exp(-r*3.8)*.46+exp(-r*1.35)*.17;
   // Sleek horizontal anamorphic streak (classic club camera / PS2 lens flare).
   float anamorphic=exp(-abs(p.y)*24.)*exp(-abs(p.x)*1.35)*1.12;
   // Crisp 6-point star diffraction rays.
   float ang=atan(p.y,p.x);
   float star=pow(max(0.,cos(ang*3.)),10.)*exp(-r*3.2)*.52;
   // Mild momentary wash-out halo that stays gentle over the lower note highway.
   float laneProtect=smoothstep(.16,.44,uv.y);
   vec3 flareCol=paint.rgb*(bloom+anamorphic*.85+star)+vec3(1.,.97,.93)*(hot+anamorphic*.45);
   rgb=flareCol*(.42+.58*laneProtect);
   mask=1.;
 }

 vec3 outCol=rgb*mask;
 float lum=max(outCol.r,max(outCol.g,outCol.b));
 if(lum>.012&&!((mode>.5&&mode<1.5)||mode>3.5)){
   float b=bayer4(ivec2(gl_FragCoord.xy));
   outCol=max(vec3(0.),floor(outCol*26.+b+.5)/26.);
 }
 color=vec4(outCol,1.);
}
