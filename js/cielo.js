/* El cielo de «El Otoño Quieto».
   Solo dibuja el fondo: no toca los textos (partes.js) ni el juego (motor.js).
   Mira en qué escena estás y coloca la hora, el tiempo y la sombra del árbol.
   Para cambiar el ambiente, edita la tabla MOMENTOS. */
(function(){
"use strict";
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));

/* Cada fila es un momento del viaje. «p» = parte (0 = inicio de la I, 1 = inicio de la II … 6 = final).
   alto/medio/bajo: colores del cielo · luz: color del sol o la luna · x,y: dónde está la luz (y<.2 = bajo el horizonte)
   noche, estrellas, nubes, lluvia, viento, hojas, bruma, luna, desnudo (árbol sin hojas): de 0 a 1 · ac: color de acento */
const MOMENTOS=[
 {p:0,   alto:"#2a1c30",medio:"#7a3b34",bajo:"#e08a3f",luz:"#ffb765",x:.735,y:.315,sol:1,  noche:0,  estrellas:0,  nubes:.50,lluvia:0, viento:.30,hojas:.45,bruma:.25,luna:0, desnudo:0, ac:"#f0a758"},
 {p:.55, alto:"#1f1a33",medio:"#5c2f41",bajo:"#c9643a",luz:"#ff9450",x:.79,y:.235,sol:.9, noche:.25,estrellas:.05,nubes:.52,lluvia:0,viento:.35,hojas:.45,bruma:.35,luna:0, desnudo:0, ac:"#ee9a5c"},
 {p:1,   alto:"#141733",medio:"#38294a",bajo:"#8f4a48",luz:"#e87a52",x:.90,y:.15,sol:.55,noche:.5, estrellas:.25,nubes:.45,lluvia:0,viento:.25,hojas:.35,bruma:.55,luna:0, desnudo:0, ac:"#e6a07c"},
 {p:1.9, alto:"#0e1429",medio:"#222a45",bajo:"#4f4558",luz:"#a0708a",x:.98,y:.10,sol:.2, noche:.75,estrellas:.2, nubes:.60,lluvia:0,viento:.30,hojas:.30,bruma:.8, luna:0, desnudo:0, ac:"#cfae9c"},
 {p:2.2, alto:"#10151f",medio:"#222c38",bajo:"#46505a",luz:"#8b98a5",x:.97,y:.10,sol:.1, noche:.75,estrellas:0,  nubes:.85,lluvia:.7,viento:.55,hojas:.35,bruma:.7, luna:0, desnudo:0, ac:"#b9c4c6"},
 {p:2.7, alto:"#0d131d",medio:"#1c2733",bajo:"#3b4852",luz:"#8ea3b5",x:.95,y:.12,sol:.1, noche:.85,estrellas:0,  nubes:.88,lluvia:1,viento:.75,hojas:.40,bruma:.6, luna:.9, desnudo:0, ac:"#b4c6cc"},
 {p:3,   alto:"#090e1d",medio:"#16213a",bajo:"#33435c",luz:"#b9cbe6",x:.93,y:.50,sol:.1, noche:.95,estrellas:.45,nubes:.62,lluvia:.1,viento:.9,hojas:.55,bruma:.4, luna:1,desnudo:0, ac:"#b9cde4"},
 {p:3.5, alto:"#060a18",medio:"#101b36",bajo:"#28395a",luz:"#c9d8f0",x:.735,y:.77,sol:.1, noche:1,  estrellas:1,  nubes:.38,lluvia:0,viento:.75,hojas:.50,bruma:.3, luna:1, desnudo:0, ac:"#bcd0ee"},
 {p:4.4, alto:"#050817",medio:"#0f1833",bajo:"#263356",luz:"#c9d8f0",x:.58,y:.82,sol:.1, noche:1,  estrellas:1,  nubes:.30,lluvia:0,viento:.25,hojas:.35,bruma:.35,luna:1, desnudo:.1,ac:"#c3cdf0"},
 {p:4.95,alto:"#0a0e24",medio:"#262a50",bajo:"#6b4a68",luz:"#d9b8c8",x:.74,y:.50,sol:0,noche:.9,estrellas:.75, nubes:.38,lluvia:0,viento:.20,hojas:.55,bruma:.5, luna:.9,desnudo:.2,ac:"#dcbcd0"},
 {p:5.18,alto:"#10132e",medio:"#3c3256",bajo:"#8f5560",luz:"#e8a08c",x:.76,y:.10,sol:0, noche:.75,estrellas:.5, nubes:.42,lluvia:0,viento:.18,hojas:.8, bruma:.6, luna:.9,desnudo:.3,ac:"#e8b0b4"},
 {p:5.45, alto:"#191a3a",medio:"#5a3a5a",bajo:"#c46f58",luz:"#ff9d78",x:.73,y:.17,sol:.7, noche:.45,estrellas:.25,nubes:.46,lluvia:0,viento:.15,hojas:1,  bruma:.6, luna:0, desnudo:.4,ac:"#f0aa92"},
 {p:6,   alto:"#2b3050",medio:"#8a5560",bajo:"#e9a566",luz:"#ffcf8e",x:.70,y:.36,sol:1,  noche:.05,estrellas:0,  nubes:.48,lluvia:0,viento:.18,hojas:.9, bruma:.45,luna:0, desnudo:1, ac:"#f3b878"}
];
const COLOR=["alto","medio","bajo","luz","ac"];
MOMENTOS.forEach(m=>COLOR.forEach(k=>m[k]=rgb(m[k])));
const mezcla=(a,b,t)=>a+(b-a)*t, mezC=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), css=(c,a=1)=>`rgba(${c.map(Math.round)},${a})`;
function momento(p){
  let i=0;while(i<MOMENTOS.length-2&&p>MOMENTOS[i+1].p)i++;
  const a=MOMENTOS[i],b=MOMENTOS[i+1];let t=Math.min(1,Math.max(0,(p-a.p)/(b.p-a.p)));t=t*t*(3-2*t);
  const o={};for(const k in a)o[k]=Array.isArray(a[k])?mezC(a[k],b[k],t):mezcla(a[k],b[k],t);return o;
}

