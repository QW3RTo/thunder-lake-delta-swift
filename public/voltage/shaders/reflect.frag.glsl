#version 300 es
precision highp float;
uniform sampler2D sceneTex;
uniform vec4 geo;   // horizonY, boothTopY, aspect, time
uniform vec4 show;  // power, kick, pan, reflection
uniform vec4 fx;    // impact, flashes, quality, reduce
uniform vec4 lanes; // pad0, pad1, pad2, pad3
in vec2 uv;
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
 float sy=1.-uv.y; // 0 = top, 1 = bottom
 float horizon=geo.x;
 float boothTop=geo.y;
 if(sy<boothTop-.05){
   color=vec4(0.);
   return;
 }
 float edgeFade=smoothstep(boothTop-.04,boothTop+.045,sy);
 float t=clamp((sy-boothTop)/max(.06,1.-boothTop),0.,1.);

 // Perspective-stretched planar reflection with subtle glossy floor micro-ripples.
 float anim=fx.w>.5?0.:geo.w;
 float ripple=(sin(sy*135.+anim*2.1)*.0028+sin(uv.x*88.-sy*54.+anim*1.4)*.0019)*(.35+.65*t);
 float sx=.5+(uv.x-.5)/mix(.76,1.22,t)+ripple+show.z*.028*(.25+t);
 float ry=clamp(1.-pow(t,.76)*.92,.02,.98);

 // Anisotropic vertical streak blur: taps scale with quality tier (0..3).
 int halfTaps=fx.z>=2.5?4:(fx.z>=1.5?3:(fx.z>=.5?2:1));
 float streakSpread=(.028+.052*t)*(1.+.25*show.y);
 vec3 refl=vec3(0.);
 float wsum=0.;
 for(int i=-4;i<=4;i++){
   if(abs(i)>halfTaps)continue;
   float fi=float(i)/max(1.,float(halfTaps));
   float w=exp(-fi*fi*1.85);
   vec2 suv=vec2(clamp(sx+fi*.009*t,.01,.99),clamp(ry+fi*streakSpread,.01,.99));
   refl+=texture(sceneTex,suv).rgb*w;
   wsum+=w;
 }
 refl/=max(.001,wsum);

 // Boost bright stage lights into chunky PS2 glossy light streaks.
 vec3 hot=max(vec3(0.),refl-.16)*1.75;
 refl=refl*.88+hot;

 // Fresnel reflectivity: stronger at grazing horizon & glossy outer deck wings,
 // gently tempered in the center lane zone so notes stay razor-sharp.
 float dx=abs(uv.x-.5);
 float wing=smoothstep(.14,.42,dx);
 float fresnel=mix(.86,.44,pow(t,.58))*(.76+.52*wing);
 float drive=(.52+.52*show.x+.38*show.w+.28*show.y+.36*fx.x)*(.55+.45*fx.y);
 vec3 outCol=refl*fresnel*drive;

 // Specular highlights across left/right DJ decks, platters, and booth front lip.
 float deckBand=exp(-pow((t-.46)/.28,2.))*smoothstep(.16,.34,dx)*(1.-smoothstep(.46,.53,dx));
 float sweepL=exp(-pow((uv.x-(.16+show.z*.085))/.075,2.));
 float sweepR=exp(-pow((uv.x-(.84+show.z*.085))/.075,2.));
 float platterSpec=(sweepL+sweepR)*deckBand*(.42+.58*show.x+.65*fx.x)*(.45+.55*fx.y);
 outCol+=vec3(1.,.78,.66)*platterSpec*.62+vec3(1.,.24,.13)*deckBand*(.18+.28*show.x);

 // Metallic booth horizon lip light bleed (catches crowd & stage rim light).
 float lip=exp(-pow((sy-boothTop)/.022,2.));
 float lipSweep=.55+.45*cos((uv.x-.5)*6.283-show.z*2.6);
 outCol+=vec3(1.,.54,.40)*lip*lipSweep*(.32+.44*show.x+.36*fx.x)*(.5+.5*fx.y);

 // Glossy light bleed from active pad hits radiating onto the booth surface.
 float padY=exp(-pow((t-.84)/.18,2.));
 float p0=lanes.x*exp(-pow((uv.x-.27)/.11,2.));
 float p1=lanes.y*exp(-pow((uv.x-.42)/.11,2.));
 float p2=lanes.z*exp(-pow((uv.x-.58)/.11,2.));
 float p3=lanes.w*exp(-pow((uv.x-.73)/.11,2.));
 float padGlow=(p0+p1+p2+p3)*padY;
 outCol+=vec3(1.,.26,.16)*padGlow*.52+vec3(1.,.82,.68)*padGlow*.22;

 // Subtle brushed-surface micro-sheen along the horizontal booth edge.
 float brush=.92+.08*sin(uv.x*260.+sy*28.);
 outCol*=edgeFade*brush;

 // PS2 4x4 Bayer ordered dithering + quantization (keep near-zero black clean).
 float lum=max(outCol.r,max(outCol.g,outCol.b));
 if(lum>.01){
   float b=bayer4(ivec2(gl_FragCoord.xy));
   outCol=max(vec3(0.),floor(outCol*20.+b+.5)/20.);
 }
 color=vec4(outCol,1.);
}
