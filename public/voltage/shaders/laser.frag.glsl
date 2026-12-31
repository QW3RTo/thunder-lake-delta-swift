#version 300 es
precision highp float;
uniform sampler2D clouds;
uniform vec2 size;
uniform vec2 pixels;
uniform vec4 flow; // time, detail, reduced motion, unused
uniform vec4 lanes; // lane start, strike, top half-width, bottom half-width
in vec2 uv;
in vec2 local;
flat in vec4 paint;
flat in float mode;
out vec4 color;

float filtered(float d,float radius,float pix){
 float r=max(radius,.01);
 float aa=sqrt(r*r+pix*pix*.28);
 return exp(-d*d/(aa*aa))*(r/aa);
}

void main(){
 float x=local.x,d=abs(local.y);
 float pix=size.y/max(1.,pixels.y);
 float aspect=size.x/size.y;
 float mask=smoothstep(.035,.13,uv.y)*(1.-smoothstep(.91,.99,uv.y));

 // Keep the note highway readable without cutting hard edges into the beams.
 float laneT=(uv.y-lanes.x)/max(.01,lanes.y-lanes.x);
 float halfLane=mix(lanes.z,lanes.w,clamp(laneT,0.,1.));
 float inLane=(1.-smoothstep(halfLane-.025,halfLane+.035,abs(uv.x-.5)))*smoothstep(-.08,.12,laneT);
 mask*=1.-.88*inLane;

 vec3 paintColor=paint.rgb;
 float strength=max(paintColor.r,max(paintColor.g,paintColor.b));
 vec3 tint=paintColor/max(strength,.0001);
 vec3 rgb=vec3(0.);

 if(mode<1.5){
   vec2 p=vec2((uv.x-.5)*aspect,uv.y);
   float t=flow.x;
   float n=texture(clouds,p*.72+vec2(t*.012,-t*.008)).r;
   float smoke=.5;
   if(flow.y>=1.){
     float n2=texture(clouds,p*1.65+vec2(-t*.019,t*.011)+n*.18).g;
     smoke=n*.65+n2*.35;
   }else smoke=n;
   float haze=.48+.72*smoothstep(.22,.80,smoke);

   float radius=max(.25,paint.a*(.82+.30*x));
   float core=filtered(d,radius*.62,pix);
   float inner=filtered(d,radius*1.8,pix);
   float halo=exp(-pow(d/(radius*(flow.y>=2.?5.2:4.2)),2.));
   // Avoid a visible edge where the geometry quad ends.
   float support=1.-smoothstep(radius*6.,radius*10.,d);
   float shaft=smoothstep(0.,.025,x)*(1.-smoothstep(.88,1.,x));
   vec3 coreColor=mix(tint,vec3(1.,.98,.95),.72);
   vec3 beam=coreColor*core*1.65+tint*(inner*1.05*haze+halo*.27*haze);
   // Smooth tone mapping retains saturated colour around the bright core.
   beam*=strength;
   rgb=(vec3(1.)-exp(-beam*1.35))*support*shaft;
 }else if(mode<4.5 && mode>3.5){
   float width=max(.1,paint.a);
   vec2 p=vec2((x-.5)*2.,local.y/width);
   float r2=dot(p,p);
   float r=sqrt(r2);
   // Core is circular in normalized quad space; correct horizontal stretch.
   float stretch=flow.w>0.?flow.w:1.;
   vec2 cp=vec2(p.x*stretch,p.y);
   float cr2=dot(cp,cp),cr=sqrt(cr2);
   float hot=exp(-cr2*30.);
   float bloom=exp(-cr*4.5)*.68+exp(-cr*1.8)*.22;
   float streakWidth=max(.027,pix*1.2/width);
   float streak=exp(-p.y*p.y/(streakWidth*streakWidth))*exp(-abs(p.x)*1.8);
   float star=0.;
   if(flow.y>=2.){
     float a=abs(cp.x*.7071+cp.y*.7071);
     float b=abs(cp.x*.7071-cp.y*.7071);
     star=(exp(-a*a/ .0008)+exp(-b*b/.0008))*exp(-cr*5.)*.13;
   }
   float edge=(1.-smoothstep(.65,1.,abs(p.x)))*(1.-smoothstep(.65,1.,abs(p.y)));
   vec3 flare=tint*(bloom+streak*.95+star)+vec3(1.,.97,.93)*(hot*1.8+streak*.65);
   rgb=(vec3(1.)-exp(-flare*strength*1.35))*edge;
   mask=1.-.88*inLane;
 }else{
   float width=max(.1,paint.a);
   vec2 p=vec2((x-.5)*2.,local.y/width);
   float r2=dot(p,p);
   float glow=exp(-r2*9.)*.45+exp(-r2*55.)*.85;
   rgb=(vec3(1.)-exp(-(tint*glow+vec3(1.)*exp(-r2*90.)*.6)*strength));
   rgb*=1.-smoothstep(.7,1.,r2);
 }
 color=vec4(rgb*mask,1.);
}