/* ── Dónde está quien lee ── */
const LUGAR={};
(window.PARTES||[]).forEach((P,i)=>{const ids=Object.keys(P.escenas||{});ids.forEach((id,j)=>LUGAR[id]={p:i+j/ids.length,paso:1/ids.length})});
["p6_fA","p6_fB","p6_fC","p6_fD"].forEach(id=>{if(LUGAR[id])LUGAR[id]={p:6,paso:0}});
function sitio(){
  const h=location.hash;let id=h.startsWith("#/e/")?h.slice(4):null;
  if(!id&&(h==="#/mapa"||h==="#/cuaderno")){try{id=JSON.parse(localStorage.getItem("otonyo_quieto_v1")||"{}").at}catch(e){}}
  return LUGAR[id]||{p:0,paso:0};
}

/* ── Lienzos ── */
const caja=document.createElement("div");caja.className="cielo";caja.setAttribute("aria-hidden","true");
const cGL=document.createElement("canvas"),c2=document.createElement("canvas");caja.append(cGL,c2);document.body.prepend(caja);
const g=c2.getContext("2d");
let W=0,H=0,D=1,suelo=0;
const azar=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lienzo=(w,h,e=D)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.ceil(w*e));c.height=Math.max(1,Math.ceil(h*e));const x=c.getContext("2d");x.scale(e,e);return[c,x]};

