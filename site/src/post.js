export const POST = N => `
const int TAPS=${N};varying vec2 u;uniform sampler2D uS,uB,uZ,uG,uTile;uniform vec2 uRes,uNF;uniform vec4 uDof,uMot;uniform float uFade,uShade,uFoot,uExp,uCov,uPx,uPage,uT,uTl;uniform sampler2D uN;uniform vec3 uTint;uniform vec2 uFt;
vec3 tone(vec3 x){x*=1.02*uExp;return clamp((x*(2.35*x+.05))/(x*(2.28*x+.62)+.13),0.,1.);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float lin(float z){return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-(z*2.-1.)*(uNF.y-uNF.x));}
float coc(float z){float d=lin(z);return clamp((d-uDof.x)/max(d,.4)*uDof.y,-uDof.z,uDof.z);}
float pile(vec2 q,out float th){float n1=texture2D(uN,q*.55+.2).b,n2=texture2D(uN,q*2.1+.6).b,n3=texture2D(uN,q*7.+.1).b,ray=texture2D(uN,vec2(atan(q.y+.12,q.x)*.477465,.3)).b;th=.10+.62*length(q-vec2(0.,-.1))*(.75+.6*ray)+(n1-.5)*.9+(n2-.5)*.5+q.y*.30;return (n3-.5)*.30-th;}
void main(){
  float a=uRes.x/uRes.y;vec3 c=texture2D(uS,u).rgb;
  if(uDof.y>0.||uMot.x+uMot.y+uMot.z>0.){float c0=coc(texture2D(uZ,u).r),w=1.;float rr=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);float far=smoothstep(uDof.x*1.15,uDof.x*2.,lin(texture2D(uZ,u).r));vec2 mv=uMot.xy*far+(u-.5)*uMot.z;float R=max(uDof.z,length(mv)*.5);
    if(R>.0005)for(int i=0;i<TAPS;i++){float f=(float(i)+rr)/float(TAPS),t=float(i)*2.39996+rr*6.283;vec2 d=vec2(cos(t),sin(t))*sqrt(f),o=d*uDof.z*vec2(1./a,1.);vec2 q=u+o+mv*(f-.5);float z=texture2D(uZ,q).r,k=coc(z),r=length(d)*uDof.z;float m=abs(k)>=r*.92?1.:0.;if(k>0.){float w0=clamp((c0+.001)/max(k,.0001),0.,1.);m*=mix(w0*w0,1.,smoothstep(-.004,-.012,c0));}m=max(m,step(.0001,length(mv))*step(r,abs(c0)+.004));vec3 s=min(texture2D(uS,q).rgb,vec3(7.));c+=s*m;w+=m;}c/=w;}
  c+=texture2D(uB,u).rgb*.5;vec2 k=u-.5;c*=1.-dot(k,k)*.5;
  float sh=max(uShade*(1.-smoothstep(.36,.74,u.x)),uFoot*(1.-smoothstep(uFt.x,uFt.y,u.y)));c=mix(c,c*uTint,sh*.86);
  c=srgb(tone(c));
  /* песок на стекле: отдельные зёрна, потом комки, потом всё */
  if(uCov>0.){vec2 p=vec2(u.x,1.-u.y)*uRes/uPx;vec2 pg=p+vec2(0.,uPage);
    vec2 q=(u-.5)*vec2(a,1.);float th,t1,es=1.4*uPx/uRes.y,h0=pile(q,th),hx=pile(q+vec2(es,0.),t1),hy=pile(q+vec2(0.,es),t1);
    vec3 ti=texture2D(uTile,vec2(pg.x,pg.y)/uTl).rgb;float gr=dot(ti,vec3(.333));
    vec2 e=vec2(2.5)/uRes*uPx;
    float cv=uCov*2.9-.55;float hs=cv+h0,hgt=hs+(gr-.7)*.42;vec2 gd=vec2(hx-h0,hy-h0)/1.4;float lt0=dot(normalize(vec3(-gd*26.*smoothstep(1.1,.2,hs),1.)),normalize(vec3(-.5,.62,.62)))/.62;
    /* одиночные песчинки */
    vec3 dots=vec3(0.);float da=0.,ds=0.;for(int l=0;l<2;l++){float S=l==0?9.:19.;vec2 g=p/S,ci=floor(g);vec4 h=fract(sin(vec4(dot(ci,vec2(127.1,311.7)),dot(ci,vec2(269.5,183.3)),dot(ci,vec2(419.2,371.9)),dot(ci,vec2(97.3,57.1))))*43758.5453);vec2 f=fract(g)-.5-(h.xy-.5)*.5;float an=atan(f.y,f.x);float rd=(.13+.20*h.z)*(1.+.15*sin(an*2.+h.x*20.)+.06*sin(an*3.+h.y*30.)+.04*sin(an*7.+h.z*20.));float on=step(h.w*1.25+.12,(cv-th+1.15)*(l==0?1.:.72));float d=length(f)-rd,ed=S/uRes.y*0.+1.2/(S*uPx);float m=on*smoothstep(ed,-ed,d);vec2 f2=f-vec2(.05,.09);ds=max(ds,on*smoothstep(.16,-.10,length(f2)-rd)*.55);float lt=clamp(.95-dot(f/max(rd,.01),vec2(.5,.62))*.42,.45,1.4);vec3 cc=mix(vec3(.93,.79,.56),vec3(.80,.60,.36),h.x);cc=mix(cc,vec3(.99,.95,.86),step(.8,h.y));cc=mix(cc,vec3(.45,.29,.16),step(.9,h.y));dots=mix(dots,cc*lt,m);da=max(da,m);}
    c*=1.-ds*(1.-da);c=mix(c,dots,da);
    float body=smoothstep(-.012,.012,hgt),rim=smoothstep(.0,.20,hgt),sha=smoothstep(-.16,.0,hgt);c*=1.-.55*sha*(1.-body);
    c=mix(c,ti*mix(1.,clamp(lt0,.42,1.10),.85),body);}
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c*uFade,1.);}`;
