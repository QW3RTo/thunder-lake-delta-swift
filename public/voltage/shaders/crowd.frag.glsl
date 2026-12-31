#version 300 es
precision highp float;
in vec3 N;
in vec3 V;
in float kind;
in float trail;
uniform vec3 light;
uniform vec4 rimLight;
uniform vec4 sweep;
uniform vec2 size;
uniform float pyroHeat;
uniform vec2 calm; // x: 1 normally, 0 with reduced motion; y: light-flash amount 0..1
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
vec3 quantPS2(vec3 c, ivec2 px){
 float d=bayer4(px);
 return floor(clamp(c,0.,1.)*28.+d+.5)/28.;
}

float flamePocketX(int i,bool tall){
 // Matches the crowd flame pockets drawn on the pyro layer.
 if(tall){
  if(i==0)return .21; if(i==1)return .31; if(i==2)return .69; return .79;
 }
 if(i==0)return .18; if(i==1)return .29; if(i==2)return .38;
 if(i==3)return .62; if(i==4)return .71; return .82;
}
vec3 lightPalette(float i){
 float k=mod(i,6.);
 if(k<.5)return vec3(1.,.18,.55);
 if(k<1.5)return vec3(.15,.85,1.);
 if(k<2.5)return vec3(.55,1.,.25);
 if(k<3.5)return vec3(1.,.72,.18);
 if(k<4.5)return vec3(.55,.35,1.);
 return vec3(.2,.45,1.);
}
float flickerLight(float i,float t){
 float tt=t*mix(.35,1.,calm.x);
 float a=sin(tt*7.3+i*2.17)*sin(tt*3.1+i*1.31);
 float b=sin(tt*13.7+i*4.7);
 float f=clamp(.42+.58*smoothstep(-.35,.55,a*.7+b*.3),0.,1.);
 // Light flashes off: steady faint glow. Otherwise scale the flicker depth.
 return mix(.55,f,calm.y);
}
void main(){
 vec3 n=normalize(N);
 float h=sin(V.x*.022+light.z)*.5+.5;
 vec3 src=normalize(vec3(.7-h*1.4,.51,-1.));
 float rim=pow(1.-clamp(n.z,0.,1.),1.35);
 float topRim=pow(max(0.,n.y),1.45)*(.45+.55*rim);
 float back=pow(max(0.,dot(n,src)),1.15);
 float side=max(0.,dot(n,normalize(vec3(sin(V.x*.023-light.z)*.97,.41,-.27))));
 vec3 lightCol=vec3(1.,.18,.08)+vec3(.34,.48,.40)*light.y;
 float wash=max(.58,light.x)+.88*light.y+.36*h;
 float brightness=.36+.74*kind;
 float red=(.055+rim*.52+topRim*.68+back*1.08+side*side*.45)*wash*brightness;
 // Moving rim of reflected stage light across the crowd silhouettes.
 vec3 edge=vec3(1.,.18,.1)*trail*(.58*rim+.42*back);
 // Moving spots grazing shoulders & raised hands with stronger PS2 glossy rim.
 float lx=V.x/size.x-.5;
 float inBeam=1.-smoothstep(.012,.105,abs(abs(lx)-(.235+sweep.x*.19)));
 vec3 halfVec=normalize(vec3(.74*sweep.x,.95,.28));
 float glossy=pow(max(0.,dot(n,halfVec)),9.)*(.3+.7*kind);
 float intensity=(.38+.62*inBeam)*(sweep.y*.28+sweep.z*.92+.4*sweep.w);
 edge+=vec3(1.,.11,.055)*rim*intensity*.46
      +vec3(1.,.70,.56)*glossy*intensity*1.2;
 float pool=1.-smoothstep(.015,.125,abs(abs(lx)-rimLight.x));
 float depth=smoothstep(-30.,45.,V.z);
 float response=rimLight.y*(.26+.34*rimLight.w)+rimLight.z;
 edge+=vec3(1.,.15,.07)*response*(.36*rim+.33*back)*(1.-.36*depth);
 edge+=vec3(1.,.82,.68)*pool*response*(.34*rim+.32*glossy+.22*back);
 // Warm upward firelight from crowd flame jets & spark fountains.
 float fireUp=max(0.,dot(n,normalize(vec3(sin(V.x*.05)*0.4,-.45,.8))))*pyroHeat;
 vec3 fireCol=vec3(1.,.48,.12)*fireUp*(.55+.55*rim)+vec3(1.,.74,.32)*pyroHeat*rim*.42;
 // Crisp crimson-amber stage backlight around heads, shoulders and raised hands (PS2 look preserved)
 vec3 stageRim=vec3(1.,.38,.20)*topRim*(.46+.52*wash)+vec3(1.,.64,.40)*pow(rim,1.85)*(.42+.46*wash)*kind;
 // Crowd atmosphere overhaul: bodies are near-black silhouettes; only thin rims,
 // flame light and distant coloured flicker lights pick them out of the dark.
 vec3 col=vec3(.068,.020,.024)+red*lightCol+vec3(.048,.015,.008)*kind+edge+stageRim+fireCol;
 col*=vec3(.20,.17,.19);
 col+=vec3(.006,.0045,.006);
 // Local flame light: warm pools around the flame pockets, stronger on the lower body.
 float flameBand=smoothstep(.30,.50,V.y/size.y);
 float flameLight=0.;
 bool tallCrowd=size.x/size.y<3.6;
 int pockets=tallCrowd?4:6;
 for(int i=0;i<6;i++){
  if(i>=pockets)break;
  float fx=flamePocketX(i,tallCrowd);
  float dx=(V.x/size.x-fx)*size.x/size.y*1.35;
  float dy=(V.y/size.y-.40)*.9;
  flameLight+=exp(-(dx*dx+dy*dy)*26.);
 }
 flameLight=min(1.,flameLight)*(.55+.45*pyroHeat);
 float flameFace=max(0.,dot(n,normalize(vec3(0.,-.35,.9))));
 col+=vec3(1.,.46,.14)*flameLight*(.16+.46*flameFace+.34*rim)*(.55+.45*flameBand);
 // Distant flicker lights: faint coloured spill on the far rows only.
 float farRows=1.-smoothstep(-6.,26.,V.z);
 vec3 spill=vec3(0.);
 for(int i=0;i<10;i++){
  float fi=float(i);
  float lx2=.5+(fract(fi*.618+.13)-.5)*1.02;
  float ly2=.335+.05*fract(fi*.377+.41);
  float dx=(V.x/size.x-lx2)*size.x/size.y;
  float dy=(V.y/size.y-ly2)*1.6;
  float flick=flickerLight(fi,light.z);
  spill+=lightPalette(fi)*exp(-(dx*dx+dy*dy)*150.)*flick;
 }
 col+=spill*farRows*(.14+.30*rim+.14*topRim);
 // PS2 hardware-style depth fog: back rows fade into smoky crimson club haze.
 float farFog=(1.-depth)*(.26+.2*clamp(light.x,0.,1.));
 vec3 fogCol=vec3(.13,.022,.024)*(.55+.65*light.x)+vec3(.06,.02,.015)*rimLight.y;
 col=mix(col,fogCol*.22,clamp(farFog,0.,.40));
 color=vec4(quantPS2(col,ivec2(gl_FragCoord.xy)),1.);
}