/* ── Cielo y nubes (WebGL; si no hay, un degradado) ── */
const gl=cGL.getContext("webgl",{alpha:false,antialias:false,powerPreference:"low-power"});
let U=null;
if(gl){
  const FS=`precision highp float;
uniform vec2 R;uniform float T,nubes,estrellas,luna,sol,noche;uniform vec2 L;uniform vec3 alto,medio,bajo,luz;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
void main(){
  vec2 u=gl_FragCoord.xy/R;float a=R.x/R.y;vec2 q=vec2((u.x-L.x)*a,u.y-L.y);float d=length(q);
  float y=clamp((u.y-.18)/.82,0.,1.);
  vec3 c=mix(bajo,medio,smoothstep(0.,.36,y));c=mix(c,alto,smoothstep(.24,.95,y));
  c+=luz*sol*(.42*exp(-d*4.2)+.16*exp(-abs(q.y)*7.-abs(q.x)*1.1));
  float ds=smoothstep(.050,.040,d)*smoothstep(.15,.6,sol);c+=vec3(1.,.55,.22)*exp(-d*15.)*.35*sol;c=mix(c,vec3(1.1,.86,.56),ds);
  float b=u.y*1.05+u.x*a*.42-.85;float vl=exp(-b*b*16.)*fb(u*vec2(a,1.)*3.2+3.);
  c+=estrellas*vl*vec3(.17,.18,.27);
  c+=luz*luna*(.22*exp(-d*7.)+.11*exp(-d*2.4));
  float dm=smoothstep(.047,.043,d);c=mix(c,vec3(.93,.94,.90)*(.74+.38*fb(q*34.+9.)),dm*smoothstep(.12,.6,luna));
  vec2 k=vec2((u.x-.5)*a,1.)/(.32+y*1.05);k=vec2(k.x*1.05,k.y*1.9);k.x+=T*.011;
  float w=fb(k*.9+T*.004);float f=fb(k*1.5+w*1.3);
  vec2 dl=normalize(vec2(L.x-u.x,L.y-u.y)+1e-4)*.16;float f2=fb((k+vec2(dl.x,-dl.y))*1.5+w*1.3);
  float e=mix(.74,.26,nubes);float den=smoothstep(e,e+.30,f);
  float borde=clamp((f-f2)*3.4+.42,0.,1.);
  vec3 som=mix(alto,medio,.35)*.62;vec3 ilu=mix(bajo,luz,.45)*mix(.95,.44,noche);
  vec3 nb=mix(som,ilu,borde*(.30+.70*exp(-d*1.7)));
  c=mix(c,nb,den*.86*(1.-.72*ds));
  c*=.90;c+=(h(gl_FragCoord.xy+fract(T))-.5)/140.;
  gl_FragColor=vec4(c,1.);
}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(o));return o};
  const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
  if(gl.getProgramParameter(P,gl.LINK_STATUS)){
    gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,"a");
    const l=gl.getAttribLocation(P,"a");gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
    U={};["R","T","nubes","estrellas","luna","sol","noche","L","alto","medio","bajo","luz"].forEach(k=>U[k]=gl.getUniformLocation(P,k));
  }
  cGL.addEventListener("webglcontextlost",e=>{e.preventDefault();U=null;cGL.style.opacity=0});
}
function pintaCielo(m,t){
  if(!U){caja.style.background=`linear-gradient(${css(m.alto)},${css(m.medio)} 55%,${css(m.bajo)} 82%)`;return}
  gl.viewport(0,0,cGL.width,cGL.height);gl.uniform2f(U.R,cGL.width,cGL.height);gl.uniform1f(U.T,t);gl.uniform2f(U.L,m.x,m.y);
  ["nubes","estrellas","luna","sol","noche"].forEach(k=>gl.uniform1f(U[k],m[k]));
  ["alto","medio","bajo","luz"].forEach(k=>gl.uniform3f(U[k],...m[k].map(v=>v/255)));
  gl.drawArrays(gl.TRIANGLES,0,3);
}

/* ── Hojas: siluetas ya dibujadas, una versión de día y otra de noche ── */
const DIA=["#c2622b","#a8431f","#d08a35","#8a2f1f","#b5752c"],NOCHE="#161c30",VERDE="#7fae5a";
function forma(x,tipo,r){ // hoja centrada, punta a la derecha
  x.beginPath();
  if(tipo===0){x.moveTo(-r,0);x.bezierCurveTo(-r*.5,-r*.75,r*.45,-r*.6,r,0);x.bezierCurveTo(r*.45,r*.6,-r*.5,r*.75,-r,0)}
  else if(tipo===1){x.moveTo(-r,0);x.bezierCurveTo(-r*.9,-r*.8,r*.1,-r*.95,r,0);x.bezierCurveTo(r*.1,r*.95,-r*.9,r*.8,-r,0)}
  else{x.moveTo(-r,0);for(const s of[-1,1]){const P=[[-.7,.42],[-.45,.3],[-.2,.6],[.05,.36],[.3,.5],[.5,.24],[1,0]];if(s>0)P.reverse().slice(1).concat([[-1,0]]).forEach(q=>x.lineTo(q[0]*r,q[1]*r));else P.forEach(q=>x.lineTo(q[0]*r,-q[1]*r))}}
  x.fill();
}
let HOJAS=[];
function preparaHojas(){
  HOJAS=[];const r=16;
  for(let t=0;t<3;t++)DIA.forEach(c=>{const par=[c,NOCHE].map((col,n)=>{const[l,x]=lienzo(r*2.4,r*2);x.translate(r*1.2,r);x.fillStyle=col;forma(x,t,r);
      x.strokeStyle=n?"rgba(150,175,220,.28)":"rgba(255,215,150,.38)";x.lineWidth=.9;x.beginPath();x.moveTo(-r*1.15,0);x.lineTo(r*.85,0);
      for(let i=-.5;i<.6;i+=.35){x.moveTo(i*r,0);x.lineTo((i+.25)*r,-r*.32);x.moveTo(i*r,0);x.lineTo((i+.25)*r,r*.32)}x.stroke();return l});HOJAS.push(par)});
}

/* ── El árbol ── */
let arbol=null;
function tramo(S,T,R,x,y,a,l,w,n){ // rama que se divide
  const k=5;let px=x,py=y;const giro=(R()-.5)*.5;
  for(let i=0;i<k;i++){a+=giro/k+(R()-.5)*.16;const nx=px+Math.cos(a)*l/k,ny=py+Math.sin(a)*l/k,w0=w*(1-i/k*.38),w1=w*(1-(i+1)/k*.38);S.push([px,py,nx,ny,w0,w1]);px=nx;py=ny;
    if(n<=2&&R()<.75)T.push([px,py,a+(R()-.5)*2.4]);if(n>1&&i>1&&R()<.34)tramo(S,T,R,px,py,a+(R()<.5?-1:1)*(.5+R()*.5),l*.5,w1*.5,n-2)}
  if(n<=0){T.push([px,py,a]);return}
  const m=R()<.3?3:2;for(let i=0;i<m;i++)tramo(S,T,R,px,py,a+(i-(m-1)/2)*(.55+R()*.35)+(R()-.5)*.2,l*(.66+R()*.16),w*.62*(.75+R()*.3),n-1);
}
const madera=(x,S)=>{x.lineCap="round";S.forEach(s=>{x.lineWidth=Math.max(.7,(s[4]+s[5])/2);x.beginPath();x.moveTo(s[0],s[1]);x.lineTo(s[2],s[3]);x.stroke()})};
function plantaArbol(){
  const R=azar(77),movil=W<700,bx=W*(movil?.90:.865),by=suelo+(H-suelo)*.22,an=Math.min(W*.13,H*.115)*(movil?1.05:1),cima=H*.10;
  const eje=t=>bx+Math.sin(t*2.1)*an*.55-t*an*.35, ancho=t=>an*(.5-.27*t)+an*.62*Math.pow(1-t,7);
  const perfil=x=>{x.beginPath();for(let i=0;i<=30;i++){const t=i/30;x.lineTo(eje(t)-ancho(t)*(1+.05*Math.sin(i*1.9)),mezcla(by,cima-H*.12,t))}for(let i=30;i>=0;i--){const t=i/30;x.lineTo(eje(t)+ancho(t)*(1+.05*Math.sin(i*2.3+1)),mezcla(by,cima-H*.12,t))}
    const A=ancho(0),pies=[1.3,.95,1.15,.5,.55,-.1,0,-.55,-.62,-1.2,-.95,-1.35]; // raíces que entran en la tierra
    for(let i=0;i<pies.length;i+=2){const c=pies[i],q=pies[i+1],fondo=by+an*(.10+.16*(1-Math.abs(c)/1.9));x.quadraticCurveTo(eje(0)+A*(c*.9),by+an*.02,eje(0)+A*c,fondo);x.quadraticCurveTo(eje(0)+A*(c+q)/2,by+an*.04,eje(0)+A*q,by+an*.03)}
    x.closePath()};
  const[tr,x]=lienzo(W,H);perfil(x);x.fillStyle="#0d0a0c";x.fill();x.save();x.clip();
  for(let i=0;i<90;i++){const o=(R()*2-1);x.strokeStyle=R()<.5?"rgba(255,190,130,.045)":"rgba(0,0,0,.5)";x.lineWidth=.8+R()*2.4;x.beginPath();let t=R()*.8;for(let j=0;j<9;j++,t+=.03){const X=eje(t)+ancho(t)*o+(R()-.5)*3,Y=mezcla(by,cima-H*.12,t);j?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}
  x.restore();
  const E=Math.max(Math.min(W*.30,H*.40),150),en=(t)=>[eje(t),mezcla(by,cima-H*.12,t)];
  const ramas=[[.66,-2.86,.80,.30],[.76,-2.72,1.05,.36],[.86,-2.95,1.18,.34],[.95,-2.45,1.0,.32],[.72,-.42,.72,.28],[.88,-.62,.85,.30],[.98,-1.5,.8,.3]];
  const grupos=ramas.map((r,i)=>{
    const[ox,oy]=en(r[0]),S=[],T=[];tramo(S,T,R,ox,oy,r[1],E*r[2]*.46,an*r[3],4);
    let a=1e9,b=1e9,c=-1e9,d=-1e9;S.forEach(s=>{a=Math.min(a,s[2]);b=Math.min(b,s[3]);c=Math.max(c,s[2]);d=Math.max(d,s[3])});
    a=Math.max(a-30,-W*.12);b=Math.max(b-30,-H*.12);c=Math.min(Math.max(c,ox)+30,W*1.08);d=Math.max(d,oy)+34;
    const w=c-a,h=d-b,nu=()=>{const q=lienzo(w,h);q[1].translate(-a,-b);return q};
    const[lm,xm]=nu();xm.strokeStyle="#0e0b0d";madera(xm,S);
    const capas=[nu(),nu(),nu(),nu()]; // mitad A día/noche, mitad B día/noche
    T.forEach(p=>{const veces=movil?2:3;for(let v=0;v<veces;v++){const mit=R()<.5?0:2,c=DIA[R()*5|0],t=R()*3|0,rr=(movil?4.2:5.2)+R()*(movil?3.2:4.6),X=p[0]+(R()-.5)*20,Y=p[1]+(R()-.3)*20,an=p[2]+(R()-.5)*1.6+.5,os=.5+R()*.5;
      [c,NOCHE].forEach((col,n)=>{const q=capas[mit+n][1];q.save();q.translate(X,Y);q.rotate(an);q.fillStyle=col;q.globalAlpha=n?1:1;forma(q,t,rr);q.fillStyle=`rgba(10,6,10,${(1-os)*.9})`;forma(q,t,rr);q.restore()})}});
    const brotes=T.slice().sort((p,q)=>q[1]-p[1]).filter((_,i)=>i%5===0).slice(0,7);
    return{brotes,ox,oy,a,b,w,h,lm,capas:capas.map(q=>q[0]),f:R()*7,v:.8+R()*.5};
  });
  // la sombra, en pequeño para que salga difusa
  const sm=(hojas)=>{const[c,x]=lienzo(W*1.3,H*1.2,.14);x.translate(W*.15,H*.15);if(!hojas)x.drawImage(tr,0,0,W,H);grupos.forEach(q=>(hojas?[q.capas[1],q.capas[3]]:[q.lm]).forEach(i=>x.drawImage(i,q.a,q.b,q.w,q.h)));
    x.globalCompositeOperation="source-in";x.fillStyle="#05040a";x.fillRect(-W,-H,W*3,H*3);return c};
  const[pie,z]=lienzo(an*4,an*.55);for(let i=0;i<(movil?70:120);i++){const u=(R()+R()+R())/1.5-1,e=.22+R()*.22;z.save();z.translate(an*2+u*an*1.85,an*(.16+R()*.32));z.rotate((R()-.5)*1.4);z.scale(e,e*.55);z.globalAlpha=.75+R()*.25;z.drawImage(HOJAS[R()*HOJAS.length|0][0],-19,-16,38,32);z.restore()}
  arbol={tr,grupos,an,pie,bx,by,somM:sm(false),somH:sm(true)};
}

/* ── Bosque lejano, hojarasca y estrellas ── */
let lomas=[],hojarasca=null,estrellas=[];
function preparaFondo(){
  const R=azar(5);lomas=[0,1].map(k=>{const p=new Path2D(),base=suelo-(k?0:H*.012);p.moveTo(-5,H);p.lineTo(-5,base);let x=-5;
    const alt=H*(k?.050:.040);
    while(x<W+20){const w=(k?15:9)*(.6+R()*.9),h=alt*(.62+.30*Math.sin(x/W*9+k*2)+.22*Math.sin(x/W*31+k)+(R()-.5)*.26);
      p.quadraticCurveTo(x+w*.05,base-h*1.12,x+w*.55,base-h*1.10);p.quadraticCurveTo(x+w*1.05,base-h*1.05,x+w,base-h*.86);x+=w}
    p.lineTo(W+20,H);p.closePath();return p});
  const[c,x]=lienzo(W,H-suelo);hojarasca=[c];const n=Math.min(900,W*.75);
  for(let i=0;i<n;i++){const v=Math.pow(R(),.8),e=.18+v*.5;x.save();x.globalAlpha=.35+R()*.5;x.translate(R()*W,8+v*(H-suelo-8));x.rotate((R()-.5)*1.2);x.scale(e,e*.42);x.drawImage(HOJAS[R()*HOJAS.length|0][0],-19,-16,38,32);x.restore()}
  estrellas=[];const m=Math.min(420,W*H/2600);for(let i=0;i<m;i++){const b=Math.pow(R(),4);estrellas.push({x:R()*W,y:Math.pow(R(),1.15)*suelo*.97,r:.45+b*1.25,a:.3+R()*.35+b*.4,f:R()*7,v:.5+R()*1.8,c:R()<.2?"#ffdcb8":R()<.4?"#bcd0ff":"#f4f3ff"})}
}

/* ── Hojas que caen y lluvia ── */
let vuelo=[],gotas=[],rafaga=0;
function nace(alVuelo){
  const movil=W<700,z=Math.pow(Math.random(),1.6),q=arbol.grupos[Math.random()*arbol.grupos.length|0];
  const deRama=Math.random()<.6;
  return{x:deRama?q.a+Math.random()*q.w:Math.random()*W*1.25,y:alVuelo?Math.random()*suelo:deRama?Math.max(-20,q.b+Math.random()*q.h*.8):-24,z,
    e:(movil?.26:.32)+z*(movil?.45:.68),c:42*Math.random(),h:HOJAS[Math.random()*HOJAS.length|0],a:Math.random()*7,g:(Math.random()-.5)*1.6,f:Math.random()*7,v:.8+Math.random()*1.3,vy:17+z*26+Math.random()*10,fin:suelo+(H-suelo)*(.12+z*.8),t:0,o:alVuelo?1:0};
}
function mueve(dt,t,m){
  const viento=m.viento+rafaga*1.5,meta=Math.round((W<700?20:46)*m.hojas+rafaga*(W<700?8:18));
  if(vuelo.length<meta&&Math.random()<dt*(3+rafaga*22+m.hojas*4))vuelo.push(nace(false));
  for(let i=vuelo.length;i--;){const h=vuelo[i];
    if(h.t){h.t+=dt;if(h.t>7)vuelo.splice(i,1);continue}
    h.o=Math.min(1,h.o+dt*1.4);const b=Math.sin(t*h.v+h.f);
    h.x+=(b*26*(.5+h.z)-viento*(38+h.z*85)*(.7+.3*Math.sin(t*.5+h.y*.006)))*dt;h.y+=h.vy*(1-.35*Math.abs(b)-Math.min(.6,rafaga*.35))*dt*(.8+viento*.35);h.a+=(h.g+b*.9)*dt*(1+viento);
    if(h.x<-50){vuelo.splice(i,1);continue}if(h.y>h.fin)h.t=.01}
  const ng=Math.round((W<700?70:170)*m.lluvia);while(gotas.length<ng)gotas.push({x:Math.random()*W*1.3,y:Math.random()*H,z:.4+Math.random()*.6});if(gotas.length>ng)gotas.length=ng;
  gotas.forEach(q=>{q.y+=(620+q.z*620)*dt;q.x-=(620+q.z*620)*dt*(.06+viento*.16);if(q.y>suelo+(H-suelo)*q.z){q.y=-20;q.x=Math.random()*W*1.3}});
}

/* ── Una imagen ── */
function pinta(m,t){
  g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const n=m.noche;
  if(m.estrellas>.02){const cl=1-Math.min(.85,m.nubes*.8);estrellas.forEach(s=>{const al=s.a*m.estrellas*(cl+.25)*(.72+.28*Math.sin(t*s.v+s.f))*(1-.7*Math.pow(s.y/suelo,5));if(Math.hypot(s.x-m.x*W,s.y-(1-m.y)*H)<H*.055*Math.max(m.luna,m.sol))return;g.globalAlpha=Math.min(1,al);g.fillStyle=s.c;g.beginPath();g.arc(s.x,s.y,s.r,0,7);g.fill()});g.globalAlpha=1}
  const osc=[8,8,14],bruma=mezC(m.bajo,m.medio,.4);
  g.fillStyle=css(mezC(mezC(m.medio,m.bajo,.25),osc,.52));g.fill(lomas[0]);
  let d=g.createLinearGradient(0,suelo-H*.11,0,suelo+H*.02);d.addColorStop(0,css(bruma,0));d.addColorStop(1,css(bruma,.55*m.bruma));g.fillStyle=d;g.fillRect(0,suelo-H*.11,W,H*.13);
  g.fillStyle=css(mezC(m.medio,osc,.76));g.fill(lomas[1]);
  // suelo
  const claro=mezC(mezC(m.bajo,m.luz,.2),osc,mezcla(.50,.66,n)),hondo=mezC(m.alto,osc,.72);
  d=g.createLinearGradient(0,suelo-4,0,H);d.addColorStop(0,css(claro));d.addColorStop(.5,css(mezC(claro,hondo,.6)));d.addColorStop(1,css(hondo));g.fillStyle=d;g.fillRect(0,suelo-4,W,H-suelo+4);
  const fuerza=Math.max(m.sol*.95,m.luna*.8)*(1-m.lluvia*.8);
  d=g.createRadialGradient(m.x*W,suelo,0,m.x*W,suelo,W*.55+80);d.addColorStop(0,css(m.luz,.34*fuerza*(1-n*.45)));d.addColorStop(1,css(m.luz,0));g.fillStyle=d;g.fillRect(0,suelo-4,W,H-suelo+4);
  g.globalAlpha=(.30+.7*Math.max(m.desnudo,Math.min(1,m.p/6)))*(1-n*.62);g.drawImage(hojarasca[0],0,suelo,W,H-suelo);g.globalAlpha=1;
  d=g.createLinearGradient(0,suelo-H*.03,0,suelo+H*.05);d.addColorStop(0,css(bruma,0));d.addColorStop(.38,css(bruma,.16+.30*m.bruma));d.addColorStop(1,css(bruma,0));g.fillStyle=d;g.fillRect(0,suelo-H*.03,W,H*.08);
  // sombra del árbol: gira y se alarga con la luz, y tiembla con el viento
  const A=arbol,viento=m.viento+rafaga*1.3,lado=(A.bx/W-m.x)*(W<700?1.5:2.4)+Math.sin(t*.55)*.035*(1+viento),largo=mezcla(.52,.24,Math.min(1,Math.max(0,(m.y-.12)/.6)));
  g.save();g.beginPath();g.rect(0,suelo,W,H-suelo);g.clip();g.transform(1,0,-lado,-largo,A.bx,A.by);g.imageSmoothingEnabled=true;
  const al=.18+.62*fuerza;g.globalAlpha=al;g.drawImage(A.somM,-A.bx-W*.15,-A.by-H*.15,W*1.3,H*1.2);
  g.globalAlpha=al*.75*(1-m.desnudo);g.transform(1,0,Math.sin(t*.9)*.02*(1+viento),1,0,0);g.drawImage(A.somH,-A.bx-W*.15,-A.by-H*.15,W*1.3,H*1.2);g.restore();
  // árbol
  const dA=1-Math.min(1,m.desnudo*2),dB=1-Math.max(0,m.desnudo*2-1);
  A.grupos.forEach((q,i)=>{const s=(Math.sin(t*.62*q.v+q.f)*.010+Math.sin(t*1.7*q.v+q.f*2)*.004)*(.35+viento*1.5)+rafaga*.012;
    g.save();g.translate(q.ox,q.oy);g.rotate(q.ox-q.a>q.w/2?-s:s);g.translate(q.a-q.ox,q.b-q.oy);
    g.drawImage(q.lm,0,0,q.w,q.h);const hoja=(k,o)=>{if(o<.01)return;const dia=Math.min(1,Math.max(0,(.92-n)/.14));if(dia>0){g.globalAlpha=o*dia;g.drawImage(q.capas[k],0,0,q.w,q.h)}if(n>.01){g.globalAlpha=o*Math.min(1,n*1.28);g.drawImage(q.capas[k+1],0,0,q.w,q.h)}g.globalAlpha=1};
    hoja(0,dA);hoja(2,dB);
    if(i===0&&location.hash==="#/e/p6_fA"){g.fillStyle=VERDE;q.brotes.forEach((b,j)=>{g.save();g.translate(b[0]-q.a,b[1]-q.b);g.rotate(b[2]+Math.sin(t+j)*.08);g.translate(8,0);forma(g,0,W<700?6.5:9);g.restore()})}
    g.restore()});
  d=g.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,"rgba(5,4,8,.75)");d.addColorStop(1,"rgba(5,4,8,0)");
  g.save();g.translate(A.bx,A.by+A.an*.1);g.scale(A.an*2.1,A.an*.30);g.fillStyle=d;g.fillRect(-1,-1,2,2);g.restore();
  g.drawImage(A.tr,0,0,W,H);
  g.globalAlpha=1-n*.8;g.drawImage(A.pie,A.bx-A.an*2,A.by-A.an*.12,A.an*4,A.an*.55);g.globalAlpha=1;
  // hojas
  vuelo.forEach(h=>{const b=Math.cos(t*h.v*1.3+h.f),caida=h.t>0,o=h.o*(caida?Math.max(0,1-h.t/7):1);g.save();g.translate(h.x,h.y);g.rotate(caida?h.a*.15:h.a);g.scale(h.e,h.e*(caida?.4:.25+.75*Math.abs(b)));
    g.globalAlpha=o;g.drawImage(h.h[0],-19.2,-16,38.4,32);if(n>.01){g.globalAlpha=o*n*.62;g.drawImage(h.h[1],-19.2,-16,38.4,32)}g.restore()});
  if(gotas.length){const s=.06+viento*.16;g.strokeStyle=css(mezC(m.luz,[255,255,255],.35),.42);g.lineWidth=1;g.beginPath();gotas.forEach(q=>{const l=12+q.z*18;g.moveTo(q.x,q.y);g.lineTo(q.x+l*s,q.y-l)});g.stroke();
    g.strokeStyle=css(m.luz,.22);g.beginPath();for(let i=0;i<gotas.length*.25;i++){const q=gotas[i],f=(t*2.2+q.z*9+i*.37)%1,x=(q.z*7919+i*137+Math.floor(t*2.2+q.z*9+i*.37)*211)%W,y=suelo+(H-suelo)*((i*.137+q.z)%1);g.moveTo(x+f*7,y);g.ellipse(x,y,f*7,f*2.4,0,0,7)}g.stroke()}
}

/* ── Marcha ── */
const raiz=document.documentElement,menos=matchMedia("(prefers-reduced-motion: reduce)");
let quieto=menos.matches,meta=sitio(),p=meta.p,fija=null,reloj=0,antes=0,cuadro=0,pedido=0,mm=momento(p);
try{const v=localStorage.getItem("otonyo_quieto_viento");if(v)quieto=v==="quieto"}catch(e){}
function destino(){if(fija!==null)return fija;const alto=raiz.scrollHeight-innerHeight;return meta.p+(alto>40?Math.min(1,Math.max(0,scrollY/alto)):0)*meta.paso}
function acento(){raiz.style.setProperty("--acc",`rgb(${mm.ac.map(Math.round)})`)}
function foto(){p=destino();mm=momento(p);if(!vuelo.length)for(let i=0;i<14;i++)vuelo.push(nace(true));pintaCielo(mm,reloj+40);pinta(mm,reloj);acento()}
function paso(ms){
  pedido=0;if(quieto||document.hidden)return;pedido=requestAnimationFrame(paso);
  const dt=Math.min(.05,(ms-antes)/1000||.016);antes=ms;reloj+=dt;cuadro++;rafaga*=Math.exp(-dt*.75);
  const d=destino()-p;if(Math.abs(d)>.0002){p+=d*(1-Math.exp(-dt*1.5));mm=momento(p);if(cuadro%6===0)acento()}
  mueve(dt,reloj,mm);if(cuadro%2===0)pintaCielo(mm,reloj+40);pinta(mm,reloj);
}
function arranca(){if(quieto)foto();else if(!pedido){antes=performance.now();pedido=requestAnimationFrame(paso)}}
function mide(){
  const w=caja.clientWidth,h=caja.clientHeight;if(!w||!h||(w===W&&Math.abs(h-H)<90))return;
  W=w;H=h;D=Math.min(devicePixelRatio||1,W<700?2:1.5);suelo=Math.round(H*.80);c2.width=W*D;c2.height=H*D;
  const e=Math.min(.75,900/Math.max(W,H));cGL.width=W*e;cGL.height=H*e;
  preparaHojas();plantaArbol();preparaFondo();vuelo=[];gotas=[];for(let i=0;i<(W<700?8:18);i++)vuelo.push(nace(true));if(quieto)foto();
}
const boton=document.createElement("button");boton.type="button";boton.className="viento";
function rotula(){boton.setAttribute("aria-label",quieto?"Mover el paisaje":"Detener el paisaje");boton.title=boton.getAttribute("aria-label");
  boton.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${quieto?'<path d="M3 9h13M3 14h17"/>':'<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/>'}</svg>`}
boton.onclick=()=>{quieto=!quieto;try{localStorage.setItem("otonyo_quieto_viento",quieto?"quieto":"viento")}catch(e){}rotula();arranca()};
rotula();const nav=document.querySelector(".top nav");if(nav)nav.append(boton);
addEventListener("hashchange",()=>{const a=meta;meta=sitio();if(a!==meta)rafaga=1;if(quieto)foto()});
addEventListener("scroll",()=>{if(quieto&&!pedido)requestAnimationFrame(foto)},{passive:true});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)arranca()});
addEventListener("resize",mide);
mide();acento();arranca();
window.CIELO={fija(v){fija=v;if(v!==null&&quieto)foto()},salta(v){fija=v;p=v;mm=momento(v);acento();foto()},get p(){return p}};
})();
