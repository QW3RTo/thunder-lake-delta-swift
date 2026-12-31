#version 300 es
layout(location=0) in vec3 p;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 x;
layout(location=3) in vec3 y;
layout(location=4) in vec3 z;
layout(location=5) in vec4 pos;
uniform vec2 size;
uniform vec2 surge;
uniform float snap;
out vec3 N;
out vec3 V;
out float kind;
out float trail;
void main(){
 vec3 m=pos.xyz+x*p.x+y*p.y+z*p.z;
 float lens=1000./(1000.-m.z);
 V=m;
 kind=pos.w;
 vec2 view=m.xy-vec2(size.x*.5,0.);
 // The first row moves past the lens faster than the dancers behind it.
 view.x+=surge.x*(m.z+28.)*.09;
 view*=lens;
 // Roll the projection off near the top edge of the fisheye in portrait.
 float cap=size.y*.78;
 float over=max(0.,view.y-cap);
 view.y=min(view.y,cap)+over/(1.+over/(size.y*.57));
 vec4 clip=vec4(view*2./size+vec2(0.,-1.),-m.z/230.,1.);
 // Subtle PS2-era subpixel vertex snapping when motion is enabled.
 if(snap>.5){
  vec2 grid=vec2(210.,120.);
  clip.xy=floor(clip.xy*grid+.5)/grid;
 }
 gl_Position=clip;
 float radius=abs(view.x)/size.x*.44+clamp((72.-m.z)*.006,0.,.66);
 trail=surge.y>0.?1.-smoothstep(.02,.23,abs(radius-surge.y)):0.;
 N=normalize(mat3(x/dot(x,x),y/dot(y,y),z/dot(z,z))*normal);
}
