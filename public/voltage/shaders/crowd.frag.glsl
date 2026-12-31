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
out vec4 color;
void main(){
 vec3 n=normalize(N);
 float h=sin(V.x*.022+light.z)*.5+.5;
 vec3 src=normalize(vec3(.7-h*1.4,.51,-1.));
 float rim=pow(1.-clamp(n.z,0.,1.),2.);
 float back=pow(max(0.,dot(n,src)),1.35);
 float side=max(0.,dot(n,normalize(vec3(sin(V.x*.023-light.z)*.97,.41,-.27))));
 float beard=fract(sin(dot(floor(gl_FragCoord.xy),vec2(23.623,67.821)))*340.78);
 vec3 lightCol=vec3(1.,.112,.045)+vec3(.3,.48,.42)*light.y;
 float wash=light.x+.78*light.y+.25*h;
 float brightness=.17+.83*kind;
 float red=(.009+rim*.115+back*.86+side*side*.27)*wash*brightness;
 // A moving rim of reflected light keeps the front of the crowd in shadow.
 vec3 edge=vec3(1.,.165,.09)*trail*(.54*rim+.38*back);
 // A pair of moving spots grazing the shoulders, viewed in reflection.
 float lx=V.x/size.x-.5;
 float inBeam=1.-smoothstep(.012,.095,abs(abs(lx)-(.235+sweep.x*.19)));
 vec3 halfVec=normalize(vec3(.74*sweep.x,.95,.28));
 float glossy=pow(max(0.,dot(n,halfVec)),11.)*(.25+.75*kind);
 float intensity=(.35+.65*inBeam)*(sweep.y*.24+sweep.z*.84+.35*sweep.w);
 edge+=vec3(1.,.092,.047)*rim*intensity*.39
      +vec3(1.,.64,.52)*glossy*intensity;
 float pool=1.-smoothstep(.015,.115,abs(abs(lx)-rimLight.x));
 float depth=smoothstep(-30.,45.,V.z);
 float response=rimLight.y*(.24+.32*rimLight.w)+rimLight.z;
 edge+=vec3(1.,.139,.065)*response*(.32*rim+.29*back)*(1.-.39*depth);
 edge+=vec3(1.,.78,.65)*pool*response*(.29*rim+.27*glossy+.19*back);
 color=vec4(vec3(.018,.006,.009)+(.016*beard-.007)+red*lightCol+vec3(.016,.004,.0)*kind+edge,1.);
}