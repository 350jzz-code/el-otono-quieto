/* «El Otoño Quieto», la película: el árbol en 3D, sus lugares y una cámara que los recorre.
   Solo dibuja detrás del texto: no toca partes.js (la novela) ni motor.js (el juego).
   El guion de cada escena está en planos.js y los dibujos en acuarela.js. */
(function(){
"use strict";
const doc=document,raiz=doc.documentElement,rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const mez=(a,b,t)=>a+(b-a)*t,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const azar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ── Dónde está quien lee ── */
const guardado=()=>{try{return JSON.parse(localStorage.getItem("otonyo_quieto_v1")||"{}")}catch(e){return{}}};
function clave(){const h=location.hash;if(h.startsWith("#/e/"))return h.slice(4);return h==="#/mapa"?"mapa":h==="#/cuaderno"?"cuaderno":"inicio"}

const caja=doc.createElement("div");caja.className="pelicula";caja.setAttribute("aria-hidden","true");
const lz=doc.createElement("canvas");caja.append(lz);doc.body.prepend(caja);
const gl=lz.getContext("webgl",{alpha:false,antialias:true,powerPreference:"high-performance"});
const menos=matchMedia("(prefers-reduced-motion: reduce)");
let quieto=menos.matches;try{const v=localStorage.getItem("otonyo_quieto_movimiento");if(v)quieto=v==="no"}catch(e){}

/* Colores de la página (también sirven si no hay WebGL) */
function tinta(P){const p=PALETAS[P.pal];raiz.style.setProperty("--acc",p.ac);caja.style.background=`linear-gradient(${p.cen},${p.hor})`}
function marca(k){doc.body.dataset.plano=k;doc.body.classList.toggle("en-historia",/^p\d/.test(k));doc.body.classList.toggle("en-mapa",k==="mapa")}
if(!gl){const f=()=>{const k=clave();marca(k);tinta(PLANO(k))};f();new MutationObserver(f).observe(doc.getElementById("app"),{childList:true});return}

/* ── Sombreadores ── */
const RUIDO=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`;
const COMUN=`uniform mat4 VP;uniform vec2 of;uniform float T,viento,bajo,alma;uniform vec3 ojo;
vec3 aire(vec3 p){p.xz*=1.+alma*.022*smoothstep(-.2,1.5,p.y)*smoothstep(26.,16.,p.y);float k=smoothstep(19.,34.,p.y)*viento;p.x+=k*(.42*sin(T*.7+p.y*.22+p.z*.3)+.16*sin(T*1.9+p.x*.8+p.y*.5));p.z+=k*.28*cos(T*.6+p.x*.3);return p;}
vec4 pro(vec3 p){vec4 c=VP*vec4(p,1.);c.xy+=of*c.w;return c;}
float capa(float y){return mix(smoothstep(-.12,.05,y),1.-smoothstep(-.7,.5,y),bajo);}`;
function programa(vs,fs){const s=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn("GLSL",gl.getShaderInfoLog(o));return o};
  const p=gl.createProgram();gl.attachShader(p,s(gl.VERTEX_SHADER,"precision highp float;\n"+vs));gl.attachShader(p,s(gl.FRAGMENT_SHADER,"precision highp float;\n"+fs));gl.linkProgram(p);
  const u={},a={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i),q=k.name.replace("[0]","");u[q]=[gl.getUniformLocation(p,k.name),k.type]}
  const m=gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);for(let i=0;i<m;i++){const k=gl.getActiveAttrib(p,i).name;a[k]=gl.getAttribLocation(p,k)}return{p,u,a}}
function pon(P,o){for(const k in o){const q=P.u[k];if(!q)continue;const[l,t]=q,v=o[k];
  if(t===gl.FLOAT)gl.uniform1f(l,v);else if(t===gl.FLOAT_VEC2)gl.uniform2fv(l,v);else if(t===gl.FLOAT_VEC3)gl.uniform3fv(l,v);else if(t===gl.FLOAT_VEC4)gl.uniform4fv(l,v);else if(t===gl.FLOAT_MAT4)gl.uniformMatrix4fv(l,false,v);else gl.uniform1i(l,v)}}

const PLANA="attribute vec2 a;varying vec2 u;void main(){u=a;gl_Position=vec4(a,0.,1.);}";
const pFondo=programa(PLANA,RUIDO+`
varying vec2 u;uniform vec3 F,Ri,Up,ojo,cen,hor,glo,luz;uniform vec2 of;uniform float asp,tn,T,bajo,estrellas,nubes,aurora,luna,sol;uniform vec3 astro;uniform float giroC;
void main(){
  vec2 q=(u-of)*vec2(asp,1.)*tn;vec3 d=normalize(F+q.x*Ri+q.y*Up);float y=d.y;
  float ang=giroC-atan(dot(d,Ri),dot(d,normalize(vec3(F.x,0.,F.z))));
  vec3 c=mix(hor,cen,smoothstep(-.02,.62,y));
  c+=glo*.38*exp(-abs(y-.02)*7.);
  float da=max(dot(d,astro),0.);c+=glo*(sol*(.34*pow(da,60.)+.20*pow(da,8.))+luna*(.35*pow(da,90.)+.16*pow(da,10.)));
  if(estrellas>.01){vec2 g=vec2(ang*46.,asin(clamp(y,-1.,1.))*46.);vec2 id=floor(g),f=fract(g)-.5;float r=h1(id);
    if(r>.80){vec2 o=(vec2(h1(id+3.1),h1(id+7.7))-.5)*.7;float b=(r-.80)*5.;float tw=.7+.3*sin(T*(1.+b*2.)+r*90.);
      c+=mix(vec3(1.,.9,.8),vec3(.8,.9,1.),h1(id+1.7))*estrellas*tw*b*b*smoothstep(.16*b+.05,0.,length(f-o))*smoothstep(.02,.3,y);}
    float v=dot(d,normalize(vec3(.5,.5,-.7)));c+=estrellas*.16*exp(-v*v*14.)*fb(vec2(ang*3.,y*5.))*mix(luz,vec3(.7,.7,1.),.6)*smoothstep(0.,.4,y);}
  if(aurora>.01&&y>0.){float k=0.;for(int i=0;i<3;i++){float fi=float(i);float x=ang*2.2+fi*1.7;float b=.20+.13*fi+.09*sin(x*1.3+T*.10)+.10*ns(vec2(x*1.7+T*.05,fi));
      float z=(y-b);k+=exp(-max(z,0.)*5.5)*smoothstep(-.035,.02,z)*(.45+.55*ns(vec2(x*9.+T*.15,fi*3.)));}
    c+=aurora*k*.34*mix(glo,vec3(.35,1.,.75),smoothstep(.6,.2,y));}
  if(nubes>.01){vec2 k=d.xz/(abs(y)+.22);k=k*.9+T*.008;float f=fb(k+fb(k*1.7)*.8);float e=mix(.78,.34,nubes);float den=smoothstep(e,e+.32,f)*smoothstep(-.02,.12,y);
    float s=fb(k+vec2(.18,.1)+fb(k*1.7)*.8);vec3 nb=mix(cen*1.1,mix(hor,glo,.45),clamp((f-s)*3.+.45,0.,1.));c=mix(c,nb,den*.72);}
  float dm=1.-da;
  if(bajo>.01){vec2 p=vec2(ang*3.2,y*3.+ojo.y*.55);float e=fb(p*vec2(1.2,3.4)+fb(p*1.6)*1.2);
    vec3 s=mix(cen,hor,smoothstep(.25,.8,e)*.75);
    float r=length(q-vec2(0.,-.02));s+=glo*.24*exp(-r*r*7.);
    vec2 id=floor(p*5.),f=fract(p*5.)-.5;float r1=h1(id);if(r1>.80){vec2 o=vec2(h1(id+2.),h1(id+5.))-.5;float pd=length((f-o*.5)*vec2(1.,1.5));s=mix(s,mix(hor,vec3(.5,.45,.4),.22)*(.55+.5*r1),smoothstep(.06+.24*(r1-.8)*4.,.04+.2*(r1-.8)*4.,pd)*.8);}
    float mi=abs(fb(p*2.3+4.)-.5);s+=glo*.10*smoothstep(.018,.0,mi);
    s*=1.-.45*smoothstep(.2,1.2,r);c=mix(c,s,bajo);}
  float mx=max(c.r,max(c.g,c.b));c=mix(c,1.-exp(-c*1.15),smoothstep(.55,1.1,mx));
  c+=vec3(1.,.72,.38)*sol*(1.-bajo)*.30*exp(-dm*260.);c=mix(c,vec3(1.,.95,.80),sol*(1.-bajo)*smoothstep(.0013,.0009,dm)*.96);
  c=mix(c,vec3(1.,.98,.95)*(.74+.34*fb(vec2(dot(d,Ri),dot(d,Up))*48.+3.)),luna*(1.-bajo)*smoothstep(.0034,.0030,dm));gl_FragColor=vec4(c,1.);}`);
const pCopia=programa(PLANA,`varying vec2 u;uniform sampler2D x;void main(){vec2 q=u*.5+.5;gl_FragColor=vec4(texture2D(x,q).rgb+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)/160.,1.);}`);

const HOJ=`vec3 hojarasca(vec2 p,vec3 c,float cant){for(int k=0;k<2;k++){vec2 q=p*(k==0?3.1:4.7)+float(k)*7.3;vec2 id=floor(q),f=fract(q)-.5;float r=h1(id);if(r<cant){f+=vec2(h1(id+1.)-.5,h1(id+2.)-.5)*.5;float a=h1(id+3.)*6.28;f=mat2(cos(a),-sin(a),sin(a),cos(a))*f;float l=length(f*vec2(1.,2.1+h1(id+5.)));vec3 h=mix(vec3(.62,.20,.12),mix(vec3(.80,.42,.16),vec3(.74,.56,.22),h1(id+6.)),h1(id+4.));c=mix(c,h*(.45+.55*tin),smoothstep(.36,.27,l)*.95);c*=1.-.35*smoothstep(.05,.0,abs(f.y))*step(l,.27);}}return c;}`;
const pSuelo=programa(COMUN+`attribute vec2 a;varying vec3 w;void main(){w=vec3(a.x,0.,a.y);gl_Position=pro(w);}`,RUIDO+`
varying vec3 w;uniform vec3 suelo,hor,glo,luz,ojo,foco,tin,cen;uniform float bajo,savia,T,alfombra;uniform vec3 hilo;`+HOJ+`
void main(){float r=length(w.xz),d=distance(w,ojo),f=fb(w.xz*.7)*.6+fb(w.xz*4.)*.4;vec3 c=suelo*(.62+.95*f);
  c=mix(c,suelo*1.35*(.7+.6*f),smoothstep(15.,9.,r)*.6);c+=glo*.10*(.5+f);float df=length(w.xz-foco.xy);c+=luz*.16*exp(-df*df*.07)*(.6+f)*foco.z;
  if(d<34.)c=mix(c,hojarasca(w.xz,c,.035+.42*alfombra+.20*smoothstep(12.,20.,r)),smoothstep(34.,20.,d));
  float co=smoothstep(13.,24.,r)*smoothstep(5.,14.,ojo.y);vec2 q=w.xz*.42;float m=ns(q)*.5+ns(q*2.3)*.3+ns(q*5.1)*.2;vec3 cob=mix(vec3(.36,.13,.09),mix(vec3(.72,.34,.15),vec3(.80,.55,.24),ns(q*1.3+4.)),smoothstep(.25,.75,m));c=mix(c,cob*(.35+.65*tin),co);
  c=mix(c,mix(hor,glo,.12),smoothstep(mix(14.,30.,smoothstep(5.,16.,ojo.y)),mix(60.,95.,smoothstep(5.,16.,ojo.y)),d)*.94);gl_FragColor=vec4(c,1.-bajo);if(bajo>.98)discard;}`);

/* Plataformas: galerías (0), terraza de los ríos (1), Copa (2) y Horquilla (3) */
const pPiso=programa(COMUN+`attribute vec2 a;uniform vec4 sitio;varying vec3 w;varying vec2 l;void main(){l=a*sitio.w;w=vec3(sitio.x+l.x,sitio.y,sitio.z+l.y);gl_Position=pro(w);}`,RUIDO+`
varying vec3 w;varying vec2 l;uniform vec4 sitio;uniform int tipo;uniform vec3 suelo,hor,glo,luz,ojo,foco,tin,cen,hilo;uniform float bajo,T,rios,alfombra,sexto;`+HOJ+`
void main(){float r=length(l)/sitio.w,an=atan(l.x,l.y);float bo=1.-.10*fb(vec2(cos(an),sin(an))*3.+sitio.y)-.05*ns(vec2(an*9.,sitio.y));float al=smoothstep(bo,bo-.03,r);if(al<.02)discard;
  float f=fb(w.xz*1.1)*.6+fb(w.xz*5.)*.4;float rc=length(w.xz);vec3 c=suelo*(.68+.95*f);
  if(tipo>0){float an2=abs(sin(rc*3.2+fb(w.xz*.9)*3.));c*=.80+.30*an2;c=mix(c,vec3(.36,.42,.22)*(.4+.6*tin),smoothstep(.55,.75,fb(w.xz*.8+9.))*.45*step(1.5,float(tipo)));c=mix(c,suelo*.5,smoothstep(bo-.16,bo-.03,r)*.7);}
  else{float t=abs(sin(w.x*2.6+.4*ns(w.zz)));c*=.88+.14*t;}
  c+=glo*.09*(.5+f);float df=length(w.xz-foco.xy);c+=luz*.17*exp(-df*df*.08)*(.6+f)*foco.z;
  if(tipo==1&&rios>.01){for(int i=0;i<6;i++){float fi=float(i);float cx=(fi-2.5)*1.9+.35*sin(w.z*.8+fi*2.)+(i==3?.3*sin(w.z*2.4+T*.5):0.);float an3=i==4||i==5?.62:.42;float x=(w.x-cx)/an3;float m=smoothstep(1.,.82,abs(x));if(m>0.){
      vec3 k=i==0?vec3(.66,.80,.90):i==1?vec3(.66,.28,.18):i==2?vec3(.95,.72,.30):i==3?vec3(.62,.60,.34):i==4?vec3(.46,.50,.56):vec3(.07,.22,.16);float v=i==0?2.6:i==1?1.5:i==2?2.2:i==3?.9:i==4?.4:.08;
      float o=ns(vec2(x*3.+fi*5.,w.z*2.2-T*v))*.6+ns(vec2(x*7.,w.z*6.-T*v*1.6))*.4;float es=smoothstep(.62,.78,o)*(i==5?.10:i==4?.3:1.);vec3 ag=k*(.45+.35*o)*(.45+.55*tin)+luz*es*.42;ag+=glo*.10;ag=mix(ag,suelo*.4,smoothstep(.70,1.,abs(x))*.6);c=mix(c,ag,m*rios*mix(1.,i==5?1.:.35,sexto));}}}
  c=mix(c,hojarasca(w.xz,c,(tipo==0?.0:.02+.3*alfombra)),1.);
  float d=distance(w,ojo);c=mix(c,mix(hor,glo,.12),smoothstep(12.,46.,d)*.7);float ve=tipo==0?bajo:1.-bajo;gl_FragColor=vec4(c,al*ve);if(ve<.02)discard;}`);

const pCinta=programa(COMUN+`attribute vec3 a;attribute vec2 b;varying vec2 v;varying float ds;void main(){v=b;ds=0.;vec3 w=a;gl_Position=pro(w);}`,`
varying vec2 v;uniform sampler2D x;uniform vec3 hor,cen,glo;uniform float bajo,capaT,cob;uniform vec3 tin;void main(){vec4 q=texture2D(x,v);float t=q.a;vec3 c=mix(mix(cen,hor,.55),hor,capaT);c=mix(c,q.rgb/max(t,.01)*(.30+.70*tin),cob*.62);c=mix(c,mix(hor,glo,.18),smoothstep(.55,1.,v.y)*.8);gl_FragColor=vec4(c,t*(1.-bajo));if(t<.02||bajo>.98)discard;}`);

const pMadera=programa(COMUN+`attribute vec3 a;attribute vec3 n;attribute float s;varying vec3 N,w;varying float S,al;void main(){w=aire(a);N=n;S=s;al=capa(a.y);gl_Position=pro(w);}`,RUIDO+`
varying vec3 N,w;varying float S,al;uniform vec3 ojo,cen,hor,glo,luz,hilo,Lz,foco;uniform float savia,bajo,alma;uniform vec3 tin;
void main(){if(al<.02||distance(w,ojo)<2.6)discard;vec3 n=normalize(N),v=normalize(ojo-w);float an=atan(n.x,n.z);
  float cz=ns(vec2(an*9.,w.y*1.1))*.6+ns(vec2(an*24.,w.y*2.6))*.4;
  vec3 gr=vec3(.34,.31,.31)*(.35+.65*tin);vec3 c=mix(mix(cen*.55,gr*.42,.55),mix(mix(cen,hor,.35)*.8,gr,.60),cz);float l=max(dot(n,Lz),0.);c+=luz*l*.17*(.35+cz);
  float df=distance(w,vec3(foco.x,1.4,foco.y));c+=luz*.16*foco.z*exp(-df*df*.09)*cz;
  float rim=pow(1.-max(dot(n,v),0.),3.);c+=mix(glo,luz,.4)*rim*.26;
  c+=hilo*(.05+.09*alma)*smoothstep(savia+.05,savia-.12,S);
  float d=distance(w,ojo);vec3 nb=mix(mix(hor,glo,.1),mix(cen,hor,.5),bajo);c=mix(c,nb,smoothstep(mix(16.,8.,bajo),mix(75.,24.,bajo),d)*.85);
  gl_FragColor=vec4(c,al);}`);

const pHilo=programa(COMUN+`attribute vec3 a;attribute vec3 tg;attribute vec4 e;uniform float px,gros;varying float ld,S,R,G,al,ds;
void main(){vec3 w=aire(a);vec3 v=ojo-w;float d=length(v);vec3 n=normalize(cross(tg,v)+1e-5);float g=max(gros,px*d*1.6);w+=n*e.x*g+v/d*.03;ld=e.x;S=e.y;R=e.z;G=e.w;al=capa(a.y)*min(1.,gros*1.15/g+.25)*smoothstep(2.6,3.6,d);
  float ty=clamp(a.y/19.,0.,1.);vec2 ej=vec2(.55*sin(ty*3.1),.35*sin(ty*2.2+1.));float ca=dot(normalize(a.xz-ej+1e-4),normalize(v.xz));al*=mix(1.,smoothstep(-.02,.62,ca),smoothstep(.2,1.4,a.y)*smoothstep(19.5,17.,a.y)*smoothstep(5.2,4.,length(a.xz-ej)));ds=d;gl_Position=pro(w);}`,`
varying float ld,S,R,G,al,ds;uniform float T,savia,rios,bajo,lat;uniform vec3 hilo,pulso;
vec3 rio(float g){return g<.5?vec3(.35,.95,.45):g<1.5?vec3(1.,.36,.30):g<2.5?vec3(1.,.80,.30):g<3.5?vec3(.93,.95,1.):vec3(.30,.58,1.);}
void main(){float x=abs(ld);float f=exp(-x*x*22.)+.22*exp(-x*x*3.5);
  float on=smoothstep(savia+.03,savia-.05,S);float ap=smoothstep(.98,.80,abs(S));
  float p=fract(S*2.2-T*(.075+.05*R+.05*rios)+R*7.);p=pow(1.-p,9.)*smoothstep(0.,.045,p);float p2=fract(S*5.-T*.11+R*13.);p+=.6*pow(1.-p2,14.)*smoothstep(0.,.05,p2);
  float fr=exp(-pow((S-savia)*16.,2.));vec3 c=mix(hilo,rio(G),rios*.92);
  float i=on*(.045+.05*R+.55*p*(.5+lat))+.022+fr*.55*step(-.99,savia)*step(savia,.97);
  vec3 o=(c*i+mix(pulso,c,rios*.5)*p*on*.55)*f*al*ap;o*=mix(1.,.42,rios)*mix(.5,1.,smoothstep(3.,14.,ds));o*=mix(1.,.4,smoothstep(mix(22.,9.,bajo),mix(80.,26.,bajo),ds));gl_FragColor=vec4(o,0.);}`);

const pBrote=programa(COMUN+`attribute vec3 a;attribute vec3 r;uniform float cant,tam,alto,tipo;varying float gi,R,Q,lz;
void main(){vec3 w=aire(a);w+=(r-.5)*vec3(.7,.6,.7);if(tipo>3.5)w.y-=.25;float c=smoothstep(r.x-.02,r.x+.10,cant*1.12);gi=(r.y-.5)*5.+.35*sin(T*(.8+r.z)+r.x*30.)*(.3+viento);if(tipo>3.5)gi=.15*sin(T+r.x*9.);R=r.z;Q=r.x;gl_Position=pro(w);float d=distance(w,ojo);lz=smoothstep(60.,8.,d);gl_PointSize=c*tam*(.65+.7*r.y)*alto/d;if(c<.02)gl_Position=vec4(2.,2.,2.,1.);}`,`
varying float gi,R,Q,lz;uniform sampler2D x;uniform float tipo;uniform vec3 c1,c2,hor,luz;void main(){vec2 p=gl_PointCoord-.5;float s=sin(gi),k=cos(gi);p=mat2(k,-s,s,k)*p;if(max(abs(p.x),abs(p.y))>.49)discard;vec4 t=texture2D(x,vec2((p.x+.5+tipo)/8.,p.y+.5));if(t.a<.05)discard;
  vec3 c=mix(c1,c2,R)*t.rgb;c=mix(mix(hor,c,.45),c,lz)*(.50+.45*Q)*(tipo>3.5?1.35:1.);gl_FragColor=vec4(c*t.a,t.a);}`);

const pAire=programa(COMUN+`attribute vec4 r;uniform vec3 cam,vel;uniform float cant,tam,alto,turb,giro,caja;varying float gi,R,al;
void main(){vec3 b=vec3(caja,caja*.8,caja);vec3 p=(r.xyz-.5)*b+vel*T*(.6+.8*r.w);p.x+=turb*sin(T*(.3+r.x*.5)+r.y*20.);p.y+=turb*.6*sin(T*(.25+r.z*.5)+r.x*20.);p.z+=turb*cos(T*(.28+r.y*.4)+r.w*20.);
  p=mod(p-cam+b*.5,b)-b*.5;if(giro>.0){float an=giro*T*(.25+.5*r.w);float s=sin(an),k=cos(an);p.xz=mat2(k,-s,s,k)*p.xz;}
  vec3 w=p+cam;gl_Position=pro(w);float d=distance(w,ojo);gi=r.x*6.3+T*(r.y-.5)*1.6;R=r.w;float bo=length(p/b)*2.;al=smoothstep(1.,.65,bo)*smoothstep(.5,1.6,d)*step(r.z,cant);
  al*=mix(smoothstep(-.1,.3,w.y),smoothstep(-12.,-11.2,w.y),bajo);gl_PointSize=min(tam*(.5+r.w)*alto/d,150.);if(al<.01)gl_Position=vec4(2.,2.,2.,1.);}`,`
varying float gi,R,al;uniform sampler2D x;uniform float celda,suma,T,par,rota;uniform vec3 c1,c2;void main(){vec2 p=gl_PointCoord-.5;float g=gi*rota;float s=sin(g),k=cos(g);p=mat2(k,-s,s,k)*p;if(rota>.5)p.y/=(.35+.65*abs(cos(T*.9+R*30.)));if(max(abs(p.x),abs(p.y))>.49)discard;
  vec4 t=texture2D(x,vec2((p.x+.5+celda)/8.,p.y+.5));float b=mix(1.,.25+.75*pow(.5+.5*sin(T*(1.+R*1.5)+R*50.),2.),par);float a=t.a*al*b;gl_FragColor=vec4(mix(c1,c2,R)*t.rgb*a,a*(1.-suma));}`);

const pFig=programa(COMUN+`attribute vec2 a;uniform vec3 pos,Ri;uniform vec2 tam;uniform float gira,mece,base;varying vec2 v;void main(){float y=a.y*.5+.5;float x=a.x*.5*tam.x;x+=mece*y*y*tam.y;vec3 w=pos+Ri*x+vec3(0.,(y-base)*tam.y,0.);v=vec2(a.x*.5*gira+.5,.5-a.y*.5);gl_Position=pro(w);}`,`
varying vec2 v;uniform sampler2D x;uniform float al,nb;uniform vec3 hor,tin;void main(){vec4 t=texture2D(x,v);if(t.a<.01)discard;vec3 c=mix(t.rgb*tin,hor*t.a,nb);gl_FragColor=vec4(c,t.a)*al;}`);

/* Las figuras simbólicas: una por tema */
const SIGNOS=["","ondas","latido","molecula","espejo","sellos","linea","umbral","ruido","espiral","ocho","cuenta","cien","pocos","fuentes","apoyo","cinco","gotas","faro","tres"];
const pSigno=programa(PLANA,RUIDO+`
varying vec2 u;uniform vec2 M;uniform float asp,esc,T,Te,al,linea,sube,fase;uniform int tipo;uniform vec3 glo,luz,ac;
#define TAU 6.2831853
float anillo(float r,float R,float g){return exp(-pow((r-R)/g,2.));}
float seg(vec2 p,vec2 a,vec2 b,float g){vec2 q=p-a,k=b-a;float h=clamp(dot(q,k)/dot(k,k),0.,1.);return exp(-pow(length(q-k*h)/g,2.));}
float bola(vec2 p,float R){float d=length(p);return smoothstep(R,R*.82,d)+.45*exp(-pow(d/(R*1.7),2.));}
void main(){vec2 p=(u-M)*vec2(asp,1.)/esc;float r=length(p),an=atan(p.y,p.x);vec3 c=vec3(0.);float s=0.;
  if(tipo==1){for(int i=0;i<5;i++){float f=fract(T*.045+float(i)/5.);s+=anillo(r,f*1.25,.010+.012*f)*sin(f*3.1416)*.8;}c=luz*s+glo*.22*exp(-r*r*5.);}
  else if(tipo==2){float b=fract(T*.85);float k=exp(-b*7.)+.6*exp(-abs(b-.28)*14.);c=vec3(1.,.32,.30)*(.20+.34*k)*exp(-r*r*(5.-k*1.5));for(int i=0;i<3;i++){float f=fract(T*.425+float(i)/3.);c+=vec3(1.,.5,.42)*anillo(r,f*1.2,.012)*(1.-f)*.55;}}
  else if(tipo==3){float g=.016;vec2 q=p*1.15;float w=0.;vec2 a=vec2(-.45,0.);for(int i=0;i<6;i++){float t=float(i)/6.*TAU+.5236,t2=float(i+1)/6.*TAU+.5236;w+=seg(q,a+.30*vec2(cos(t),sin(t)),a+.30*vec2(cos(t2),sin(t2)),g);}
      vec2 b0=a+.30*vec2(cos(-.5236),sin(-.5236)),b1=a+.30*vec2(cos(.5236),sin(.5236));vec2 k1=vec2(.12,.24),k2=vec2(.28,.0),k3=vec2(.12,-.24);w+=seg(q,b1,k1,g)+seg(q,k1,k2,g)+seg(q,k2,k3,g)+seg(q,k3,b0,g);
      vec2 k4=vec2(.36,.44),k5=vec2(.62,.34),k6=vec2(.84,.52);w+=seg(q,k1,k4,g)+seg(q,k4,k5,g)+seg(q,k5,k6,g);
      float du=smoothstep(.30,.62,ns(p*3.2+vec2(T*.22,-T*.13))+.08);c=mix(ac,luz,.4)*min(w,1.3)*du;}
  else if(tipo==4){for(int i=0;i<7;i++){float f=float(i);float t=T*.07*(mod(f,2.)*2.-1.)+f*.45;vec2 q=mat2(cos(t),-sin(t),sin(t),cos(t))*p;float e=length(q*vec2(1.,1.+.25*f*.5));s+=anillo(e,.18+f*.13,.008)*(.85-f*.08);}c=luz*s*.8+glo*.5*exp(-r*r*60.);}
  else if(tipo==5||tipo==19){float n=tipo==5?4.:3.;for(int i=0;i<4;i++){float f=float(i);if(f>=n)break;vec2 o=vec2((f-(n-1.)*.5)*.52,.05*sin(T*.6+f*1.4)+(tipo==19?sube:0.));vec2 q=(p-o)*(tipo==19?1.35:1.);vec3 k=tipo==19?luz:f<.5?vec3(.40,.90,.42):f<1.5?vec3(1.,.80,.28):f<2.5?vec3(1.,.36,.30):vec3(.10,.09,.13);
        float en=tipo==19?smoothstep(f*.8+.6,f*.8+1.8,Te):1.;float b=smoothstep(.17,.155,length(q*vec2(1.,1.12)));c+=k*b*(.42+.42*smoothstep(.2,-.2,length(q-vec2(-.06,.07))))*en*(tipo==19?.35:1.);c+=k*.35*exp(-dot(q,q)*22.)*en;if(f>2.5)c+=vec3(.62,.58,.72)*anillo(length(q*vec2(1.,1.12)),.165,.010);if(tipo==19)c+=luz*anillo(length(q),.165,.010)*en;}}
  else if(tipo==6){p.y-=sube;float x=p.x*.8+.5;float y=.05*sin(x*38.)*(.55+.45*sin(x*13.+1.))+.032*sin(x*71.+2.)+.02*sin(x*6.);float en=smoothstep(linea,linea-.015,x)*step(0.,x);float d=abs(p.y-y)/(1.+.9*abs(cos(x*38.)));c=luz*exp(-pow(d/.011,2.))*en;vec2 pt=vec2((linea-.5)/.8,.05*sin(linea*38.)*(.55+.45*sin(linea*13.+1.))+.032*sin(linea*71.+2.)+.02*sin(linea*6.));c+=ac*(.9*exp(-dot(p-pt,p-pt)*900.)+.3*exp(-dot(p-pt,p-pt)*60.));}
  else if(tipo==7){float n=fb(vec2(cos(an),sin(an))*2.2+T*.12);float R=.78+.06*(n-.5);c=mix(glo,luz,n)*(anillo(r,R,.02)+.55*anillo(r,R+.05,.07)*n);c+=glo*.12*smoothstep(R,0.,r)*fb(p*3.+T*.1);}
  else if(tipo==8){float ca=mix(1.,.10,smoothstep(1.,11.,Te));for(int i=0;i<9;i++){float f=float(i);float y=(f-4.)*.035*(1.+2.*ca)+ca*(.34*(fb(vec2(p.x*2.4+f*3.1,T*.35+f))-.5)+.20*sin(p.x*(5.+f)+T*(.6+f*.13)));s+=exp(-pow((p.y-y)/.0085,2.))*(.35+.05*f);}c=mix(luz,glo,.3)*s*smoothstep(1.05,.4,abs(p.x));}
  else if(tipo==9){float g=sin(an*3.+log(r+.02)*7.-T*.35);c=mix(glo,luz,.4)*smoothstep(.55,1.,g)*.42*smoothstep(1.5,.2,r)*smoothstep(.02,.25,r);}
  else if(tipo==11){float k=(1.5708-an)/TAU;k=fract(k);float id=floor(k*40.);float ac2=(1.5708-(id+.5)/40.*TAU);vec2 o=.86*vec2(cos(ac2),sin(ac2));float l=length(p-o);float on=smoothstep(id/40.,id/40.+.03,fase);c=mix(luz*.22,mix(ac,luz,.5),on)*(smoothstep(.030,.022,l)+.35*on*exp(-l*l*700.));float su=fase<.425?fase/.425:1.-(fase-.425)/.575;c+=ac*.10*anillo(r,.62+.10*smoothstep(0.,1.,su),.012);}
  else if(tipo==10){float n=8.;for(int i=0;i<8;i++){float f=float(i);if(f>=n)break;float t=1.5708-f/n*TAU;vec2 q=p-.74*vec2(cos(t),sin(t));float k=pow(.5+.5*cos((T*.10-f/n)*TAU),6.);
        float l=length(q);{float lu=smoothstep(.105,.095,l)*smoothstep(.09,.10,length(q-vec2(.055*cos(f*.8),.055*sin(f*.8))));c+=mix(ac,luz,k)*(lu*(.55+.7*k)+.3*k*exp(-l*l*40.));}
        }c+=ac*.20*anillo(r,.74,.006);}
  else if(tipo==12){vec2 g=(p+.8)/1.6*10.;vec2 id=floor(g);if(id.x>=0.&&id.y>=0.&&id.x<10.&&id.y<10.){float k=id.x+id.y*10.;float m=mod(k*37.+11.,100.);float en=smoothstep(m*.02,m*.02+.6,Te);float l=length(fract(g)-.5);bool av=m<8.;vec3 k3=av?vec3(1.,.36,.30):luz*.55;c=k3*en*(smoothstep(.22,.17,l)*(av?1.:.6)+(av?.5:.0)*exp(-l*l*9.));}}
  else if(tipo==13){for(int i=0;i<12;i++){float f=float(i);vec2 o=vec2(h1(vec2(f,3.))-.5,h1(vec2(f,9.))-.5)*1.5;o+=.03*vec2(sin(T*.4+f),cos(T*.35+f*2.));float l=length(p-o);float si=step(8.5,f);c+=mix(luz*.5,ac*1.1,si)*(smoothstep(.040,.032,l)+(.25+.3*si)*exp(-l*l*160.));}c+=ac*.30*anillo(r,.88+.02*sin(an*9.+T*.3),.006);}
  else if(tipo==14){for(int i=0;i<3;i++){float f=float(i);float y=.42-f*.42;float L=f<.5?1.:f<1.5?.46:.12;for(int j=0;j<4;j++){float yy=y-float(j)*.062;float w=(j==3?.55:1.)*.78;float x=(p.x+.78)/1.56;float m=smoothstep(.013,.009,abs(p.y-yy))*step(-.78,p.x)*step(p.x,-.78+1.56*(w+.12));float le=step(x*1.05+float(j)*.02,L*smoothstep(f*.8,f*.8+2.4,Te));c+=m*mix(luz*.16,mix(ac,luz,.5)*.95,le);}}}
  else if(tipo==15){vec2 q=vec2(p.x,(p.y+.62)*3.6);float l=length(q);c=luz*.40*exp(-l*l*2.4);for(int i=0;i<3;i++)c+=luz*.5*anillo(l,.45+.38*float(i),.028)*(.8-.22*float(i));}
  else if(tipo==16){for(int i=0;i<5;i++){float f=float(i);float t=1.5708-f/5.*TAU;float t2=1.5708-(f+1.)/5.*TAU;vec3 k=f<.5?vec3(.35,.92,.45):f<1.5?vec3(1.,.38,.30):f<2.5?vec3(1.,.80,.30):f<3.5?vec3(.94,.96,1.):vec3(.32,.58,1.);vec2 a=.70*vec2(cos(t),sin(t)),b=.70*vec2(cos(t2),sin(t2));c+=k*(bola(p-a,.085)*.9);vec2 q=p-mix(a,b,fract(T*.12+f*.2));c+=k*exp(-dot(q,q)*500.)*.9+k*.16*seg(p,a,b,.008);}}
  else if(tipo==17){for(int i=0;i<4;i++){float f=float(i);float t=T*.22+f*.61;float id=floor(t),k=fract(t);vec2 o=vec2(h1(vec2(id,f))-.5,(h1(vec2(id,f+5.))-.5)*.5-.35)*1.3;float l=length((p-o)*vec2(1.,2.6));c+=luz*(anillo(l,k*.6,.012)+.6*anillo(l,k*.38,.010))*(1.-k)*.8;}}
  else if(tipo==18){float b=.5+.5*sin(T*.5);vec2 q=p-vec2(0.,.05);float l=length(q);c=vec3(1.,.62,.35)*(.75*exp(-l*l*70.)+.30*exp(-l*l*6.)*(.7+.3*b));float y=q.y+.0;c+=vec3(1.,.66,.40)*.12*smoothstep(.55,.0,abs(q.x)/(abs(y)+.12))*smoothstep(1.,0.,-y)*step(y,0.);}
  float fo=(tipo==3||tipo==12||tipo==13||tipo==14)?.62*exp(-pow(r/1.15,4.)):0.;gl_FragColor=vec4(c*al,fo*al);}`);

/* ── Geometría del árbol ── */
const buf=(d)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
const ata=(P,b,l,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);let o=0;for(const[k,m]of l){const a=P.a[k];if(a!==undefined&&a>=0){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,m,gl.FLOAT,false,n*4,o*4)}o+=m}};
const movil=Math.min(innerWidth,innerHeight)<600,geo={},cima=[0,24,0];
(function planta(){
  const R=azar(2024),N=[],pun=[],raicesP=[];
  const nor=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
  const nodo=(p,r,pa,di)=>{N.push({p,r,pa,di});return N.length-1};
  function crece(ini,dir,largo,r,n,abajo,lista){
    let d=nor(dir),i=ini;const paso=n>3?.95:.72,k=Math.max(3,Math.round(largo/paso));const cur=[R()-.5,R()-.5,R()-.5];
    for(let j=1;j<=k;j++){const t=j/k;d=nor(d.map((v,q)=>v+cur[q]*.10+(R()-.5)*(abajo?.34:.24)));if(abajo){d[1]=mez(d[1],n>3?-.25:-.55,.10)}else d[1]+=n>3?.015:.045;d=nor(d);
      const a=N[i];const p=a.p.map((v,q)=>v+d[q]*largo/k);if(!abajo&&n<5&&p[1]<5)p[1]+=.2;if(abajo&&a.di>3.6)p[1]=Math.min(p[1],-.35);if(abajo)p[1]=Math.max(p[1],-7.6);i=nodo(p,r*(1-t*.42),i,a.di+largo/k);
      if(n>1&&j>k*.35&&j<k&&R()<(abajo?.30:.26)){const q=nor([d[0]+(R()-.5)*2.2,d[1]+(R()-.4)*(abajo?-1:1.2),d[2]+(R()-.5)*2.2]);crece(i,q,largo*(.42+R()*.25),N[i].r*.5,n-2,abajo,lista)}}
    if(n<=0){lista.push(i);return}
    const m=R()<.4?3:2,g=R()*6.28;for(let j=0;j<m;j++){const a=g+j/m*6.28,ab=.55+R()*.35;const u=nor([d[1]+.01,-d[0],.3]),w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];
      crece(i,d.map((v,q)=>v+(u[q]*Math.cos(a)+w[q]*Math.sin(a))*ab),largo*(.66+R()*.18),N[i].r*(m===3?.62:.72),n-1,abajo,lista)}
  }
  // tronco, ligeramente sinuoso y ancho en la base
  let i=nodo([0,-.15,0],4.6,-1,0);const base=i;const alto=19,k=36;
  for(let j=1;j<=k;j++){const t=j/k,y=t*alto;const r=2.75-1.05*t+1.75*Math.pow(1-t,7);i=nodo([.55*Math.sin(t*3.1),y,.35*Math.sin(t*2.2+1)],r,i,y);
    if(j===33||j===35){const a=j*2.4;crece(i,[Math.cos(a),.5,Math.sin(a)],6,r*.42,3,false,pun)}}
  for(let j=0;j<5;j++){const a=j/5*6.28+.15;crece(i,[Math.cos(a)*.95,.80,Math.sin(a)*.95],6.8,1.02,4,false,pun)}
  const m=9;for(let j=0;j<m;j++){const a=j/m*6.28+R()*.3;const n0=nodo([Math.cos(a)*2.6,1.15,Math.sin(a)*2.6],1.35,-1,0);const n1=nodo([Math.cos(a)*4.7,.05,Math.sin(a)*4.7],.95,n0,2.4);crece(n1,[Math.cos(a),-.45-R()*.6,Math.sin(a)],4.3+R()*1.4,.78,3,true,raicesP)}
  let mU=0,mD=0;pun.forEach(q=>mU=Math.max(mU,N[q].di));raicesP.forEach(q=>mD=Math.max(mD,N[q].di));
  const esR=new Set();raicesP.forEach(q=>{let x=q;while(x>=0){esR.add(x);x=N[x].pa}});N.forEach((o,q)=>{let x=q;if(!esR.has(q)){while(x>=0&&!esR.has(x))x=N[x].pa;if(x>=0)esR.add(q)}});
  N.forEach((o,q)=>o.s=esR.has(q)?-lim(o.di/mD):lim(o.di/mU));
  pun.forEach(q=>{if(N[q].p[1]>(cima.y||0)){cima.y=N[q].p[1];cima[0]=N[q].p[0];cima[1]=N[q].p[1];cima[2]=N[q].p[2]}});
  // madera
  const marco=d=>{const u=nor(Math.abs(d[1])<.9?[d[2],0,-d[0]]:[1,0,0]);return[u,[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]]]};
  const Dn=N.map(o=>o.pa>=0?nor(o.p.map((v,q)=>v-N[o.pa].p[q])):[0,1,0]),M=[];
  N.forEach((o,q)=>{if(o.pa<0)return;const a=N[o.pa],L=o.r>.35?12:o.r>.09?7:4;const[u,w]=marco(Dn[q]),[u0,w0]=a.pa<0||a.r>o.r*1.6?[u,w]:marco(Dn[o.pa]);
    const ra=Math.min(a.r,o.r*1.7);const pt=(b,c,uu,ww,t)=>{const n=uu.map((v,z)=>v*Math.cos(t)+ww[z]*Math.sin(t));const bu=c>.35?1+.10*Math.sin(t*5+1)+.05*Math.sin(t*9):1;return[...b.p.map((v,z)=>v+n[z]*c*bu),...n,b.s]};
    for(let j=0;j<L;j++){const t=j/L*6.2832,t2=(j+1)/L*6.2832;const A=pt(a,ra,u0,w0,t),B=pt(a,ra,u0,w0,t2),C=pt(o,o.r,u,w,t),E=pt(o,o.r,u,w,t2);M.push(...A,...C,...B,...B,...C,...E)}});
  geo.mad=buf(new Float32Array(M));geo.nMad=M.length/7;
  // hilos de savia: de la punta de una raíz a la punta de una rama
  const V=[],cam=q=>{const l=[];while(q>=0){l.push(q);q=N[q].pa}return l},cuantos=movil?300:460;
  for(let h=0;h<cuantos;h++){
    const up=cam(pun[Math.floor(R()*pun.length)]).reverse(),dn=cam(raicesP[Math.floor(R()*raicesP.length)]);const an=R()*6.28,rn=R(),gr=Math.floor(R()*5),tw=(R()-.5)*3,pts=[];
    const pone=(q,j)=>{const o=N[q],[u,w]=marco(Dn[q]),t=an+j*tw*.05,rr=o.r*(1.03+.10*(o.r>.35?1:0))+.012;pts.push([o.p.map((v,z)=>v+(u[z]*Math.cos(t)+w[z]*Math.sin(t))*rr),o.s])};
    dn.forEach((q,j)=>pone(q,j));const sal=pts.length?Math.atan2(pts[pts.length-1][0][2],pts[pts.length-1][0][0]):0;
    up.forEach((q,j)=>{if(q===base)return;const o=N[q];if(j<38&&o.r>1.4){const t=sal+(j*tw*.010);const rr=o.r*1.07;pts.push([[o.p[0]+Math.cos(t)*rr,o.p[1],o.p[2]+Math.sin(t)*rr],o.s])}else pone(q,j)});
    // suavizado
    for(let z=0;z<2;z++)for(let j=1;j<pts.length-1;j++)if(pts[j][0][1]<1.4||N.length)pts[j][0]=pts[j][0].map((v,q)=>(pts[j-1][0][q]+v*3+pts[j+1][0][q])/5);
    pts.forEach((p,j)=>{const a=pts[Math.max(0,j-1)][0],b=pts[Math.min(pts.length-1,j+1)][0],tg=nor(b.map((v,q)=>v-a[q]));const f=x=>V.push(...p[0],...tg,x,p[1],rn,gr);if(j===0)f(-1);f(-1);f(1);if(j===pts.length-1)f(1)});
  }
  geo.hil=buf(new Float32Array(V));geo.nHil=V.length/10;
  // hojas, flores y frutos en las puntas
  const B=[];pun.forEach(q=>{let x=q;for(let j=0;j<(movil?5:8)&&x>=0;j++){B.push(...N[x].p,R(),R(),R());if(R()<.5)x=N[x].pa}});geo.bro=buf(new Float32Array(B));geo.nBro=B.length/6;
  const A=[];for(let j=0;j<900;j++)A.push(R(),R(),R(),R());geo.air=buf(new Float32Array(A));geo.nAir=900;
  geo.pla=buf(new Float32Array([-1,-1,3,-1,-1,3]));geo.cua=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));
  const G=[];for(let j=0;j<48;j++){const a=j/48*6.2832,b=(j+1)/48*6.2832;G.push(0,0,Math.sin(a)*90,Math.cos(a)*90,Math.sin(b)*90,Math.cos(b)*90)}geo.sue=buf(new Float32Array(G));geo.nSue=G.length/2;geo.dis=buf(new Float32Array(G.map(v=>v/90)));
  const cil=(r,h,y,rep)=>{const c=[];for(let j=0;j<64;j++){const a=j/64*6.2832,b=(j+1)/64*6.2832,p=(t,v)=>[Math.sin(t)*r,y+(1-v)*h,Math.cos(t)*r,t/6.2832*rep,v];c.push(...p(a,1),...p(b,1),...p(a,0),...p(a,0),...p(b,1),...p(b,0))}return[buf(new Float32Array(c)),c.length/5]};
  geo.mon=cil(84,20,-1,1);geo.bos=cil(50,8.5,-.6,2);
})();

/* ── Texturas dibujadas a mano ── */
function textura(c,rep){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
  const p=c.width&&!(c.width&c.width-1)&&!(c.height&c.height-1);if(p)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,p?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const nuevo=(w,h)=>{const c=doc.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d")]};
const tSpr=(()=>{const[c,x]=nuevo(1024,128);const en=(i,f)=>{x.save();x.beginPath();x.rect(i*128,0,128,128);x.clip();x.translate(i*128+64,64);f();x.restore()};
  const halo=(r,a)=>{const g=x.createRadialGradient(0,0,0,0,0,r);a.forEach(([p,o])=>g.addColorStop(p,`rgba(255,255,255,${o})`));x.fillStyle=g;x.fillRect(-64,-64,128,128)};
  en(0,()=>halo(60,[[0,1],[.12,.85],[.3,.28],[1,0]]));
  en(1,()=>{x.fillStyle="#fff";x.beginPath();x.moveTo(-52,8);x.bezierCurveTo(-30,-34,22,-34,54,-4);x.bezierCurveTo(24,26,-24,34,-52,8);x.fill();x.strokeStyle="rgba(0,0,0,.28)";x.lineWidth=3;x.beginPath();x.moveTo(-50,8);x.quadraticCurveTo(0,-4,50,-4);for(let i=-26;i<34;i+=15){x.moveTo(i,2);x.lineTo(i+13,-14);x.moveTo(i,2);x.lineTo(i+13,15)}x.stroke()});
  en(2,()=>{const g=x.createLinearGradient(-40,0,46,0);g.addColorStop(0,"#d9a9bd");g.addColorStop(1,"#fff");x.fillStyle=g;x.beginPath();x.moveTo(-42,0);x.bezierCurveTo(-20,-40,34,-38,46,-10);x.quadraticCurveTo(38,0,46,12);x.bezierCurveTo(30,38,-20,36,-42,0);x.fill()});
  en(3,()=>{for(let i=0;i<5;i++){x.save();x.rotate(i/5*6.283-1.57);const g=x.createLinearGradient(6,0,58,0);g.addColorStop(0,"#c9688f");g.addColorStop(.45,"#f6cfdf");g.addColorStop(1,"#fff");x.fillStyle=g;x.beginPath();x.moveTo(4,0);x.bezierCurveTo(14,-28,50,-28,56,-5);x.quadraticCurveTo(50,0,56,6);x.bezierCurveTo(48,28,14,28,4,0);x.fill();x.strokeStyle="rgba(150,40,90,.25)";x.lineWidth=1.5;x.stroke();x.restore()}x.fillStyle="#ffe08a";for(let i=0;i<9;i++){x.beginPath();x.arc(Math.cos(i*2.4)*(4+i),Math.sin(i*2.4)*(4+i),2.8,0,7);x.fill()}});
  en(4,()=>{const g=x.createRadialGradient(-12,-6,4,0,8,46);g.addColorStop(0,"#fff");g.addColorStop(.35,"#ffd98a");g.addColorStop(1,"#c9551f");x.fillStyle="rgba(255,190,90,.14)";x.beginPath();x.arc(0,8,56,0,7);x.fill();x.fillStyle=g;x.beginPath();x.arc(0,8,38,0,7);x.fill();x.strokeStyle="#5a3a1c";x.lineWidth=5;x.beginPath();x.moveTo(0,-28);x.quadraticCurveTo(2,-46,10,-54);x.stroke();x.fillStyle="#7fae4a";x.beginPath();x.moveTo(3,-38);x.quadraticCurveTo(26,-56,44,-38);x.quadraticCurveTo(24,-26,3,-38);x.fill()});
  en(5,()=>{x.strokeStyle="#fff";x.lineWidth=5;x.lineCap="round";halo(58,[[0,1],[.35,.5],[1,0]]);for(let i=0;i<6;i++){x.save();x.rotate(i*1.0472);x.beginPath();x.moveTo(0,0);x.lineTo(44,0);x.moveTo(26,0);x.lineTo(36,-10);x.moveTo(26,0);x.lineTo(36,10);x.stroke();x.restore()}});
  en(6,()=>{const g=x.createLinearGradient(0,-60,0,60);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(255,255,255,.9)");x.fillStyle=g;x.beginPath();x.moveTo(-1,-60);x.lineTo(1,-60);x.lineTo(3,56);x.lineTo(-3,56);x.fill()});
  en(7,()=>{x.fillStyle="#fff";x.beginPath();for(let i=0;i<8;i++){const a=i/8*6.283,r=i%2?9:58;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();halo(34,[[0,.9],[1,0]])});
  return textura(c)})();
const tMon=(()=>{const[c,x]=nuevo(2048,256),R=azar(9);[[.55,.34,.5],[.72,.26,1]].forEach(([b,a,o],k)=>{x.fillStyle=`rgba(255,255,255,${o})`;x.beginPath();x.moveTo(0,256);for(let i=0;i<=2048;i+=8){const t=i/2048*6.2832;x.lineTo(i,256*(b-a*(.5*Math.sin(t*3+k*2)+.32*Math.sin(t*7+k)+.18*Math.sin(t*17+k*3)+.06*Math.sin(t*41))*.8))}x.lineTo(2048,256);x.fill()});return textura(c,true)})();
const tBos=(()=>{const[c,x]=nuevo(2048,256),R=azar(31),C=["#8a3424","#b0522a","#c9803a","#9c4128","#d29a48"];x.fillStyle="#6a3426";x.fillRect(0,226,2048,30);for(let k=0;k<3;k++)for(let i=-20;i<2070;){const h=70+R()*95-k*18,w=h*(.42+R()*.25),co=C[R()*5|0],y0=236;for(const dx of[0,2048,-2048]){const X=i+dx;x.fillStyle="#4a2c28";x.fillRect(X-2,y0-h*.6,4,h*.62)}const bl=[];for(let j=0;j<11;j++){const a=R()*6.28,q=Math.sqrt(R());bl.push([Math.cos(a)*q*w*.5,-h*.66+Math.sin(a)*q*h*.34,w*(.16+R()*.13),R()])}for(const dx of[0,2048,-2048])bl.forEach(([a,b,q,z])=>{x.fillStyle=z<.3?C[(z*17|0)%5]:co;x.globalAlpha=.94;x.beginPath();x.ellipse(i+dx+a,y0+b,q,q*.86,0,0,7);x.fill();x.globalAlpha=.25;x.fillStyle="#2a1414";x.beginPath();x.ellipse(i+dx+a,y0+b+q*.35,q*.85,q*.5,0,0,7);x.fill()});x.globalAlpha=1;i+=w*(.35+R()*.5)}return textura(c,true)})();

/* ── Recortes de acuarela: dos versiones de cada dibujo, para que la línea «tiemble» como en la animación a mano ── */
const KM=.0172,recortes=new Map(),pend=[];
function recorte(n){let q=recortes.get(n);if(!q){const c=ACUARELA.crea(n,7);if(!c)return null;q={t:[textura(c)],uso:0};recortes.set(n,q);if(!menos.matches)pend.push(n)}q.uso=T;return q}
function fondoTareas(){const n=pend.shift();if(n){const q=recortes.get(n);if(q&&q.t.length<2)q.t.push(textura(ACUARELA.crea(n,19)));return}
  if(recortes.size>44){let v=null,m=1e9;recortes.forEach((q,k)=>{if(q.uso<m&&!k.startsWith("rojo")){m=q.uso;v=k}});if(v&&T-m>12){recortes.get(v).t.forEach(t=>gl.deleteTexture(t));recortes.delete(v)}}}
const VUELA=/^(reloj|telefono|papel|libreta|anillos|ficha|hoja_pared|hojitas|florec|ventanilla)/,QUIETO=/^(caba|interior|galeria|estant|toldos|escalera|casa_|tablon|mesa|puesto|carro|puentes|laguna|roca|piedra|esterillas|botas|monton|barca)/;
// el bosque que rodea el Claro
const BOSQUE=(()=>{const R=azar(64),b=[];for(let i=0;i<46;i++){const a=i/46*6.2832+(R()-.5)*.1,d=17+R()*16,p=[Math.sin(a)*d,0,Math.cos(a)*d];if(Object.keys(LUGARES).some(k=>{const o=LUGARES[k].o;return o[1]===0&&Math.hypot(o[0]-p[0],o[2]-p[2])<5.2}))continue;b.push({n:"rojo"+(1+i%3),p,s:1.55+R()*.85,gira:R()<.5})}return b})();

/* ── Aire: qué flota en cada mundo ── */
const AIRES={
 cobre:{cant:1,tam:.27,vel:[-.42,-.62,.10],turb:1.0,celda:1,rota:1,col:["#b8432a","#e0a04a"],k:1},
 polvo:{cant:.30,tam:.055,vel:[.10,.05,.03],turb:.5,celda:0,suma:1,par:.5,col:["glo","luz"],k:.55},
 esporas:{cant:.55,tam:.10,vel:[.05,.24,.02],turb:.7,celda:0,suma:1,par:.6,col:["glo","luz"],k:.8},
 luciernagas:{cant:.16,tam:.17,vel:[.05,.04,.03],turb:1.6,celda:0,suma:1,par:1,col:["#ffe08a","#d8ff8a"],k:.95},
 hojasQ:{cant:.10,tam:.30,vel:[-.7,-.75,.1],turb:1.1,celda:1,rota:1,col:["#a9c65a","#d9b14c"],k:1},
 hierbas:{cant:.12,tam:.32,vel:[.12,-.42,.05],turb:.9,celda:1,rota:1,col:["#8fcf7a","#cfe6a0"],k:1},
 petalos:{cant:.26,tam:.20,vel:[-.55,-.55,.15],turb:1.2,celda:2,rota:1,col:["#ff9cc6","#ffe3ee"],k:1},
 plumas:{cant:.22,tam:.22,vel:[.12,.20,.05],turb:1.3,celda:2,rota:1,suma:1,col:["glo","luz"],k:.35},
 nieve:{cant:.8,tam:.16,vel:[-1.5,-1.5,.4],turb:.7,celda:5,rota:1,col:["#ffffff","#d8efff"],k:.9},
 lluvia:{cant:1,tam:.62,vel:[-.4,-8,0],turb:0,celda:6,suma:1,col:["luz","glo"],k:.32},
 purpurina:{cant:.55,tam:.15,vel:[.1,-.5,.05],turb:1.0,celda:7,suma:1,par:1,rota:0,col:["#ffe04a","#ff7ae0"],k:.9},
 giro:{cant:.5,tam:.10,vel:[0,.1,0],turb:.4,giro:.45,celda:7,suma:1,par:.6,col:["#ffffff","glo"],k:.7}
};

/* ── Cámara y estado ── */
const NUM=["d","az","el","savia","hojas","alfombra","viento","rios","estrellas","nubes","aurora","luna","sol","sexto","piso"],COL=["cen","hor","glo","luz","hilo","pulso","suelo","tin"];
const PC={};for(const k in PALETAS){PC[k]={};COL.forEach(c=>PC[k][c]=rgb(PALETAS[k][c]))}
let meta=null,key="",E=null,figs={},signo={t:0,al:0,ini:0},aire={n:"",al:0},T=30,reloj0=30,W=0,H=0,esc=1,foco=[0,0],radio=.4,focoM=[0,0],radioM=.4,scrollK=0,prog=0,linea=.02,cinta=0;
function plano(k){const P=PLANO(k);
  // abre el plano lo justo para que quepa todo el reparto en el hueco libre
  const ancho=W>=860,vert=ancho?.74:.86,libre=ancho?1-Math.min(W*.53,820)/W+.01:.97,med=Math.tan(vert/2)*W/H*libre;let x=0;P.figs.forEach(q=>{if(q.b>-2.2&&!QUIETO.test(q.n))x=Math.max(x,(Math.abs(q.a)+ACUARELA.SP[q.n].w*.30*KM*q.s)/(P.d-q.b)*P.d)});
  P.d=Math.max(P.d,Math.min(P.d*1.6,x/med));if(!ancho){P.d*=1.06;P.m[1]-=Math.max(0,P.y-1.5)*.45}return P}
function cambia(forzar){const k=clave();if(k===key&&!forzar)return;const antes=meta;key=k;meta=plano(k);marca(k);tinta(meta);
  // el giro toma el camino corto
  if(E){while(meta.az-E.az>Math.PI)meta.az-=6.2832;while(meta.az-E.az<-Math.PI)meta.az+=6.2832}
  if(!E||quieto){salta()}if(window.RDA_SONIDO)RDA_SONIDO.plano(meta)}
function salta(){E={m:meta.m.slice()};NUM.forEach(k=>E[k]=meta[k]);COL.forEach(c=>E[c]=PC[meta.pal][c].slice());figs={};pide();for(const k in figs)figs[k].al=1;signo={t:SIGNOS.indexOf(meta.signo),al:meta.signo?1:0,ini:T-9};aire={n:meta.aire,al:1}}
function pide(){for(const k in figs)figs[k].quiere=false;meta.figs.forEach(q=>{const F=figs[q.id];if(!F){figs[q.id]=Object.assign({al:0,quiere:true,f:Math.random()*7,va:q.p},q);return}
  if(F.al>.02&&Math.hypot(...F.p.map((v,i)=>v-q.p[i]))>4.5){F.sig=q;return}F.va=q.p;F.s=q.s;F.gira=q.gira;F.sig=null;F.quiere=true})}
function avanza(dt){
  const a=1-Math.exp(-dt*1.25),b=1-Math.exp(-dt*.9),h=lim(scrollK),m=meta.m.slice();m[1]+=h*(meta.viaje||meta.d*.05);
  for(let i=0;i<3;i++)E.m[i]=mez(E.m[i],m[i],a);NUM.forEach(k=>E[k]=mez(E[k],meta[k],k==="savia"?b*.8:a));COL.forEach(c=>{for(let i=0;i<3;i++)E[c][i]=mez(E[c][i],PC[meta.pal][c][i],a)});
  for(const k in figs){const F=figs[k];F.al=mez(F.al,F.quiere?1:0,1-Math.exp(-dt*(F.quiere?1.5:3)));if(F.quiere)F.p=F.p.map((v,i)=>mez(v,F.va[i],1-Math.exp(-dt*1.6)));else if(F.al<.03){if(F.sig){Object.assign(F,F.sig,{al:0,sig:null,quiere:true,va:F.sig.p})}else delete figs[k]}}
  const st=SIGNOS.indexOf(meta.signo);if(signo.t!==st){signo.al-=dt*1.6;if(signo.al<=0){signo={t:st,al:0,ini:T+.6}}}else if(st>0)signo.al=Math.min(1,signo.al+dt*.7);
  if(aire.n!==meta.aire){aire.al-=dt*1.2;if(aire.al<=0)aire={n:meta.aire,al:0}}else aire.al=Math.min(1,aire.al+dt*.6);
  for(let i=0;i<2;i++)foco[i]=mez(foco[i],focoM[i],a);radio=mez(radio,radioM,a);if(Math.floor(T*4)!==Math.floor((T-dt)*4))fondoTareas();
}

/* ── Matrices ── */
const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],uni=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
function camara(){
  const der=.05*Math.sin(T*.11),c=Math.cos(E.el),az=E.az+der+scrollK*.10,ojo=[E.m[0]+E.d*Math.sin(az)*c,E.m[1]+E.d*Math.sin(E.el)+.06*Math.sin(T*.35),E.m[2]+E.d*Math.cos(az)*c];
  ojo[1]=Math.max(ojo[1],E.piso+.75);
  const F=uni(E.m.map((v,i)=>v-ojo[i])),Ri=uni(cruz(F,[0,1,0])),Up=cruz(Ri,F),vert=W>=860?.74:.86,tn=Math.tan(vert/2),asp=W/H,n=.1,f=260;
  const t=[-(Ri[0]*ojo[0]+Ri[1]*ojo[1]+Ri[2]*ojo[2]),-(Up[0]*ojo[0]+Up[1]*ojo[1]+Up[2]*ojo[2]),F[0]*ojo[0]+F[1]*ojo[1]+F[2]*ojo[2]];
  const sx=1/(tn*asp),sy=1/tn,A=(f+n)/(n-f),B=2*f*n/(n-f),z=[-F[0],-F[1],-F[2]];
  const VP=[Ri[0]*sx,Up[0]*sy,z[0]*A,-z[0],Ri[1]*sx,Up[1]*sy,z[1]*A,-z[1],Ri[2]*sx,Up[2]*sy,z[2]*A,-z[2],t[0]*sx,t[1]*sy,t[2]*A+B,-t[2]];
  return{ojo,F,Ri,Up,tn,asp,giroC:az,VP:new Float32Array(VP)};
}
function coloca(){ // el hueco libre de texto es el centro del plano
  const main=doc.querySelector("main");if(!main)return;if(W>=860&&false){}else if(W>=860){const r=main.getBoundingClientRect(),iz=Math.min(r.right,W*.7);focoM=[((iz+W)/2)/W*2-1,.02];radioM=Math.min((W-iz)*.43/(H/2),.62)}else{const g=parseFloat(getComputedStyle(main).getPropertyValue("--hueco"))||.36;focoM=[0,1-g*1.10];radioM=Math.min(g*.82,W/H*.8)};if(quieto||!E){foco=focoM.slice();radio=radioM}
}

/* ── Imagen ── */
let fbo=null,fx=null,fw=0,fh=0,tFigT=-1;
function mide(){
  const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h)return;if(w===W&&Math.abs(h-H)<90&&lz.width)return coloca();W=w;H=h;aplicaEsc();coloca()}
function aplicaEsc(){const D=Math.min(devicePixelRatio||1,W<860?1.75:1.5)*esc;lz.width=Math.round(W*D);lz.height=Math.round(H*D);
  fw=Math.max(2,Math.round(lz.width*.5));fh=Math.max(2,Math.round(lz.height*.5));if(!fbo){fbo=gl.createFramebuffer();fx=gl.createTexture()}
  gl.bindTexture(gl.TEXTURE_2D,fx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,fw,fh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,fx,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
const usa=(P,o)=>{for(let i=0;i<8;i++)gl.disableVertexAttribArray(i);gl.useProgram(P.p);pon(P,o)};
function pinta(){
  const C=camara(),bajo=lim((-1.2-C.ojo[1])/2.5),alto=lz.height/(2*C.tn);
  const ast=uni([C.F[0]+C.Ri[0]*.16,0,C.F[2]+C.Ri[2]*.16]);const ay=mez(E.sol>E.luna?.07:.34,.34,E.luna);const astro=uni([ast[0],ay+(E.luna>.3?C.F[1]*.8:C.F[1]*.25),ast[2]]);
  const fa=T%40/40,su=fa<.425?fa/.425:1-(fa-.425)/.575,alma=su*su*(3-2*su);
  const base=Object.assign({T,of:foco,bajo,ojo:C.ojo,foco:[E.m[0],E.m[2],1],alma,fase:fa,Lz:uni([astro[0]*.8+.2,.55,astro[2]*.8]),astro,asp:C.asp,tn:C.tn},E,C);
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,fw,fh);usa(pFondo,base);ata(pFondo,geo.pla,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,lz.width,lz.height);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,fx);usa(pCopia,{x:0});ata(pCopia,geo.pla,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE);
  if(bajo<.98){gl.bindTexture(gl.TEXTURE_2D,tMon);usa(pCinta,Object.assign({x:0,capaT:.75,cob:.25},base));ata(pCinta,geo.mon[0],[["a",3],["b",2]],5);gl.drawArrays(gl.TRIANGLES,0,geo.mon[1]);
    gl.bindTexture(gl.TEXTURE_2D,tBos);usa(pCinta,Object.assign({x:0,capaT:.12,cob:1},base));ata(pCinta,geo.bos[0],[["a",3],["b",2]],5);gl.drawArrays(gl.TRIANGLES,0,geo.bos[1]);
    gl.enable(gl.DEPTH_TEST);usa(pSuelo,base);ata(pSuelo,geo.sue,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,geo.nSue)}
  gl.enable(gl.DEPTH_TEST);[[0,-11.5,6,19],[0,9,4.5,15],[0,20,2,21],[0,15,-6,18]].forEach((q,i)=>{if(C.ojo[1]<q[1]+.05||C.ojo[1]>q[1]+14||(i===0?bajo<.02:bajo>.98))return;usa(pPiso,Object.assign({sitio:q,tipo:i},base));ata(pPiso,geo.dis,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,geo.nSue)});
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);usa(pMadera,base);ata(pMadera,geo.mad,[["a",3],["n",3],["s",1]],7);gl.drawArrays(gl.TRIANGLES,0,geo.nMad);
  gl.depthMask(false);gl.blendFunc(gl.ONE,gl.ONE);const lat=alma*1.1;
  usa(pHilo,Object.assign({px:1/alto,gros:.030,lat},base));ata(pHilo,geo.hil,[["a",3],["tg",3],["e",4]],10);gl.drawArrays(gl.TRIANGLE_STRIP,0,geo.nHil);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindTexture(gl.TEXTURE_2D,tSpr);
  // recortes: el bosque cercano y la escena, de lejos a cerca
  {const cu=Math.floor(T*2.4),ri=uni([C.Ri[0],0,C.Ri[2]]),L=[],dd=p=>(p[0]-C.ojo[0])*C.F[0]+(p[1]-C.ojo[1])*C.F[1]+(p[2]-C.ojo[2])*C.F[2],vB=lim((10-C.ojo[1])/4)*(1-bajo);
    if(vB>.01)BOSQUE.forEach((q,i)=>{const d=dd(q.p),al=vB*lim((d-Math.max(11,E.d+2.5))/3);if(al>.01&&d<64)L.push([q,d,al,i])});
    for(const k in figs){const F=figs[k];if(F.al>.01){const d=dd(F.p);if(d>.6)L.push([F,d-(F.n==="laguna"||F.n==="esterillas"?-.4:0),F.al*F.al*(3-2*F.al),F.f])}}
    L.sort((p,q)=>q[1]-p[1]).forEach(([q,d,al,f])=>{const R=recorte(q.n);if(!R)return;const S=ACUARELA.SP[q.n],arb=q.n.startsWith("rojo"),v=(cu+Math.floor(f*3))%R.t.length;gl.bindTexture(gl.TEXTURE_2D,R.t[v]);
      const mece=arb?.012*Math.sin(T*.5+f*2)*(.4+E.viento):VUELA.test(q.n)?.02*Math.sin(T*.7+f):QUIETO.test(q.n)?0:.007*Math.sin(T*1.1+f)*(1+E.viento);const fl=VUELA.test(q.n)&&q.n!=="ventanilla"?.045*Math.sin(T*.8+f):0;
      usa(pFig,Object.assign({x:0},base,{pos:[q.p[0],q.p[1]+fl,q.p[2]],Ri:ri,tam:[S.w*KM*q.s,S.h*KM*q.s],base:5/S.h,gira:q.gira?-1:1,mece,al,nb:lim((d-(arb?12:16))/(arb?50:60))*.85}));ata(pFig,geo.cua,[["a",2]],2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)});gl.bindTexture(gl.TEXTURE_2D,tSpr)}
  const A=AIRES[aire.n];if(A&&aire.al>.01){const cl=c=>c[0]==="#"?rgb(c):E[c],k=A.k*aire.al;usa(pAire,Object.assign({x:0,cam:E.m.map((v,i)=>mez(v,C.ojo[i],.45)),vel:A.vel,cant:A.cant,tam:A.tam,alto,turb:A.turb,giro:A.giro||0,caja:Math.min(22,Math.max(7,E.d*1.25)),celda:A.celda,suma:A.suma||0,par:A.par||0,rota:A.rota||0,c1:cl(A.col[0]).map(v=>v*k),c2:cl(A.col[1]).map(v=>v*k)},base));ata(pAire,geo.air,[["r",4]],4);gl.drawArrays(gl.POINTS,0,geo.nAir)}
  if(E.hojas>.01&&bajo<.5){const H=AIRES.cobre,t=E.tin;usa(pAire,Object.assign({x:0,cam:E.m.map((v,i)=>mez(v,C.ojo[i],.45)),vel:H.vel.map((v,i)=>i?v:v*(.5+E.viento*2)),cant:E.hojas*.55,tam:H.tam,alto,turb:H.turb,giro:0,caja:Math.min(24,Math.max(9,E.d*1.5)),celda:1,suma:0,par:0,rota:1,c1:rgb(H.col[0]).map((v,i)=>v*t[i]),c2:rgb(H.col[1]).map((v,i)=>v*t[i])},base));ata(pAire,geo.air,[["r",4]],4);gl.drawArrays(gl.POINTS,0,geo.nAir)}
  if(signo.t>0&&signo.al>.01){gl.disable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);usa(pSigno,Object.assign({M:foco,esc:radio,Te:T-signo.ini,al:signo.al*signo.al*({ondas:.45,espejo:.55,apoyo:.7}[SIGNOS[signo.t]]||1),linea:0,sube:W>=860?1.02:.74,tipo:signo.t,ac:rgb(PALETAS[meta.pal].ac)},base));ata(pSigno,geo.pla,[["a",2]],2);gl.drawArrays(gl.TRIANGLES,0,3)}
  gl.depthMask(true);
}

/* ── Marcha ── */
let pedido=0,ant=0,suma=0,cuenta=0,previa=0,fijaEsc=false,lista=false;
function sube(){const a=raiz.scrollHeight-innerHeight;scrollK=a>60?lim(scrollY/a):0}
function foto(){sube();if(meta){salta();E.m[1]+=scrollK*(meta.viaje||meta.d*.05);pinta();lista=true;lz.style.opacity=1}}
function paso(ms){pedido=0;if(quieto||doc.hidden)return;pedido=requestAnimationFrame(paso);const real=(ms-ant)/1000;ant=ms;const dt=Math.min(.05,real||.016);T+=dt;avanza(dt);pinta();
  // si el aparato va justo, baja la resolución del fondo (nunca la del texto)
  if(!lista){lista=true;lz.style.opacity=1}
  if(real<.5&&!fijaEsc){suma+=real;if(++cuenta===50){const m=suma/cuenta;suma=cuenta=0;
    // si bajar la resolución no ha servido, el freno es otro: se recupera la nitidez y no se toca más
    if(previa&&m>previa*.85){esc=1;fijaEsc=true;aplicaEsc()}else if(m>.026&&esc>.5){previa=m;esc*=.78;aplicaEsc()}else previa=0}}}
function arranca(){if(quieto)foto();else if(!pedido){ant=performance.now();pedido=requestAnimationFrame(paso)}}
lz.addEventListener("webglcontextlost",e=>{e.preventDefault();quieto=true;lz.style.display="none"});

const hueco=doc.querySelector(".top nav"),bot=(c,fn)=>{const b=doc.createElement("button");b.type="button";b.className="mando "+c;b.onclick=fn;if(hueco)hueco.append(b);return b};
const svg=p=>`<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const bm=bot("mueve",()=>{quieto=!quieto;try{localStorage.setItem("otonyo_quieto_movimiento",quieto?"no":"si")}catch(e){}rot();arranca()});
function rot(){const t=quieto?"Poner en movimiento el paisaje":"Detener el paisaje";bm.setAttribute("aria-label",t);bm.title=t;bm.innerHTML=svg(quieto?'<path d="M8 5l11 7-11 7z"/>':'<path d="M9 5v14M15 5v14"/>')}
rot();
let son=false;const bs=bot("suena",()=>{son=!son;if(son)RDA_SONIDO.enciende(meta);else RDA_SONIDO.apaga();rotS()});
function rotS(){const t=son?"Quitar el sonido ambiente":"Poner sonido ambiente";bs.setAttribute("aria-label",t);bs.title=t;bs.setAttribute("aria-pressed",son);bs.innerHTML=svg('<path d="M4 10v4h3l5 4V6L7 10z"/>'+(son?'<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>':'<path d="M16 10l4 4M20 10l-4 4"/>'))}
if(window.RDA_SONIDO&&RDA_SONIDO.hay)rotS();else bs.remove();

mide();cambia(true);pide();coloca();foco=focoM.slice();radio=radioM;arranca();
new MutationObserver(()=>{cambia();pide();coloca();if(quieto)foto()}).observe(doc.getElementById("app"),{childList:true});
addEventListener("scroll",()=>{sube();if(quieto)requestAnimationFrame(foto)},{passive:true});addEventListener("resize",()=>{mide();if(quieto)foto()});doc.addEventListener("visibilitychange",arranca);
window.CUENTA=()=>T;window.PELICULA={ver(k){const o=clave;key=k;meta=plano(k);tinta(meta);while(meta.az-E.az>Math.PI)meta.az-=6.2832;while(meta.az-E.az<-Math.PI)meta.az+=6.2832;pide();if(quieto){salta();pinta()}if(window.RDA_SONIDO)RDA_SONIDO.plano(meta)},volver(){cambia(true);pide()},foto,bot,svg,get plano(){return key}};
})();
