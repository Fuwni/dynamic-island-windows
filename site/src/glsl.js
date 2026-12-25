export const NOISE = `
uniform sampler2D uN,uH;uniform float uT,uLow;uniform vec3 uSun,uSunC,uZen,uHor;
const float AREA=320.;
float hgt(vec2 p){vec2 u=p/AREA+.5;float e=smoothstep(.5,.44,max(abs(u.x-.5),abs(u.y-.5)));return mix(-34.,texture2D(uH,u).r,e);}
float fb(vec2 p){return texture2D(uN,p).b*.6+texture2D(uN,p*2.13+.37).b*.28+texture2D(uN,p*4.7+.11).b*.12;}
vec3 sky(vec3 d,float cl){
  float y=max(d.y,0.),s=max(dot(d,uSun),0.);
  vec3 c=mix(uHor,uZen,1.-exp(-y*3.4));
  c+=uSunC*(pow(s,6.)*.10+pow(s,64.)*.35);
  if(cl>0.){vec2 q=d.xz/(d.y+.12);float a=fb(q*.055+vec2(uT*.0011,0.)),b=fb(q*.055+uSun.xz*.02+vec2(uT*.0011,0.));
    float k=smoothstep(.55,.80,a)*smoothstep(.0,.16,d.y)*cl,l=clamp(.62+(a-b)*3.2,0.,1.);
    c=mix(c,mix(uZen*.18+uHor*.60,uSunC*.55+uHor*.52,l),k*.86);}
  return c;
}`;

export const SKY_V = `varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`;
export const SKY_F = NOISE + `
varying vec3 d;uniform float uUnder,uStar,uCl;uniform vec3 uFog;
void main(){vec3 v=normalize(d);vec3 c=sky(v,uCl);float s=dot(v,uSun);c+=uSunC*smoothstep(.99955,.9998,s)*14.;
  if(uStar>0.){vec2 q=v.xz/(v.y+.4)*42.;vec2 i=floor(q);float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5);vec2 f=fract(q)-.5;c+=step(.93,h)*smoothstep(.12,.0,length(f))*uStar*(.5+.5*sin(uT*2.+h*90.))*smoothstep(.05,.4,v.y)*1.4;}
  c=mix(c,uFog*(1.+max(v.y,0.)*1.6),uUnder);gl_FragColor=vec4(c,1.);}`;

