// Partes II a VI: ESTRUCTURA PROVISIONAL tomada de ESQUEMA_COMPLETO_v1 (sin aprobar). Los textos son resúmenes de escena, no prosa definitiva.
// Cada escena: [id, título, resumen, rasgo que da (opcional)]. 'hub' marca el hub de cuatro raíces; 'atajo' la tentación de tres ramas.
(function(){
function parte(id,titulo,lugar,ini,lista,hubId,raices,atajoId){
  const esc={};const ids=lista.map(x=>x[0]);
  lista.forEach((x,i)=>{
    const [eid,t,txt,e]=x,sig=ids[i+1];
    const sc={t:t,pend:true,txt:[txt]};
    if(e)sc.e=e;
    if(eid===hubId){sc.hub={min:2,sale:ids.slice(i+1).find(k=>!raices.some(r=>r[0]===k)),raices:raices.map(r=>({id:r[0],l:r[1],to:r[0]}))};}
    else if(raices.some(r=>r[0]===eid)){sc.ch=[{l:"Volver",to:hubId}];}
    else if(eid===atajoId){sc.ch=[{l:"Ceder",to:sig,m:{atajo:1}},{l:"Preguntar quién lo ha comprobado",to:sig,e:{criterio:1}},{l:"Irte",to:sig,e:{atencion:1}}];}
    else if(sig&&!ids.slice(i+1).every(k=>raices.some(r=>r[0]===k)&&k!==sig))sc.ch=[{l:"Seguir",to:sig}];
    else if(sig)sc.ch=[{l:"Seguir",to:sig}];
    else sc.fin=true;
    esc[eid]=sc;
  });
  return{id:id,titulo:titulo,lugar:lugar,inicio:ini,estado:"estructura",escenas:esc};
}
const R=(n,l,t,e)=>[n,l,t,e];
const P=[];
P.push(parte("p2","II · Echar raíces","Las Galerías","p2_01",[
 ["p2_01","Bajar","Escalera de raíces; el cuerpo quiere subir otra vez."],
 ["p2_02","Galerías","Voces, olor a tierra, humor seco de Lin."],
 ["p2_03","Cuatro raíces","Haz al menos dos."],
 ["p2_03a","Las ocho piezas","Un Guardián enseña ocho movimientos lentos (Mirada del Brocado). Pausa: una pieza al día.",{raiz:1}],
 ["p2_03b","Pies descalzos","Grava, barro y cristales ocultos. Con Criterio ves los cristales.",{raiz:1}],
 ["p2_03c","El pliegue","Humor físico: pliegas desde la ingle y Teo ríe.",{relacion:1}],
 ["p2_03d","El maestro prudente","Cuatro señales de alerta, mostradas por una figura que llega más tarde.",{criterio:1}],
 ["p2_04","El Atajo, de maestro","Ofrece «protección». Tres ramas."],
 ["p2_05","El maestro que aísla","Llega uno que no deja preguntar; Teo se enamora del método."],
 ["p2_06","Teo se va","Se va con él. Nadie lo detiene."],
 ["p2_07","Lin admite","«Yo fui eso.» Su error: enseñó un atajo a un alumno y lo aisló."],
 ["p2_08","Brote","Una raíz blanca bajo tierra."]
],"p2_03",[["p2_03a"],["p2_03b"],["p2_03c"],["p2_03d"]].map((a,i)=>[a[0],["Las ocho piezas","Pies descalzos","El pliegue","El maestro prudente"][i]]),"p2_04"));
P.push(parte("p3","III · El tronco y los ríos","El Tronco","p3_01",[
 ["p3_01","Subir por la corteza","Un camino que es un tronco; agua que baja."],
 ["p3_02","Seis ríos","Seis corrientes con carácter: miedo, ira, alegría inquieta, preocupación, tristeza, pérdida."],
 ["p3_03","Cuatro raíces","Haz al menos dos."],
 ["p3_03a","Los ríos y las emociones","Cruzas uno por su orilla. Pausa: nombrar una emoción y dónde está en el cuerpo.",{atencion:1}],
 ["p3_03b","La herbolaria","Un tablón con plantas y una columna «precauciones» siempre visible.",{criterio:1}],
 ["p3_03c","Agua y sal","Escena cotidiana de cocina y cuerpo cansado.",{atencion:1}],
 ["p3_03d","El cuerpo que avisa","Cruzas un río antes de saber por qué; el estómago ya lo sabía.",{atencion:1,criterio:1}],
 ["p3_04","El Atajo, vendedor","Vende «el río que lo cura todo». Tres ramas."],
 ["p3_05","El río que no cruzas","Hay uno que no puedes cruzar. Lin no te empuja."],
 ["p3_06","Brote","Hojas pequeñas en la corteza."]
],"p3_03",[["p3_03a","Los ríos y las emociones"],["p3_03b","La herbolaria"],["p3_03c","Agua y sal"],["p3_03d","El cuerpo que avisa"]],"p3_04"));
P.push(parte("p4","IV · Las ramas se abren","La Copa","p4_01",[
 ["p4_01","La subida","Viento, niebla, vértigo corporal."],
 ["p4_02","Cuatro raíces","Haz al menos dos."],
 ["p4_02a","La rama larga","Observas respiración, cuerpo, ideas, sonidos. Pausa: atención sostenida.",{atencion:1,aliento:1}],
 ["p4_02b","La laguna helada","Una figura la ofrece sin aviso. No hay pausa: ves qué le pasa a otro que entra.",{criterio:1}],
 ["p4_02c","Los sueños","Una soñadora y su diario. Pausa: diario.",{atencion:1}],
 ["p4_02d","¿Quién observa?","Escena acompañada por Lin, sin pausa. Revelación del pasado."],
 ["p4_03","El Atajo, de visionario","Promete «ver estrellas». Tres ramas."],
 ["p4_04","La cima","Lo que ves cuando te dejas mirar."],
 ["p4_05","Silencio medido","Cuarenta y un segundos sin pensar nada."]
],"p4_02",[["p4_02a","La rama larga"],["p4_02b","La laguna helada"],["p4_02c","Los sueños"],["p4_02d","¿Quién observa?"]],"p4_03"));
P.push(parte("p5","V · La flor del criterio","La Biblioteca","p5_01",[
 ["p5_01","La Biblioteca","Cada libro lleva un sello: leído entero, un tramo, solo la ficha."],
 ["p5_02","Cuatro raíces","Haz al menos dos."],
 ["p5_02a","Fuentes","Compruebas una frase famosa; tiene sello de ficha.",{criterio:1}],
 ["p5_02b","Riesgos","Alguien se hunde tras una práctica intensa; el coste es real.",{relacion:1}],
 ["p5_02c","Lo no demostrado","La flor que da visiones.",{criterio:1}],
 ["p5_02d","La duda sana","Muestras pequeñas, sesgos, quién gana si lo creo.",{criterio:1}],
 ["p5_03","Teo vuelve","Cansado, sin libreta, dice que se equivocó."],
 ["p5_04","El hombre sin chaqueta","El Atajo, sin su chaqueta. Es el alumno de Lin."],
 ["p5_05","Mentira propia","La mentira que sostenía tu ritmo."],
 ["p5_06","Brote","Flores pequeñas."]
],"p5_02",[["p5_02a","Fuentes"],["p5_02b","Riesgos"],["p5_02c","Lo no demostrado"],["p5_02d","La duda sana"]],null));
P.push(parte("p6","VI · El fruto","El Bosque que cae","p6_01",[
 ["p6_01","El Bosque","Las hojas que caen son años."],
 ["p6_02","Cuatro raíces","Haz al menos dos."],
 ["p6_02a","Imaginación activa","Hablas con una imagen del árbol. Pausa: diálogo escrito.",{atencion:1}],
 ["p6_02b","El Umbral","Un círculo de grupo con facilitadores. No hay pausa."],
 ["p6_02c","Seis semanas","Un solo párrafo largo, casi sin diálogo."],
 ["p6_02d","Devolución","Aprendes el nombre de una planta y devuelves algo. Pausa: una línea de gratitud.",{relacion:1}],
 ["p6_03","El Atajo, por última vez","Te pide una cosa pequeña."],
 ["p6_04","Despedidas","Teo, Lin, el hombre sin chaqueta."],
 ["p6_05","Final","Tres cierres según lo practicado; la misma última imagen: el árbol respira."]
],"p6_02",[["p6_02a","Imaginación activa"],["p6_02b","El Umbral"],["p6_02c","Seis semanas"],["p6_02d","Devolución"]],"p6_03"));
// sustituye las partes vacías de partes.js
P.forEach(n=>{const i=PARTES.findIndex(p=>p.id===n.id);if(i>=0)PARTES[i]=n;else PARTES.push(n)});
// la parte I enlaza con la II
PARTES[0].escenas.p1_09.fin=false;PARTES[0].escenas.p1_09.ch=[{l:"Bajar a las Galerías",to:"p2_01"}];
})();
