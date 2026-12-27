(function(){
const KEY="otonyo_quieto_v1";
let S=JSON.parse(localStorage.getItem(KEY)||"null")||{r:{aliento:0,raiz:0,atencion:0,criterio:0,relacion:0},m:{teo:0,lin:0,atajo:0,resto:0},visto:{},hub:{},notas:{},at:null};
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const app=document.getElementById("app");
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\*(.+?)\*/g,"<i>$1</i>");
const cita=q=>{ // líneas de una cita; las que empiezan por «|» forman una tabla
  let h="",f=[];const cierra=()=>{if(!f.length)return;const c=f.filter(l=>!/^\|[\s|:-]+\|$/.test(l)).map(l=>l.replace(/^\||\|$/g,"").split("|").map(x=>fmt(x.trim())));
    h+=`<div class="tabla"><table><thead><tr>${c[0].map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${c.slice(1).map(l=>`<tr>${l.map((x,i)=>`<td data-c="${(c[0][i]||"").replace(/<[^>]*>/g,"")}">${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;f=[]};
  q.forEach(l=>{if(l.startsWith("|"))f.push(l);else{cierra();h+=fmt(l)+"<br>"}});cierra();return h.replace(/<br>$/,"")};
const cond=o=>!o||Object.entries(o).every(([k,v])=>((S.r[k]||0)>=v)||((S.m[k]||0)>=v));
const find=id=>{for(const p of PARTES)if(p.escenas&&p.escenas[id])return[p,p.escenas[id]];return[]};
const rasgos=()=>`<div class="rasgos">${Object.entries(RASGOS).map(([k,n])=>`<span class="rasgo ${S.r[k]?"on":""}">${n} ${"•".repeat(Math.min(S.r[k],6))}</span>`).join("")}</div>`;
function aplica(o,tipo){if(!o)return;for(const k in o)S[tipo][k]=(S[tipo][k]||0)+o[k]}
function go(id,ch){
  if(ch){aplica(ch.e,"r");aplica(ch.m,"m")}
  const[p,sc]=find(id);if(!sc)return;
  if(!S.visto[id]){S.visto[id]=1;aplica(sc.e,"r");aplica(sc.m,"m")}
  S.at=id;save();location.hash="#/e/"+id;
}
function inicio(){
  const act=S.at?find(S.at)[1]:null;
  app.innerHTML=`<p class="sub">Una historia que se lee con el cuerpo</p><h1>El Otoño Quieto</h1>
  <p>Llegas a un país donde el tiempo se ha parado en la estación en que todo está a punto de caer. No sabes bien de qué vienes huyendo. Aquí nadie te lo va a decir.</p>
  <p class="small">Segunda persona, sin nombre. Tú eliges; lo que practicas cambia lo que ocurre. Las pausas son opcionales y suaves. Se guarda solo en tu navegador.</p>
  <button class="main" id="ini">${act?"Continuar donde lo dejaste":"Entrar"}</button>
  ${act?'<button id="re">Empezar de nuevo</button>':""}`;
  document.getElementById("ini").onclick=()=>go(S.at||PARTES[0].inicio);
  const re=document.getElementById("re");if(re)re.onclick=()=>{if(confirm("Se borrará tu progreso. ¿Seguro?")){localStorage.removeItem(KEY);location.reload()}};
}
function escena(id){
  const[p,sc]=find(id);if(!sc){location.hash="#/";return}
  let h=`<p class="sub">${esc(p.titulo)} · ${esc(p.lugar)}</p><h1>${esc(sc.t)}</h1>${rasgos()}`;
  if(sc.pend)h+=`<p class="pend">Texto provisional: marcador de estructura, no es la prosa definitiva.</p>`;
  h+=sc.txt.map(t=>typeof t==="string"?`<p>${fmt(t)}</p>`:`<blockquote>${cita(t.q)}</blockquote>`).join("");
  if(sc.pausa){const q=sc.pausa;h+=`<div class="pausa"><b>Pausa opcional · ${esc(q.t)}</b><br>${esc(q.txt)}<br>`+
    (q.cuaderno?`<textarea id="nota" placeholder="Una línea…">${esc(S.notas[id]||"")}</textarea>`:`<span class="timer" id="tm">${q.min}:00</span> <button id="go" style="width:auto;display:inline-block">Empezar</button>`)+`</div>`}
  let chs=[];
  if(sc.hub){const H=sc.hub,hecho=S.hub[id]||[];
    chs=H.raices.map(r=>({l:(hecho.includes(r.id)?"✓ ":"")+r.l,to:r.to,hub:[id,r.id]}));
    if(hecho.length>=H.min)chs.push({l:"Seguir adelante",to:H.sale,main:1})}
  else if(sc.ch)chs=sc.ch.filter(c=>cond(c.si)&&(!c.no||(Array.isArray(c.no)?c.no.every(x=>!cond(x)):!cond(c.no))));
  if(sc.fin)h+=`<p class="small">${sc.ch?"Fin de esta parte. Tu camino queda guardado en este navegador.":"Fin. Hay otros tres finales, según lo que practiques por el camino."}</p><button id="vm">Ver el mapa</button>`;
  h+=chs.map((c,i)=>`<button class="${c.main?"main":""}" data-i="${i}">${esc(c.l)}</button>`).join("");
  app.innerHTML=h;
  app.querySelectorAll("button[data-i]").forEach(b=>b.onclick=()=>{const c=chs[b.dataset.i];
    if(sc.pausa&&sc.pausa.cuaderno){const n=document.getElementById("nota");if(n)S.notas[id]=n.value}
    if(c.hub){const[hid,rid]=c.hub;S.hub[hid]=S.hub[hid]||[];if(!S.hub[hid].includes(rid))S.hub[hid].push(rid)}
    go(c.to,c)});
  const g=document.getElementById("go");
  if(g){let t=sc.pausa.min*60,iv=null;const tm=document.getElementById("tm");
    g.onclick=()=>{if(iv){clearInterval(iv);iv=null;g.textContent="Seguir";return}g.textContent="Parar";
      iv=setInterval(()=>{t--;tm.textContent=Math.floor(t/60)+":"+String(t%60).padStart(2,"0");if(t<=0){clearInterval(iv);g.textContent="Hecho"}},1000)}}
  const vm=document.getElementById("vm");if(vm)vm.onclick=()=>{location.hash="#/mapa"};
  window.scrollTo(0,0);
}
function mapa(){
  app.innerHTML=`<h1>Mapa</h1><p class="small">El árbol es un país. Cada parte es una región.</p>`+PARTES.map(p=>`<div class="parte ${p.estado==="pronto"?"cerrada":""}"><b>${esc(p.titulo)}</b><br><span class="small">${esc(p.lugar)} · ${p.estado==="pronto"?"próximamente":"escrita"}</span></div>`).join("")+rasgos();
}
function cuaderno(){
  const n=Object.values(S.notas).filter(Boolean);
  app.innerHTML=`<h1>Cuaderno</h1>`+(n.length?n.map(t=>`<p>${esc(t)}</p>`).join(""):`<p class="pend">Aún no has escrito nada.</p>`)+rasgos();
}
function ruta(){const h=location.hash||"#/";
  if(h.startsWith("#/e/"))escena(h.slice(4));else if(h==="#/mapa")mapa();else if(h==="#/cuaderno")cuaderno();else inicio()}
window.addEventListener("hashchange",ruta);ruta();
})();