export const WATER_V = `varying vec3 w;varying vec4 rp;uniform mat4 uRM;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;rp=uRM*p;gl_Position=projectionMatrix*viewMatrix*p;}`;
export const WATER_F = NOISE + `
varying vec3 w;varying vec4 rp;
uniform sampler2D uR;uniform float uRe;uniform vec4 uRip[10];uniform vec4 uPul[4];uniform vec4 uCap;uniform vec3 uFog,uDeep,uLag;
vec3 nm(vec2 u){vec2 a=texture2D(uN,u).rg*2.-1.;return vec3(a.x,0.,a.y);}
void main(){
  vec3 V=cameraPosition-w;float D=length(V);V/=D;vec2 p=w.xz;float hz=hgt(p),calm=mix(1.,.45,smoothstep(-9.,-5.,hz)*step(length(p),62.));
  float far=smoothstep(40.,520.,D);
  vec3 g=nm(p*.021+uT*vec2(.006,.004))*.85+nm(p*.061+uT*vec2(-.011,.013))*.6*(1.-far*.6)+nm(p*.17+uT*vec2(.024,-.02))*.42*(1.-far)+nm(p*.43-uT*vec2(.05,.03))*.22*(1.-smoothstep(12.,90.,D));
  g*=.24*calm;float crest=0.;
  for(int i=0;i<10;i++){float a=uRip[i].w;if(a<=0.)continue;vec2 v=p-uRip[i].xy;float r=length(v)+.001,x=r-uRip[i].z*7.5,b=exp(-x*x*.55)*a*exp(-uRip[i].z*1.15);g.xz+=v/r*sin(x*2.4)*b*.5;crest+=cos(x*2.4)*b;}
  for(int i=0;i<4;i++){float a=uPul[i].y;if(a<=0.)continue;vec2 c=p-uCap.xy,q=c-clamp(c,-uPul[i].zw,uPul[i].zw);float r=length(q)+.001,x=r-uPul[i].x*11.,b=exp(-x*x*.16)*a*exp(-uPul[i].x*.8);g.xz+=q/r*sin(x*1.25)*b*.6;crest+=cos(x*1.25)*b;}
  vec3 N=normalize(vec3(g.x,1.,g.z));
  if(!gl_FrontFacing){
    vec3 I=-V;vec3 n=-N;float c=dot(I,-n);vec3 r=refract(I,n,1.33);
    vec3 up=mix(uFog*2.4+vec3(.22,.55,.5),uHor*.9+uSunC*.18,.22);
    float k=smoothstep(.42,.95,c);vec3 o=mix(uFog*1.35+g.x*.4,up,k);o+=uSunC*pow(max(dot(normalize(vec3(r.x,abs(r.y),r.z)+.0001),uSun),0.),90.)*2.*k;
    o+=vec3(.5,.8,.85)*pow(texture2D(uN,p*.05+uT*.01).a,3.)*.22;
    gl_FragColor=vec4(mix(o,uFog,1.-exp(-D*.013)),1.);return;}
  float dep=max(0.,-hgt(p+g.xz*3.2)),d0=max(0.,-hz);
  vec3 ca=vec3(texture2D(uN,p*.052+g.xz*.12+uT*vec2(.008,.004)).a*texture2D(uN,p*.071-uT*vec2(.006,.009)).a);
  vec3 sand=vec3(.90,.80,.61)*(.80+ca*1.25*exp(-dep*.22));float reef=smoothstep(.56,.74,fb(p*.03))*smoothstep(1.4,3.6,dep)*smoothstep(15.,6.,dep);sand=mix(sand,vec3(.10,.24,.20),reef*.72);
  vec3 A=exp(-dep*vec3(.50,.15,.048)*1.35);vec3 sc=mix(uLag,uDeep,smoothstep(4.5,20.,dep));
  vec3 body=(sand*A+sc*(1.-exp(-dep*.30)))*(uSunC*.36*max(uSun.y,.08)*1.5+uHor*.45);
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.012;R=normalize(R);vec3 sk=sky(R,1.-uLow);
  if(uRe>0.){vec2 u=rp.xy/rp.w+g.xz*vec2(.55,.9)*(1.-far*.7);vec4 q=texture2D(uR,clamp(u,.002,.998));sk=mix(sk,q.rgb,q.a*uRe);}
  float F=.025+.975*pow(1.-max(dot(N,V),0.),5.);F=min(F,.82);
  vec3 c=mix(body,sk,F);
  vec3 H=normalize(V+uSun);vec3 n2=normalize(vec3(g.x*1.6,1.,g.z*1.6));float sp=pow(max(dot(n2,H),0.),520.)*3.+pow(max(dot(N,H),0.),90.)*.12;c+=uSunC*sp;
  c+=crest*(.05+.1*F)*(uSunC+uHor);
  float lace=texture2D(uN,p*.085+g.xz*.18+uT*vec2(.004,.003)).a,lace2=texture2D(uN,p*.21-uT*vec2(.006,.002)).a,nn=fb(p*.018+uT*.004);
  float sh=smoothstep(1.15,0.,d0)*smoothstep(.2,.62,.5+.5*sin(d0*6.5+uT*1.05+nn*9.)+lace*.35-d0*.45)+smoothstep(.24,.0,d0);
  float ro=length(p)-60.,su=smoothstep(-4.,6.,ro)*smoothstep(7.5,.8,d0);su*=smoothstep(.34,.8,.5+.5*sin(d0*1.35+uT*.75+nn*12.)*.8+lace*.5-.12);
  float foam=clamp(sh*(.45+lace*.9)+su*(.25+lace*1.1+lace2*.4),0.,1.);
  c=mix(c,(uSunC*.5+uHor*.62)*vec3(.98,1.,1.),foam*.92);
  c=mix(c,uHor*.96+uSunC*pow(max(dot(-V,uSun),0.),8.)*.14,1.-exp(-pow(D/900.,1.35)));
  gl_FragColor=vec4(c,1.);
}`;

/* песок, зелень и блики на дне поверх стандартного материала */
export const LAND = {
  head: `varying vec3 vW;`,
  v: `vW=(modelMatrix*vec4(transformed,1.)).xyz;`,
  f: `
  float ln=fb(vW.xz*.05),l2=fb(vW.xz*.21);vec3 sd=mix(vec3(.84,.70,.50),vec3(.92,.81,.62),l2);sd*=mix(.68,1.,smoothstep(.05,.55,vW.y));
  float gr=smoothstep(1.25,1.9,vW.y+(ln-.5)*1.6);vec3 gc=mix(vec3(.10,.23,.055),vec3(.27,.40,.10),l2);
  float un=smoothstep(.1,-.3,vW.y);vec3 bed=mix(vec3(.62,.66,.56),vec3(.14,.27,.25),smoothstep(.5,.72,ln));bed*=mix(vec3(1.),vec3(.34,.78,.92),smoothstep(-2.,-13.,vW.y));
  diffuseColor.rgb=mix(mix(sd,gc,gr),bed,un);`,
  e: `
  if(vW.y<.0){float a=texture2D(uN,vW.xz*.045+uT*vec2(.008,.004)).a*texture2D(uN,vW.xz*.062-uT*vec2(.006,.009)).a;totalEmissiveRadiance+=vec3(.55,.9,.85)*a*.85*exp(vW.y*.05);}`
};

