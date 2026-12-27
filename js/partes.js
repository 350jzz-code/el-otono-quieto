// Contenido. Cada parte es un objeto; añadir una parte = añadir una entrada, sin tocar el motor.
// efectos: {aliento:1,...} rasgos; marcas: {teo:1,lin:1,atajo:1,resto:1}
window.RASGOS={aliento:"Aliento",raiz:"Raíz",atencion:"Atención",criterio:"Criterio",relacion:"Relación"};
window.PARTES=[
{id:"p1",titulo:"I · La semilla escucha",lugar:"El Claro",inicio:"p1_01",estado:"prueba",
 escenas:{
 p1_01:{t:"Llegada",pend:true,txt:[
  "Llegas con la última luz. La mandíbula te viene apretada desde hace no sabrías decir cuántos kilómetros, y respiras alto, por encima del pecho, como quien no quiere ocupar sitio.",
  "En el bolsillo, un teléfono sin batería. Podrías cargarlo. No lo has hecho.",
  "En el centro del claro hay un árbol sin una hoja. Debajo, una mujer barre ramitas que no se acaban. Más allá, un chico escribe en una libreta y levanta los ojos a cada rato para comprobar que sigues ahí."],
  ch:[{l:"Ir hacia la mujer que barre",to:"p1_03",m:{lin:1}},{l:"Ir hacia el chico de la libreta",to:"p1_02",m:{teo:1}}]},
 p1_02:{t:"El que anota",pend:true,txt:[
  "—Teo —dice, y no te da la mano—. Llevo tres días aquí y todavía no me han demostrado nada. Lo apunto todo, también eso.",
  "Cierra la libreta con el dedo dentro, para no perder la página. —Ve con ella. Pero no te creas nada sin preguntar quién lo ha comprobado."],
  ch:[{l:"Ir con la mujer",to:"p1_03",m:{lin:1}}]},
 p1_03:{t:"Lin y las piedras",pend:true,txt:["Lin señala cuatro piedras a la entrada del claro: verde, amarilla, roja y negra. Cada cosa que se diga en este lugar lleva el color de la piedra que le toca."],
  ch:[{l:"Seguir",to:"p1_04"}]},
 p1_04:{t:"¿Por qué has venido?",pend:true,txt:["Lin no pregunta. Espera."],
  ch:[{l:"Para dormir",to:"p1_05"},{l:"Para calmarme",to:"p1_05"},{l:"Por curiosidad",to:"p1_05"}]},
 p1_05:{t:"Cuatro cosas pequeñas",hub:{min:2,sale:"p1_06",raices:[
   {id:"aliento",l:"El aliento del árbol",to:"p1_05a"},{id:"pie",l:"Estar de pie",to:"p1_05b"},
   {id:"crit",l:"Las tres preguntas",to:"p1_05c"},{id:"cur",l:"El nudo del estómago",to:"p1_05d"}]},
  txt:["Lin propone cuatro cosas. Haz al menos dos, en el orden que quieras."]},
 p1_05a:{t:"El aliento del árbol",pend:true,e:{aliento:1},txt:["El árbol respira a intervalos largos. Cuentas, pierdes la cuenta, vuelves."],
  pausa:{t:"Respirar sin forzar",min:3,txt:"Nariz, abdomen, sin retener el aire ni forzar. Si te mareas, para."},ch:[{l:"Volver",to:"p1_05"}]},
 p1_05b:{t:"De pie",pend:true,e:{raiz:1},txt:["Un círculo de tierra apisonada. Teo cronometra."],
  pausa:{t:"Estar de pie",min:5,txt:"Rodillas flojas, hombros sueltos, mirada suave. Siente el peso."},ch:[{l:"Volver",to:"p1_05"}]},
 p1_05c:{t:"Las tres preguntas",pend:true,e:{criterio:1},txt:["Lin te da un papel con tres preguntas: quién lo dice, quién lo ha comprobado, quién gana si lo crees."],ch:[{l:"Volver",to:"p1_05"}]},
 p1_05d:{t:"El nudo del estómago",pend:true,e:{atencion:1},txt:["Algo se mueve debajo de las costillas. ¿Qué se siente exactamente?"],ch:[{l:"Volver",to:"p1_05"}]},
 p1_06:{t:"El Atajo",pend:true,txt:["Un hombre con chaqueta brillante te ofrece una respiración secreta, rápida, que lo arregla todo en un día."],
  ch:[{l:"Probar",to:"p1_07",m:{atajo:1}},{l:"Preguntarle quién lo ha comprobado",to:"p1_07",e:{criterio:1}},{l:"Alejarte",to:"p1_07",e:{criterio:1},m:{teo:1}}]},
 p1_07:{t:"Las tres preguntas (Lin)",pend:true,txt:["Lin vuelve a darte el papel. El cuerpo se afloja un poco."],ch:[{l:"Seguir",to:"p1_08"}]},
 p1_08:{t:"La cabaña",pend:true,txt:["Lin cuenta qué espera el árbol sin saberlo."],
  pausa:{t:"Una línea del día",min:0,txt:"Escribe en el cuaderno una sola línea: qué notas en el cuerpo y cómo respiras.",cuaderno:true},ch:[{l:"Seguir",to:"p1_09"}]},
 p1_09:{t:"Brote",pend:true,txt:["Un brote verde en lo alto. El árbol no crece más rápido porque tengas prisa."],fin:true}
 }},
{id:"p2",titulo:"II · Echar raíces",lugar:"Las Galerías",estado:"pronto"},
{id:"p3",titulo:"III · El tronco y los ríos",lugar:"El Tronco",estado:"pronto"},
{id:"p4",titulo:"IV · Las ramas se abren",lugar:"La Copa",estado:"pronto"},
{id:"p5",titulo:"V · La flor del criterio",lugar:"La Biblioteca",estado:"pronto"},
{id:"p6",titulo:"VI · El fruto",lugar:"El Bosque que cae",estado:"pronto"}
];
