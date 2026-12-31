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
 vec3 fog=texture(haze,uv).rgb;
 float x=local.x, d=abs(local.y);
 float mask=smoothstep(.05,.24,uv.y)*(1.-smoothstep(.92,1.,uv.y));
 // Protect the score and accuracy area on shallow landscape stages.
 float wide=smoothstep(2.,3.5,size.x/size.y);
 float corner=smoothstep(.22,.43,abs(uv.x-.5));
 mask*=1.-wide*(.55+.35*corner)*smoothstep(.64,.88,uv.y);
 vec3 rgb;
 if(mode<.5){
   float glow=1.-smoothstep(.04,.62,abs(uv.y-.35));
   float sides=smoothstep(.07,.46,abs(uv.x-.5));
   rgb=vec3(.86,.095,.055)*(.16+.7*glow)*fog.r*(.30+.48*pulse.x+.24*pulse.z);
   rgb+=vec3(1.,.55,.46)*fog.g*(.55+.22*pulse.y+.24*pulse.w);
   rgb+=vec3(.64,.032,.01)*sides*glow*(.09+.3*pulse.y);
 }else{
   float width=max(.1,paint.a);
   float air=.36+1.3*fog.r+1.15*fog.g;
   float fade=1.-smoothstep(.68,1.,x);
   if(mode<1.5){
     float r=d/(width*(.72+.65*x));
     float core=1.-smoothstep(.04,1.28,r);
     float halo=1./(1.+r*r*.24);
     // Chunky PS2 bloom halation around beam cores.
     float bloom=exp(-r*.34)*.22;
     rgb=(paint.rgb*(.66*core+halo*.64+bloom)*air+
       paint.rgb*vec3(.42,2.15,2.75)*core)*fade;
   }else if(mode<2.5){
     float r=d/(2.+width*x);
     float cone=(1.-smoothstep(.50,1.,r))*.52+.54*exp(-2.6*r*r);
     rgb=paint.rgb*cone*air*fade*(.24+.78/(1.+7.5*x));
   }else{
     float r=length(vec2((x-.5)*2.,d/width));
     rgb=paint.rgb*(exp(-r*3.4)*1.12+.95*exp(-r*20.))*(1.+fog.r);
   }
 }
 vec3 outCol=rgb*mask;
 // Ordered PS2 dithering on visible light (keep pure black zero for additive blend).
 float lum=max(outCol.r,max(outCol.g,outCol.b));
 if(lum>.012){
   float b=bayer4(ivec2(gl_FragCoord.xy));
   outCol=max(vec3(0.),floor(outCol*26.+b+.5)/26.);
 }
 color=vec4(outCol,1.);
}