export const FULL_V = `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export const TONE = `
uniform float uShade,uFoot,uExp;vec3 shade(vec3 c,vec2 u){float k=max(uShade*(1.-smoothstep(.36,.72,u.x)),uFoot*(1.-smoothstep(.30,.56,u.y)));return mix(c,c*.18+vec3(.004,.052,.082),k*.89);}
vec3 tone(vec3 x){x*=1.02*uExp;return clamp((x*(2.35*x+.05))/(x*(2.28*x+.62)+.13),0.,1.);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}`;
export const BRIGHT_F = `varying vec2 u;uniform sampler2D uS;uniform vec2 uP;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1))*2.-1.;vec3 q=min(texture2D(uS,u+o*uP).rgb,vec3(9.));float l=max(q.r,max(q.g,q.b));c+=q*smoothstep(1.05,2.6,l);}gl_FragColor=vec4(c*.25,1.);}`;
export const BLUR_F = `varying vec2 u;uniform sampler2D uS;uniform vec2 uP;void main(){vec3 c=texture2D(uS,u).rgb*.2;for(int i=1;i<6;i++){float f=float(i),w=exp(-f*f*.09)*.19;c+=(texture2D(uS,u+uP*f*1.6).rgb+texture2D(uS,u-uP*f*1.6).rgb)*w;}gl_FragColor=vec4(c*.62,1.);}`;
export const POST_F = NOISE + TONE + `
varying vec2 u;uniform sampler2D uS,uB;uniform vec2 uSP,uRes;uniform float uUnder,uFade;uniform vec3 uFog;
void main(){
  vec2 q=u;if(uUnder>0.)q+=vec2(sin(u.y*18.+uT*1.1),cos(u.x*16.+uT*.9))*.0016*uUnder;
  vec3 c=texture2D(uS,q).rgb+texture2D(uB,q).rgb*.55;
  if(uUnder>0.){vec2 v=(u-uSP)*vec2(uRes.x/uRes.y,1.);float a=atan(v.x,-v.y),r=length(v);
    float s=texture2D(uN,vec2(a*.42+uT*.004,uT*.006)).b*texture2D(uN,vec2(a*.9-uT*.006,.3+uT*.004)).b;c+=vec3(.42,.85,.92)*pow(s*1.5,2.4)*exp(-r*.9)*.9*uUnder*smoothstep(1.5,.2,abs(a));}
  vec2 k=u-.5;c*=1.-dot(k,k)*.42;
  c=shade(c,u);
  c=srgb(tone(c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(c*uFade,1.);}`;

/* стеклянная капля: берёт готовый кадр и преломляет его у края */
export const DROP_V = `
attribute vec4 aD;varying vec3 vN,vP;varying float vB,vDim,vR;uniform float uT;
void main(){
  vec3 q=position,t=q*1.7+aD.x*9.;float k=sin(t.x+uT*1.4)*sin(t.y*1.3-uT*1.1)*sin(t.z+uT*.9);q*=1.+k*.035*aD.y+aD.z*q.y*q.y*.16-aD.z*(q.x*q.x+q.z*q.z)*.08;
  vec4 w=modelMatrix*instanceMatrix*vec4(q,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);vB=aD.w;vDim=aD.y;
  gl_Position=projectionMatrix*viewMatrix*w;vR=length(instanceMatrix[0].xyz)*projectionMatrix[1][1]/gl_Position.w*.5;}`;
export const DROP_F = NOISE + TONE + `
varying vec3 vN,vP;varying float vB,vDim,vR;uniform sampler2D uS,uZ;uniform vec2 uRes,uNF;uniform float uUnder,uFade;uniform vec3 uFog;
float lin(float z){return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-(z*2.-1.)*(uNF.y-uNF.x));}
void main(){
  vec2 u=gl_FragCoord.xy/uRes;float z=lin(texture2D(uZ,u).r),me=lin(gl_FragCoord.z);if(me>z+2.6)discard;
  vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float nv=clamp(dot(N,V),0.,1.),a=1.-nv;
  vec3 vn=(viewMatrix*vec4(N,0.)).xyz;float b=pow(a,1.9);vec2 o=-vn.xy*b*vR*.95*vec2(uRes.y/uRes.x,1.);
  vec3 c;c.r=texture2D(uS,clamp(u+o*.95,.001,.999)).r;c.g=texture2D(uS,clamp(u+o,.001,.999)).g;c.b=texture2D(uS,clamp(u+o*1.05,.001,.999)).b;
  float F=.03+.97*pow(a,4.2);vec3 R=reflect(-V,N);vec3 e=mix(sky(vec3(R.x,abs(R.y)*.9+.05,R.z),0.),uFog*(1.6+max(R.y,0.)*3.),uUnder);
  vec3 film=.5+.5*cos(6.283*(a*1.5+N.y*.35)+vec3(0.,2.1,4.2));
  c=mix(c*(.97-.10*a),e,F*.62);c+=film*pow(a,2.6)*(.16+.10*vB);
  vec3 H=normalize(V+uSun);c+=uSunC*(pow(max(dot(N,H),0.),1100.)*3.+pow(max(dot(N,normalize(V+vec3(-uSun.x,uSun.y*.7,uSun.z))),0.),70.)*.10);
  c+=vec3(1.)*vB*pow(a,3.)*.7;
  vec2 k=u-.5;c*=1.-dot(k,k)*.42;c=shade(c,u);
  gl_FragColor=vec4(srgb(tone(c))*uFade,smoothstep(0.,.09,nv));}`;
