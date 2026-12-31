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
void main(){
 vec3 fog=texture(haze,uv).rgb;
 float x=local.x, d=abs(local.y);
 float mask=smoothstep(.09,.31,uv.y)*(1.-smoothstep(.91,1.,uv.y));
 // Protect the score and accuracy area on shallow landscape stages.
 float wide=smoothstep(2.,3.5,size.x/size.y);
 float corner=smoothstep(.22,.43,abs(uv.x-.5));
 mask*=1.-wide*(.65+.35*corner)*smoothstep(.59,.85,uv.y);
 vec3 rgb;
 if(mode<.5){
   float glow=1.-smoothstep(.04,.55,abs(uv.y-.37));
   float sides=smoothstep(.07,.46,abs(uv.x-.5));
   rgb=vec3(.83,.083,.05)*(.14+.65*glow)*fog.r*(.28+.47*pulse.x+.23*pulse.z);
   rgb+=vec3(.99,.52,.45)*fog.g*(.52+.2*pulse.y+.22*pulse.w);
   rgb+=vec3(.6,.026,.008)*sides*glow*(.08+.28*pulse.y);
 }else{
   float width=max(.1,paint.a);
   float air=.33+1.25*fog.r+1.1*fog.g;
   float fade=1.-smoothstep(.68,1.,x);
   if(mode<1.5){
     float r=d/(width*(.72+.65*x));
     float core=1.-smoothstep(.04,1.24,r);
     float halo=1./(1.+r*r*.32);
     rgb=(paint.rgb*(.62*core+halo*.58+.104*exp(-r*.21))*air+
       paint.rgb*vec3(.38,2.1,2.7)*core)*fade;
   }else if(mode<2.5){
     float r=d/(2.+width*x);
     float cone=(1.-smoothstep(.52,1.,r))*.48+.52*exp(-3.*r*r);
     rgb=paint.rgb*cone*air*fade*(.22+.78/(1.+8.*x));
   }else{
     float r=length(vec2((x-.5)*2.,d/width));
     rgb=paint.rgb*(exp(-r*4.)+.91*exp(-r*24.))*(1.+fog.r);
   }
 }
 color=vec4(rgb*mask,1.);
}
