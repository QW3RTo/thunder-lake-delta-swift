#version 300 es
layout(location=0) in vec4 ends;
layout(location=1) in vec4 profile; // radii in pixels, type, strength
layout(location=2) in vec4 tint;
uniform vec2 size;
out vec2 uv;
out vec2 local;
flat out vec4 paint;
flat out float mode;
void main(){
 float along=float(gl_VertexID/2);
 float edge=float(gl_VertexID%2)*2.-1.;
 vec2 axis=(ends.zw-ends.xy)*size;
 vec2 normal=vec2(-axis.y,axis.x)/max(.001,length(axis));
 float width=mix(profile.x,profile.y,along);
 vec2 xy=mix(ends.xy,ends.zw,along)+normal*edge*width/size;
 uv=vec2(xy.x,1.-xy.y);
 local=vec2(along,edge*width);
 paint=vec4(tint.rgb*profile.w,tint.a);
 mode=profile.z;
 gl_Position=vec4(uv*2.-1.,0.,1.);
}
