#version 300 es
precision highp float;
uniform sampler2D clouds;
uniform vec4 flow; // seconds, aspect, detail, haze
uniform vec3 jet; // beat age, pressure, second bank
in vec2 uv;
out vec4 density;
float plume(vec2 p,float age,float side,float noise){
 float rise=.79-p.y;
 float head=.53*(1.-exp(-age*1.85));
 float spread=.016+.13*max(0.,rise)+.011*age;
 float dx=abs(p.x)-side+.055*rise+spread*(noise-.5)*1.8;
 float column=1.-smoothstep(.06,1.3,abs(dx)/spread);
 return column*smoothstep(-.01,.07,rise)*(1.-smoothstep(head-.07,head+.13,rise))
   *smoothstep(-.12,.06,rise-max(0.,age-1.6)*.17)*(1.-smoothstep(2.,5.,age));
}
void main(){
 float t=flow.x;
 vec2 p=vec2(uv.x-.5,1.-uv.y);
 vec2 q=p*vec2(flow.y,1.);
 vec2 curl=texture(clouds,q*.43+vec2(t*.012,-t*.008)).rg-.5;
 vec2 adv=q+curl*.32;
 float farFog=texture(clouds,adv*.66-vec2(t*.016,0.)).r;
 float nearFog=texture(clouds,adv*1.25+vec2(t*.029,t*.014)).g;
 float f=mix(farFog,nearFog,.43);
 if(flow.z>=2.)f+=.24*(texture(clouds,adv*2.7+t*.021).r-.5);
 float steam=0.;
 if(jet.x>=0.&&jet.x<5.){
   vec2 drift=q+vec2(.02*t,jet.x*.125);
   float eddy=texture(clouds,drift*1.45+curl*.34).g;
   float fine=texture(clouds,drift*3.1+eddy*.14).r;
   steam=plume(p,jet.x,.316,eddy)+jet.z*plume(p,max(0.,jet.x-.63),.18,fine);
   float detail=flow.z>=2.?texture(clouds,drift*6.8+curl*.52).g:.5;
   steam*=jet.y*smoothstep(.22,.71,.55*eddy+.32*fine+.13*detail);
 }
 density=vec4(smoothstep(.12,.85,f)*flow.w,steam,nearFog,1.);
}
