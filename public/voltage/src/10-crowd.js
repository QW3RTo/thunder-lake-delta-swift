var xa=__SHADER_xa__,La=__SHADER_La__,Ca={head:[[0,.16,.22,.07],[.09,.255,.305,.066],[.26,.315,.38,.045],[.55,.366,.408,0],[.77,.341,.405,-.015],[.9,.252,.324,-.022],[1,.048,.045,0]],body:[[-2,.87,.49],[0,.86,.46],[.55,.868,.5],[.7,1,.534],[.85,.918,.441],[.945,.61,.364],[1,.27,.25]],oval:[[0,.04,.04],[.09,.57,.57],[.28,.884,.884],[.5,1,1],[.72,.884,.884],[.91,.56,.56],[1,.03,.03]],arm:[[0,.51,.51],[.072,.95,.95],[.29,1,1],[.59,.879,.877],[.89,.7,.711],[1,.57,.57]],palm:[[0,.77,.71],[.31,.96,.93],[.8,1,1],[1,.83,.8]],hat:[[0,.96,.94],[.13,1,1],[.61,.91,.98],[.82,.73,.77],[1,.2,.26]]};
function Ta(t,e=12){
  let n=[],s=[];
  return t.forEach(([a,o,i,r=0],l)=>{
    let c=t[Math.max(0,l-1)],f=t[Math.min(t.length-1,l+1)];
    for(let d=0;d<e;d++){
      let u=w0*d/e,p=_t(u),S=it(u),b=(p*p*(f[1]-c[1])+S*S*(f[2]-c[2]))/(f[0]-c[0]);
      if(n.push(o*p,a,i*S+r,p,-b,S),l){
        let m=(l-1)*e+d,y=(l-1)*e+(d+1)%e;
        s.push(m,m+e,y,y,m+e,y+e)
      }
    }
  }),[new Float32Array(n),new Uint16Array(s)]
}
function Ka(t,e){
  let[n,s]=Ta(e),a=t.createVertexArray();
  t.bindVertexArray(a);
  function o(c,f,d=t.STATIC_DRAW){
    let u=t.createBuffer();
    return t.bindBuffer(c,u),t.bufferData(c,f,d),u
  }
  function i(c,f,d,u,p=0){
    t.enableVertexAttribArray(c),t.vertexAttribPointer(c,f,t.FLOAT,!1,d*4,u*4),t.vertexAttribDivisor(c,p)
  }
  o(t.ARRAY_BUFFER,n),i(0,3,6,0),i(1,3,6,3),o(t.ELEMENT_ARRAY_BUFFER,s);
  let r=new Float32Array(13*2048),l=o(t.ARRAY_BUFFER,r.byteLength,t.DYNAMIC_DRAW);
  return i(2,3,13,0,1),i(3,3,13,3,1),i(4,3,13,6,1),i(5,4,13,9,1),{data:r,k:0,draw(){
    t.bindVertexArray(a),t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferSubData(t.ARRAY_BUFFER,0,r,0,this.k),t.drawElementsInstanced(t.TRIANGLES,s.length,t.UNSIGNED_SHORT,0,this.k/13),this.k=0
  }}
}
function pt(t,e,n,s,a,o=0,i=0,r=0,l=1,c=1){
  let f=_t(o),d=it(o),u=_t(i),p=it(i),S=_t(r),b=it(r),m=e[0],y=e[1],x=e[2],k=t.data,T=f*u*s,w=d*u*s,P=p*s,L=t.k;
  return k[L++]=(f*S+d*p*b)*n,k[L++]=(-d*S+f*p*b)*n,k[L++]=-u*b*n,k[L++]=w,k[L++]=T,k[L++]=P,k[L++]=(f*b-d*p*S)*a,k[L++]=(-d*b-f*p*S)*a,k[L++]=u*S*a,k[L++]=m,k[L++]=y,k[L++]=x,k[L++]=l,t.k=L,[m+w*c,y+T*c,x+P*c]
}
var xt=(t,e=0,n=0,s=0)=>[t[0]+e,t[1]+n,t[2]+s],Nn=class{
  constructor(e){
    this.canvas=e;
    let n=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!0,stencil:!1,powerPreference:"low-power"});
    if(!n)return;
    this.gl=n;
    let s=n.createProgram();
    if(n.attachShader(s,Ns(n,n.VERTEX_SHADER,xa)),n.attachShader(s,Ns(n,n.FRAGMENT_SHADER,La)),n.linkProgram(s),!n.getProgramParameter(s,n.LINK_STATUS))throw Error(n.getProgramInfoLog(s));
    n.useProgram(s),this.size=n.getUniformLocation(s,"size"),this.rim=n.getUniformLocation(s,"rimLight"),this.light=n.getUniformLocation(s,"light"),this.sweep=n.getUniformLocation(s,"sweep"),this.surge=n.getUniformLocation(s,"surge"),this.snap=n.getUniformLocation(s,"snap"),this.pyroHeat=n.getUniformLocation(s,"pyroHeat"),this.calm=n.getUniformLocation(s,"calm"),n.enable(n.DEPTH_TEST),this.mesh=Object.fromEntries(Object.entries(Ca).map(([i,r])=>[i,Ka(n,r)]));
    let a=127,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;
    this.people=[];
    for(let i=0;i<3;i++)for(let r=0;r<32;r++){
      let l=r>=18,c=l?r-18:r,f=i*390+(c+o()*.36)*390/(l?14:18),d=Math.abs(f%390-195)/195,u=(l?33:18)+o()*5+d*(l?5:1),p=l&&c===6;
      this.people.push({id:r,x:f,base:(l?44:60)+d*d*5+o()*9,h:u,z:l?34+c:-22+c,lead:p,phase:o()*w0,speed:o()*.49+.42,right:o(),left:o(),hair:o(),profile:o()*1.25-.625,edge:d})
    }
    e.addEventListener("webglcontextlost",()=>{
      this.gl=null,e.hidden=!0
    })
  }
  person(e,n,s,a){
    let o=this.mesh,{h:i,id:r,z:l,phase:c,base:f}=e,d=this.loop?c+it(n*Ze*.5+c)*1.13:n*e.speed+c,u=n*w0+c*.28,p=_t(u*.5)*.11+it(d)*.17,S=(.44+.69*s)*(.2*_t(u+.95)+.09*it(u/2)+s*.3*Math.max(0,it(u+1))**2),b=0;
    if(a){
      let{track:L,jump:h,build:g,kick:v}=a,K=L==="drift"?.5:L==="cross"?1:.75;
      p+=(1-K)*it(n*Ze*.5+c*.2)*.38;
      let B=n-(l>0?0:.08)-c*.017,$=B-Math.floor(B),C=e.speed>.64||!(Math.floor(B)&1)?1:.38,E=R($/(.56+e.speed*.21));
      b=4*E*(1-E)*h*C;
      let A=h*C*it(R(($-.72)/.28)*Ze);
      S=S*(.55+K*.45)*(1-h*.65)+b*(.48+.28*K)-.19*A-g**2*.27-v*.055-(a.audio?.punch??0)*.083,S=Math.min(S,(88-f)/i-.49*s)
    }
    let m=it(d)*.079+.074*it(u*.25+c),y=[e.x+p*i,f+i*(S+s*.49),l],x=xt(y,0,-1.12*i,0),k=.74+.16*e.edge;
    pt(o.body,xt(x,-m*1.8*i,-1.32*i),k*i,1.53*i,i*.83,m,0,e.profile,.15),pt(o.arm,xt(x,0,-.18*i),.24*i,.72*i,.276*i,m,.09,0,.7);
    let T=.14*_t(u+.9)+.09*it(d*1.5),w=xt(x,m*.71*i,.29*i,.12*i),P=pt(o.head,w,i,i,i,m*1.58,T,e.profile,.52,.62);
    if(e.hair>.88)pt(o.hat,P,.39*i,.433*i,.43*i,m,T,e.profile,.18),pt(o.oval,xt(P,.32*i*it(e.profile),-.038*i,.321*i),.43*i,.092*i,.425*i,m,.073,e.profile,.25);else if(pt(o.oval,xt(P,0,-.086*i,-.099*i),.39*i,i*(.58+e.hair*.1),.43*i,m,T,e.profile,.21),e.hair<.33)pt(o.arm,xt(P,i*.07*it(d),-.946*i,-.185*i),.486*i,1.04*i,.393*i,m+.042*_t(d-.39),T,e.profile,.1),r%3===0&&pt(o.oval,xt(P,-.123*i,.28*i,-.083*i),.25*i,.433*i,.211*i,m,0,0,.22);else if(e.hair<.61)for(let L=0;L<6;L++)pt(o.oval,xt(P,i*.25*_t(L),i*.077*it(L),i*.25*it(L)),.186*i,i*(.45+.06*_t(3*L)),.179*i,-.16+it(L)*.45,T,0,.16);
    for(let L of[-1,1]){
      let h=e.lead&&L===1?.75:(L===1?e.right:e.left)*(l>0?.76:.95),g=it(.46*d+.5*L+r),v=a?.08*a.lift+.09*a.jump+b*.15-.13*a.build:0,K=e.lead&&L===1?.98:R(2.4*(h+.48*s+.09*g+v-.48));
      if(K<.02)continue;
      let B=xt(x,L*.69*i,0,.01*i),$=it(d+L)*.217+it(u*.5+.52*L)*.068-(e.lead?.17:0),C=L*(2.18-1.88*K+.111*g-.14*b)+$,E=.58*g+.15+b*(.51*R((g+.55)*2)-.25),A=pt(o.arm,B,i*.217,i*1.23,i*.179,C,E,0,.68,.94);
      pt(o.oval,xt(B,0,-.176*i),.22*i,.41*i,.209*i,C,E,0,.29),C=C*.38-L*(.91-.63*K)+$*.85;
      let Z=pt(o.arm,A,i*.158,i*1.13,i*.143,C,E*.6+.32,0,.9,.95);
      (r+L)%3===0&&pt(o.palm,xt(Z,0,-.127*i),i*.136,i*.102,i*.137,C,E*.6+.32,0,.15);
      let M=C*.64+it(n*(this.loop?Ze*.5:2)+c)*.134,V=(r*3+L+2)%7,J=e.lead||V<4,N=V===4,X=pt(o.palm,Z,.195*i,i*(J?.36:.384),.094*i,M,.13,.48*L,.98,.89);
      pt(o.oval,xt(Z,-L*.104*i,.07*i),.066*i,.244*i,.068*i,M-L*.514,.04,.1,.84);
      for(let q=0;q<4;q++){
        let j=J||N&&q>0,D=xt(X,L*(q-1.5)*.071*i,0,.01*i*(q-1)),st=M+(q-1.5)*L*(j?.042:.159),vt=pt(o.palm,D,.041*i,i*(j?.113:.156),.046*i,st,j?.84:.08,0,.96,.9);
        pt(o.oval,vt,.032*i,i*(j?.096:q===3?.116:.168),.037*i,st+.027,j?1.712:.37,0,.98)
      }
    }
  }
  draw(e,n,s,a,o=null){
    let{gl:i,canvas:r}=this;
    if(!i||r.hidden)return;
    let l=r.width,c=r.height;
    i.viewport(0,0,l,c);
    let f=l/c>2.05,d=f?1040:370;
    i.uniform2f(this.size,d,f?168:132),i.uniform1f(this.snap,o&&!H.reduce?1:0),i.uniform1f(this.pyroHeat,o?.director?.pyroHeat??0),i.uniform2f(this.calm,H.reduce?0:1,(H.flashes??70)/100),i.uniform2f(this.surge,o?.sway??0,o?.wave??0);
    let u=o?.audio;
    const dmx=o?.director;
    i.uniform4f(this.rim,dmx?.spot??0,dmx?.power??0,dmx?.reflection??0,dmx?.skill??0);
    i.uniform4f(this.sweep,u?.pan??0,u?.high??0,o?.impact??0,u?.punch??0),i.uniform3f(this.light,s,a,this.loop?it(e*Ze*.5):e*.36),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT);
    for(let p of this.people){
      if(!f&&p.x>=390)break;
      this.person(p,e,n,o)
    }
    for(let p of Object.values(this.mesh))p.draw()
  }
};
