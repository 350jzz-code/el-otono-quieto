// Generado por build.py desde libro3/escenas. No editar a mano.
window.RASGOS={aliento:"Aliento",raiz:"Raíz",atencion:"Atención",criterio:"Criterio",relacion:"Relación"};
window.PARTES=[
 {
  "id": "p1",
  "titulo": "I · La semilla escucha",
  "lugar": "El Claro",
  "inicio": "p1_01",
  "estado": "escrita",
  "escenas": {
   "p1_01": {
    "t": "Llegada",
    "txt": [
     "Llegas cuando ya casi no se ve. Es al dejar de andar cuando la notas: la mandíbula, un tirón detrás de las orejas, como si hubieras llevado algo entre los dientes todo el camino.",
     "Respiras por arriba. Los hombros suben con cada aire y bajan con cada aire, y debajo queda un hueco de pecho que no sabrías señalar con el dedo.",
     "El camino no lo recuerdas en orden. Una cuesta. Un cartel pintado a mano que pasaste sin leer. Una mujer en un cruce que dijo «todo recto» sin levantar la vista de su cesta. Luego el bosque, durante horas, con las hojas rojizas colgando de las ramas sin dejar caer ni una, y tú pensando que algo tan quieto tiene que estar a punto de hacer ruido.",
     "Ahora el bosque se acaba de golpe. Se aparta y deja un círculo de tierra pisada, y en el centro hay lo que crees que es una pared. Levantas la cabeza. Sigue. Es gris, rugosa, con grietas donde cabría un brazo, y sube hasta donde la luz no alcanza. No ves ninguna rama. No ves dónde acaba.",
     "Un tronco, entonces. Un tronco al que no le ves nada encima.",
     "No hay ruido, y eso también pesa. Llevas tanto tiempo con algo sonando que el silencio te parece una avería.",
     "En la mochila hay un cargador enrollado. El teléfono, en el bolsillo del pantalón, pesa lo mismo que cuando funcionaba. No sabes si aquí hay dónde enchufar nada. No has preguntado.",
     "A la izquierda, al pie de la pared, una mujer barre. Pasa el cepillo despacio por una tierra que ya está limpia, y cuando termina una pasada empieza otra en el mismo sitio.",
     "A la derecha, en un tocón, un chico escribe en una libreta. Levanta los ojos cada pocas líneas. No para saludarte; para comprobar que sigues ahí.",
     "Hace una temperatura que no pide abrigo ni lo prohíbe. El suelo está tibio a través de las suelas, o te lo parece.",
     "Si te paras a pensar por qué has llegado hasta aquí, tendrías que pararte, y no te paras."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Ir hacia la mujer que barre",
      "to": "p1_03",
      "m": {
       "lin": 1
      }
     },
     {
      "l": "Ir hacia el chico de la libreta",
      "to": "p1_02",
      "m": {
       "teo": 1
      }
     }
    ]
   },
   "p1_02": {
    "t": "El que anota",
    "txt": [
     "—Tres días —dice el chico sin levantarse—. Llevo tres días aquí y nadie me ha demostrado nada. Lo apunto. También esto.",
     "Escribe. El bolígrafo tiene el extremo masticado, con las marcas de los dientes en fila, y la libreta es azul y está tan manoseada que la tapa se ha curvado como una teja.",
     "—Teo. No te doy la mano porque voy por la mitad de una frase.",
     "La termina. Tarda. Cuando levanta la cabeza tiene la cara de haber dormido poco y mal, y ya no lo disimula.",
     "—Ella es Lin. No le preguntes cuánto lleva barriendo. Yo se lo pregunté y me pasó la escoba. Duré cuarenta minutos."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Preguntarle por qué lo apunta todo",
      "to": "p1_02a",
      "m": {
       "teo": 1
      }
     },
     {
      "l": "Ir con la mujer",
      "to": "p1_03"
     }
    ]
   },
   "p1_02a": {
    "t": "La libreta",
    "txt": [
     "—Porque una vez alguien me dijo que lo bueno se nota solo —dice Teo—. Lo dijo con tanta seguridad que no me dejó preguntar. Luego resultó que no se notaba.",
     "Cierra la libreta con el dedo dentro, para no perder el sitio.",
     "—Si lo apunto, puedo volver a leerlo dentro de una semana y ver cómo ha envejecido. Hay cosas que a la semana ya no suenan igual. Anda, ve con ella. Pero antes te cuento la única regla que traigo, y ni siquiera es mía: no te creas nada sin preguntar quién lo ha comprobado.",
     "Vuelve a abrir la libreta. Escribe algo corto. Por el movimiento de la mano, parece tu nombre, que no le has dicho."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Ir con la mujer",
      "to": "p1_03"
     }
    ]
   },
   "p1_03": {
    "t": "Lin y las piedras",
    "txt": [
     "La mujer no deja de barrer cuando te acercas. Con una mano mueve el cepillo; con la otra sujeta, sin mirarla, una linterna apagada que tiene una manivela en un costado y el cristal tan empañado que parece el recuerdo de una linterna.",
     "—Si has venido a que te arregle algo, llegas tarde —dice—. Hoy solo arreglo el suelo.",
     "Lleva un delantal de lona con un bolsillo roto. Cada vez que se agacha cae una piedrecita, y ella la recoge sin prisa y se la vuelve a meter en el mismo bolsillo, sabiendo perfectamente que se caerá otra vez.",
     "—¿De dónde vienes?",
     "—No sé. Del otro lado del bosque.",
     "—¿Cuántos kilómetros?",
     "—No sé.",
     "—Es la respuesta más seria que he oído esta semana.",
     "Sigue barriendo. La mandíbula se te ha aflojado, solo un poco, sin pedirte permiso. No te ha preguntado nada que tengas que defender.",
     "Se hace de noche del todo mientras habla. Lin deja la escoba apoyada en el tronco, coge la linterna con las dos manos y gira la manivela. Zumba como un insecto grande. Cuenta las vueltas moviendo los labios, veinte, veintiuna, y cuando para, el cristal se pone amarillo y alumbra un círculo de suelo del tamaño de una mesa. Dentro del círculo, a la altura de las raíces, donde el tronco se ensancha y forma un banco, hay cuatro piedras en fila.",
     "Una verde, del tamaño de un puño, pulida por las manos de mucha gente. Una amarilla con una grieta que la cruza de punta a punta. Una roja, áspera, de las que no se agarran bien. Y una negra, del tamaño de una nuez, en la que los ojos no se quedan. Resbalan. Te descubres mirando otra cosa y no recuerdas haberla dejado.",
     "—Son para todo lo que se diga aquí —dice Lin—. Lo que diga yo, lo que diga el chico, lo que te digas tú. Cada cosa lleva el color de una de estas.",
     "—¿Y cómo se sabe cuál?",
     "—Preguntando. Eso viene luego. Ahora te voy a decir tres cosas y tú me dices a qué piedra las pones. No pasa nada si te equivocas. A mí me pasó el primer año, y el segundo.",
     "Levanta un dedo.",
     "—El árbol respira una vez cada cuarenta segundos.",
     "—¿Eso lo ha medido alguien?",
     "—Teo y yo, con su reloj, ayer, durante una hora. Y yo sola durante bastante más tiempo del que pienso decirte.",
     "—Verde.",
     "Lin asiente sin añadir nada. Levanta otro dedo.",
     "—Si respiras despacio por la nariz, el cuerpo suele aflojarse.",
     "Dudas. Es lo que te acaba de pasar, aunque no respirabas despacio; solo hablabas con alguien que no te exigía. No sabes si cuenta. Dices:",
     "—Amarilla.",
     "—Amarilla. Yo la tengo en verde, porque la he probado mucho; tú, de momento, en amarilla. Hay gente que lo ha mirado con cuidado, pero poca, y a poca gente. Cada uno pone su color y lo dice en voz alta.",
     "—Yo la tengo en gris —dice Teo, desde el tocón.",
     "—No hay gris.",
     "—Pues la apunto en gris.",
     "Tercer dedo.",
     "—El árbol te escucha cuando estás en calma.",
     "No contestas enseguida. Miras la piedra roja. Miras el tronco, que sube y sube hasta que se acaba la luz de la linterna y empieza lo que sea que haya arriba.",
     "—Roja.",
     "—Roja. Lo dice todo el mundo y no lo ha comprobado nadie. Sigue siendo bonito. Pero no se construye nada encima.",
     "Un ruido entre las raíces. Teo ha dejado el tocón y está ahí, a medio paso, con la libreta abierta contra el pecho; no lo has oído llegar. No dice nada. Escribe, y tienes la sensación de que acaba de anotar tus tres respuestas y el tiempo que has tardado en cada una.",
     "—¿Y la negra? —preguntas.",
     "Lin no mira la piedra. Mira hacia el bosque, con la cabeza un poco ladeada, atenta a un ruido que no le gusta.",
     "—La negra no se toca. Ni yo la toco. Sirve para saber que está. —Empuja la linterna un palmo hacia el banco—. Toca una de las otras. La primera a la que se te vaya la mano."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Tocar la piedra verde",
      "to": "p1_03v"
     },
     {
      "l": "Tocar la piedra amarilla",
      "to": "p1_03a"
     },
     {
      "l": "Tocar la piedra roja",
      "to": "p1_03r"
     },
     {
      "l": "Acercar la mano a la piedra negra",
      "to": "p1_03n"
     }
    ]
   },
   "p1_03a": {
    "t": "La amarilla",
    "txt": [
     "La grieta se nota con la yema, un surco fino que la divide en dos mitades casi iguales. Si apretaras, dirías que se abre. No aprietas.",
     "—La mayoría de lo que sirve vive aquí —dice Lin—. Casi seguro, con pocos, de lejos. Es la piedra que más se tira por no ser verde, y la que más se coge por no ser roja. Yo le tengo cariño."
    ],
    "tam": "S",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_04"
     }
    ]
   },
   "p1_03n": {
    "t": "La negra",
    "txt": [
     "La mano llega a un palmo y se detiene. No has decidido detenerla.",
     "Lin no te ha agarrado ni ha dicho nada. Sigue mirando el bosque. Cuando habla, lo hace con la misma voz con la que ha hablado de las otras.",
     "—Eso. Un palmo está bien. Más cerca no, y menos aún sin nadie al lado. —Gira la manivela otra vez, dos vueltas—. Elige otra, anda. Me quedo mirando contigo mientras eliges."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Elegir otra piedra",
      "to": "p1_03"
     }
    ]
   },
   "p1_03r": {
    "t": "La roja",
    "txt": [
     "Se agarra mal. Te raspa el centro de la palma y la sueltas antes de decidirlo.",
     "—Eso es —dice Lin—. No pasa nada por tocarla. Se cuenta, se escucha, a veces se agradece. Lo que no se hace es apoyar el peso. Hay gente que ha vivido encima de una roja treinta años y se ha caído de golpe."
    ],
    "tam": "S",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_04"
     }
    ]
   },
   "p1_03v": {
    "t": "La verde",
    "txt": [
     "Está tibia y pesa más de lo que parece. En un lado tiene una zona más lisa que el resto, el sitio donde se apoya el pulgar, y compruebas que el tuyo cabe justo ahí. Tantas manos, y ninguna la ha cambiado de forma.",
     "—Lo verde es lo que alguien con nombre ha comprobado —dice Lin—, y se puede ir a ver. Casi nada lo es. Con eso hay que ser tacaño."
    ],
    "tam": "S",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_04"
     }
    ]
   },
   "p1_04": {
    "t": "¿Por qué has venido?",
    "txt": [
     "Lin no pregunta. Espera, con el cepillo parado, y lo único que se mueve es el humo de una chimenea que no ves, en algún sitio detrás de ti.",
     "Pasan siete u ocho respiraciones. Las cuentas sin querer, altas, cortas.",
     "Algo tiene que salir de tu boca. Sale."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Para dormir",
      "to": "p1_05",
      "m": {
       "mdormir": 1
      }
     },
     {
      "l": "Para calmarme",
      "to": "p1_05",
      "m": {
       "mcalmar": 1
      }
     },
     {
      "l": "Por curiosidad",
      "to": "p1_05",
      "m": {
       "mcurioso": 1
      }
     }
    ]
   },
   "p1_05": {
    "t": "Por la mañana, en el porche",
    "txt": [
     "Duermes en el porche, de lado, con la mejilla contra una tabla que huele a leña mojada, y no sueñas nada que recuerdes. Te despierta la mandíbula: otra vez apretada, puesta en su sitio durante la noche por alguien con prisa.",
     "Teo duerme sentado en el tocón con la libreta abierta sobre la cara. Sube y baja con cada ronquido, una hoja en blanco con ritmo.",
     "Lin ya barre. Te pone en las manos un tazón de agua caliente con algo flotando que no es té y que nadie nombra.",
     "—Hay cuatro cosas pequeñas —dice—. Con dos basta, las que sean, en el orden que sea.",
     "—¿Y si no hago ninguna?",
     "—Barres.",
     "—¿Barrer es una de las cuatro?",
     "—Barrer es la que no cuenta."
    ],
    "tam": "S",
    "hub": {
     "min": 2,
     "sale": "p1_06",
     "raices": [
      {
       "id": "aliento",
       "l": "El aliento del árbol",
       "to": "p1_05a"
      },
      {
       "id": "pie",
       "l": "Estar de pie",
       "to": "p1_05b"
      },
      {
       "id": "crit",
       "l": "Las tres preguntas",
       "to": "p1_05c"
      },
      {
       "id": "cur",
       "l": "El nudo del estómago",
       "to": "p1_05d"
      }
     ]
    }
   },
   "p1_05a": {
    "t": "El aliento del árbol",
    "txt": [
     "Hay que apoyar la oreja en la corteza. Eso lo ha dicho Lin sin dar explicaciones, y lo hace Teo antes que tú, con la libreta sujeta entre el pecho y el tronco, para que no se le caiga.",
     "Primero no oyes nada. La corteza está fría por fuera y tibia un poco más adentro; el calor tarda en llegar a la mejilla. Luego, muy abajo, un roce largo, como el de una tela grande que alguien arrastra sin ganas. Se acaba. Y entonces la pared se mueve contra tu mejilla, un milímetro, no más: se ha hinchado.",
     "—Uno —susurra Teo.",
     "Se hincha durante bastante rato. Cuentas con él. A los dieciséis o diecisiete la pared se detiene, aguanta apenas un instante, y después empieza a bajar, más despacio que subió, con ese roce otra vez.",
     "—Cuarenta —dice Teo, en cuanto el árbol termina—. Treinta y nueve con viento. Lo he medido siete veces.",
     "Lo intentas por tu cuenta. Uno. Dos. Mientras cuentas el árbol sube; a la mitad ya estás pensando en otra cosa, en algo del teléfono que no tiene batería, en si habrá sonado, y cuando vuelves el árbol ya baja y no sabes cuántos van. Pierdes la cuenta.",
     "Nadie te regaña. Teo anota algo.",
     "Vuelves a apoyar la mejilla. No empiezas de uno: esperas a que la pared suba otra vez y empiezas ahí, con ella, mitad de cuenta, mitad de oído. Lo tuyo no baja hasta el abdomen; se queda en el pecho, a la altura de las clavículas. Pero ahora sube y baja en un tiempo parecido al del tronco, solo un poco, lo suficiente para que el hueco que tenías debajo de las costillas se note un poco más pequeño.",
     "Lin, a cierta distancia, barre."
    ],
    "tam": "M",
    "e": {
     "aliento": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p1_05"
     }
    ],
    "pausa": {
     "t": "Respirar sin forzar",
     "min": 3,
     "txt": "Por la nariz, hacia el abdomen, sin retener el aire ni forzarlo. Si notas mareo o hormigueo, para y respira como siempre."
    }
   },
   "p1_05b": {
    "t": "De pie",
    "txt": [
     "Un círculo de tierra apisonada, de dos pasos de ancho, rodeado de piedrecitas del tamaño de un huevo. Lin dice que no es nada especial. Teo dice que nadie le ha demostrado que no lo sea. Lin dice: «Pues quédate de pie y nos lo cuentas».",
     "Teo saca un reloj de pulsera. Lo mira como si fuera un cuchillo que debe devolver.",
     "—Cinco minutos. Yo cronometro. Tú de pie, y no sé qué más.",
     "—Los dos de pie.",
     "—Yo apunto.",
     "—Los dos —repite Lin, sin levantar la voz.",
     "Os ponéis. Tú notas los pies sobre la tierra: están ahí, llevan ahí desde que naciste, y rara vez los has sentido los dos a la vez. El izquierdo pisa más. El derecho se agarra con los dedos, listo para salir corriendo.",
     "Al minuto, la mano quiere ir al bolsillo. No es una decisión. Es la mano, que ha salido sola, y hace el gesto de sacar el teléfono, y encuentra el bolsillo con el rectángulo muerto, pesado y quieto. Lo deja ahí. La mano vuelve y no sabe dónde colgarse.",
     "A los dos minutos, Teo se rasca la nariz, cambia el peso, mira el reloj, vuelve a cambiar el peso.",
     "—Esto es una tontería —dice.",
     "—Sí —dice Lin.",
     "A los tres, algo en tus rodillas se afloja. No es un descanso; es que tenían un mecanismo puesto, de los que se activan solos, y ahora se oye cómo se suelta. La respiración baja un dedo. No te das cuenta de que baja hasta que ya está abajo.",
     "A los cuatro, Teo ha dejado de mirar el reloj. Está de pie con los ojos en el suelo y la cara de alguien que ha oído su nombre en una conversación ajena.",
     "—Cinco —dice. Y luego, con una voz que no era la que traía—: Ha pasado deprisa. Eso no lo voy a apuntar.",
     "Lo apunta."
    ],
    "tam": "M",
    "e": {
     "raiz": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p1_05"
     }
    ],
    "pausa": {
     "t": "Estar de pie",
     "min": 5,
     "txt": "Rodillas flojas, hombros sueltos, mirada suave y sin fijar. Notar el peso en los pies. Si te mareas, siéntate."
    }
   },
   "p1_05c": {
    "t": "Las tres preguntas",
    "txt": [
     "Lin saca del delantal un papel doblado en cuatro, sin que se le caiga ninguna piedra, y te lo da. Está escrito a lápiz por las dos caras. Por un lado, tres líneas. Por el otro, tachada pero legible, una lista de la compra.",
     {
      "q": [
       "*Quién lo dice.*",
       "*Quién lo ha comprobado.*",
       "*Quién gana si te lo crees.*",
       "— Lin, en el Claro. Sin fecha; se le olvidó ponerla."
      ]
     },
     "—Se aplica a todo —dice—. Al que te vende algo, a lo que te cuentas por la noche, y a mí. Sobre todo a mí.",
     "—¿Y si no se sabe?",
     "—Entonces no se sabe, y eso también se dice en voz alta.",
     "Lo doblas y lo guardas en el bolsillo del teléfono. Hace compañía."
    ],
    "tam": "S",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p1_05"
     }
    ]
   },
   "p1_05d": {
    "t": "El nudo del estómago",
    "txt": [
     "—Dime qué sientes —dice Lin.",
     "—Nervios.",
     "—Eso no es lo que se siente. Eso es lo que se dice después de sentirlo. Dime qué sientes.",
     "Te sientas en el suelo. Teo se ha quedado a unos pasos, con la libreta cerrada; por una vez no te mira con los ojos del que apunta; son los del que espera que alguien lo haga bien porque a él no le salió.",
     "Buscas. No sabes qué buscar, pero el cuerpo sí; se te va la atención sola hacia abajo, un poco a la izquierda, debajo de las costillas. Ahí hay algo.",
     "—Una bola.",
     "—¿De qué tamaño?",
     "—De... una nuez. Más pesada que una nuez.",
     "—Entonces no es una nuez. ¿Por dentro o por fuera?",
     "La pregunta es absurda y, a la vez, tiene respuesta. Por fuera está caliente. Por dentro, no: por dentro es un frío compacto, como una piedra que alguien dejó mucho tiempo en la sombra.",
     "—Caliente por fuera. Frío por dentro.",
     "—¿Se mueve?",
     "—No. —Esperas—. Sí. Cuando lo miro, se aprieta.",
     "—¿Duele?",
     "—No. Aprieta.",
     "Lin asiente despacio. No dice «ya está», ni «bien», ni nada que lo cierre. Se agacha, recoge una piedrecita que se le ha caído del bolsillo, y se la guarda.",
     "—Eso es lo que hay —dice—. Con eso se trabaja. Nervios lo ha dicho todo el mundo.",
     "Sigues sintiendo el nudo. Más pequeño, quizá, o más lejos; o se ha quedado en el sitio donde estaba la nuez, que no es lo mismo. No sabrías explicarlo."
    ],
    "tam": "M",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p1_05"
     }
    ]
   },
   "p1_06": {
    "t": "El hombre de la chaqueta",
    "txt": [
     "Llega por el lado del bosque, a media tarde, y lo primero que ves es la chaqueta. Brilla. No de sucia ni de mojada; brilla como un pescado recién sacado, con un tejido que no sabrías decir de dónde viene, y cuando camina le cambia de color según el ángulo, del verde al violeta y vuelta.",
     "Sonríe con todos los dientes antes de saludar.",
     "—Bonito sitio. Tranquilo. —Mira a Lin, que ha dejado de barrer, y a Teo, que ha cerrado la libreta y la ha puesto bajo el muslo—. No vengo a molestar. Vengo por ti.",
     "Es a ti a quien mira. Tiene los ojos pequeños y amables, y una voz de alguien que ha ensayado en voz baja delante de mucha gente.",
     "—Perdona que te lo diga, pero se te ve en la mandíbula. Meses, ¿no? Dormir poco, respirar mal. A mí me pasaba igual. Y mira.",
     "Se golpea el pecho con la palma. Se oye hueco y sano.",
     "—Hay una respiración. Rápida, honda, de las que lo mueven todo. Se hace por rondas y al acabar se te duermen las yemas de los dedos, y esa es la señal de que está funcionando. Tres tardes. Tres. Y lo que llevas encima desde hace meses, se va. Me lo enseñó alguien de confianza y no pido nada. Bueno: pido tus tres tardes, que tampoco es tanto.",
     "No ha dicho en ningún momento que algo pueda salir mal. Lo ha dicho todo con tanta soltura que esa ausencia casi se oye: un diente que falta.",
     "Te ha leído bien. Ese es el problema. Lo de la mandíbula es verdad, lo de los meses es verdad, y lo de que llevas el cuerpo con las ventanas cerradas es justo lo que querías oír. Te hormiguea algo en la nuca. Quieres que sea cierto antes de saber si lo es.",
     "Lin no ha dicho nada. Tiene el cepillo cogido con las dos manos, y los nudillos le han cambiado de color.",
     "—Si quieres, ahora mismo —dice el hombre, y baja la voz, que es lo que hace quien ofrece de verdad—. Una ronda. Una sola. Para que lo notes y luego decidas.",
     "Teo se ha puesto de pie; no lo has oído levantarse. Está a tu lado, con la libreta cerrada y la cara de haber visto antes este número, en otro sitio, con otra chaqueta.",
     "—Yo no me creería nada hasta preguntar quién lo ha comprobado —dice, bajo.",
     "—¿Y tú quién eres, un inspector? —dice el hombre, riendo, sin quitarte los ojos de encima.",
     "Nadie contesta. Se oye el árbol, muy bajo, que ya está en su exhalación.",
     "La mandíbula, otra vez. Llevas un rato conteniendo algo, y no es aire."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Probar lo que ofrece",
      "to": "p1_06a",
      "m": {
       "atajo": 1
      }
     },
     {
      "l": "Preguntarle quién lo ha comprobado",
      "to": "p1_06b",
      "e": {
       "criterio": 1
      }
     },
     {
      "l": "Alejarte",
      "to": "p1_06c",
      "e": {
       "criterio": 1
      },
      "m": {
       "teo": 1
      }
     }
    ]
   },
   "p1_06a": {
    "t": "Una ronda",
    "txt": [
     "Dices que sí con la cabeza antes de decirlo con la boca.",
     "El hombre te ayuda a sentarte. Con la manga brillante te toca el hombro, y por un segundo alguien se ocupa de ti, que es lo que más hace falta y lo que más desarma. Te dice que cierres los ojos. Te dice cómo. Aquí no se cuenta cómo; basta saber que no se parece a nada de lo que has hecho hoy con el aire.",
     "A la segunda vuelta de lo que sea, la cabeza se te va. Primero hacia atrás, luego hacia los lados. Las manos, que no sabes dónde has dejado, dan señales de vida: un hormigueo que sube por las yemas, por las muñecas, hasta una zona que no reconoces como propia. Se te mueve el suelo. Te ríes, sin ganas, y tampoco sabes por qué.",
     "—Eso es —dice el hombre—. Esa es la señal.",
     "Alguien te agarra de la camisa por detrás. Teo. No te sujeta fuerte, pero no te suelta, y te dice sin la menor gracia:",
     "—Para. Ya. Para.",
     "Paras. No es que decidas parar; es que el cuerpo se queda sin ganas de continuar y se tumba. Estás de lado sobre la tierra tibia, mirando una hilera de hormigas, y todo lo que ves tiene un borde brillante. El corazón da golpes en las orejas. Una de las manos ha cerrado el puño y no te la puedes abrir.",
     "Tardas dos minutos en volver. Dos minutos largos. Y al volver, con ello se va también la sensación de haber hecho algo importante, y queda solo el hecho: estás en el suelo, con la boca seca, y el hombre ya no sonríe tanto.",
     "—Te ha ido bien —dice—. Se nota. Mañana, otra.",
     "Lin no ha movido el cepillo. Tiene una mano en la cadera."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_07"
     }
    ]
   },
   "p1_06b": {
    "t": "¿Con nombre?",
    "txt": [
     "—¿Quién lo ha comprobado? —dices.",
     "Es lo primero que sale, y sale en una voz que no es tuya del todo, algo más baja. El hombre ladea la cabeza; algo le hace gracia y se lo aguanta.",
     "—Lo he comprobado yo. Con mi cuerpo. Y mucha gente.",
     "—¿Cuánta?",
     "—Muchísima.",
     "—¿Con nombre?",
     "—Gente de verdad. —Sonríe, y la sonrisa llega tarde—. No te voy a dar nombres, porque son cosas privadas, pero te aseguro...",
     "—¿Quién gana si me lo creo?",
     "Teo no ha dicho nada. Ha sacado la libreta y apunta, con la letra que le sale cuando no está de acuerdo con nadie: pequeña, apretada.",
     "—Yo no gano nada. Solo quiero ayudar.",
     "—Tres tardes —dice Lin, desde atrás.",
     "—Es el precio. Tiempo a cambio de ayuda.",
     "—Tres tardes —repite Lin, sin cambiar de tono—. Es lo único que le queda a quien llega sin fuerzas.",
     "El hombre se encoge de hombros con una gracia que ya no te llega. Te mira un momento más, y ves que en sus ojos hay otra cosa, de pronto: no enfado; cálculo, el de quien reordena un listado. Da media vuelta. La chaqueta cambia de color con cada paso, hasta que el bosque se la traga y solo queda un destello verde, que dura un rato más de lo necesario.",
     "Tienes la mandíbula igual de apretada que antes. Pero la sientes tuya."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_07"
     }
    ]
   },
   "p1_06c": {
    "t": "Alejarte",
    "txt": [
     "Das un paso atrás. Es todo: un paso, con el pie izquierdo, que se queda un poco más hundido en la tierra que el otro.",
     "—No me interesa —dices, y la voz sale más floja de lo que querrías.",
     "—Claro, claro. Cuando quieras. —El hombre abre las manos—. Aquí estoy.",
     "Se queda un rato más, mirando la cabaña, el tronco, el techo de ramas que no se ve. Luego se va hacia el bosque con paso tranquilo. Teo suelta el aire por la nariz, largo.",
     "—Tres días aquí y ya es la segunda vez que viene —dice—. Con la misma chaqueta y distinta cara.",
     "—Con la misma cara —corrige Lin—. Es la chaqueta la que cambia.",
     "Teo te mira como si hubieras hecho algo que él lleva años intentando."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_07"
     }
    ]
   },
   "p1_07": {
    "t": "Tres preguntas para un hombre",
    "txt": [
     "Esa noche, en el porche, un papel doblado en cuatro va de las manos de Lin a las tuyas, y se lo devuelves, y vuelve a ti. Es una manera de decir que es tuyo.",
     "Aplicáis las tres preguntas al hombre de la chaqueta. Quién lo dice: él. Quién lo ha comprobado: nadie con nombre. Quién gana si te lo crees: tres tardes tuyas, de las que pagarías por tener.",
     "Teo lo escribe con letra de imprenta y lo subraya dos veces.",
     "La mandíbula, esta noche, tarda en soltarse, y cuando lo hace es de golpe: una contracción más, un resoplido, y los músculos de detrás de las orejas, que no sabías que estaban ahí, descansan a la vez."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_08"
     }
    ]
   },
   "p1_08": {
    "t": "La cabaña",
    "txt": [
     "La cabaña tiene una estufa de hierro, dos sillas que no son pareja y una mesa de la que alguien serró una pata para nivelar otra. En una esquina, sobre un clavo, cuelga la linterna de manivela. Lin la gira dos vueltas más, por costumbre, y la deja encendida en el centro de la mesa.",
     "—Da para lo que haga falta —dice, viendo cómo la miras—. Para una lámpara, para tres horas de radio, para un teléfono, si a alguien se le ocurriera. A Teo se le ocurrió. Con el suyo.",
     "Teo, desde el rincón:",
     "—No quiero hablar de eso.",
     "—Tampoco te lo he preguntado.",
     "Tú no has sacado el teléfono, y Lin tampoco lo ha pedido. Está en el bolsillo del pantalón y se nota igual que una muela suelta con la lengua.",
     "Cenáis sopa, un caldo claro con raíces cortadas muy finas, y pan duro que se moja. Hablas poco. Nadie te ha dicho que hables. Lin come mirando por la ventana. Teo come apuntando.",
     "—Come —le dice Lin, sin mirarlo—, que lo que te distrae te ata y la sopa se enfría.",
     "Se queda con la cuchara a medio camino. Teo levanta los ojos de la libreta y los baja otra vez. Nadie dice nada de la frase.",
     "—Dice la gente —dice Lin al cabo de un rato— que el árbol espera.",
     "—¿Espera qué? —pregunta Teo.",
     "—Eso. Lleva tanto tiempo sin hojas que la gente piensa que espera algo. El deshielo, el verano, a alguien. Hay quien viene y se queda mirando arriba, a ver si pasa. —Parte el pan—. Yo llevo cuarenta años barriendo debajo. No he visto que espere. Lo que he visto es que respira. Cada cuarenta segundos, treinta y nueve con viento. Eso lo ha comprobado Teo con su reloj, y a mí no me cuesta creerlo.",
     "—Me ha costado siete veces —dice Teo.",
     "—Lo que esperan es los que miran. El árbol, no lo sé. Nadie se lo ha preguntado de un modo que contestara.",
     "Lo dice sin pena. Después se levanta a por más caldo.",
     "Fuera, el árbol respira. Desde la mesa no se oye, pero la llama de la linterna tiembla una vez cada cuarenta segundos, y has estado un rato contando, y ahora, cuando te das cuenta, no sabes qué cuenta es."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_09"
     }
    ],
    "pausa": {
     "t": "Una línea del día",
     "min": 0,
     "txt": "Escribe una sola línea: qué notas ahora en el cuerpo y cómo respiras.",
     "cuaderno": true
    }
   },
   "p1_09": {
    "t": "Un brote",
    "txt": [
     "Por la mañana, al ir a lavarte la cara, ves algo en una grieta de la corteza, a la altura de tu mano.",
     "Verde. Del tamaño de una uña. Una cosa doblada sobre sí misma, húmeda, que antes no estaba o que no habías visto.",
     "Teo viene detrás, con la libreta ya abierta. Mira el brote un rato largo sin escribir. Después apunta: *Brote. 7:10. Sin comprobar.*",
     "Lin pasa con la escoba por el otro lado del Claro. No se acerca. Barre alrededor del árbol, dibujando un círculo ancho, sin pisar ese metro."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Abrir el cuaderno de la parte",
      "to": "p1_cuaderno",
      "main": 1
     }
    ]
   },
   "p1_cuaderno": {
    "t": "Cuaderno de la parte I",
    "txt": [
     {
      "q": [
       "**Cuaderno · Parte I · El Claro**",
       "Hoja de síntesis. Lo que se ha dicho, con su piedra.",
       "",
       "**Verde.** El árbol respira una vez cada cuarenta segundos (treinta y nueve con viento). *Lo han medido Teo y Lin, siete veces.*",
       "",
       "**Amarilla.** Respirar despacio por la nariz suele aflojar el cuerpo. Hay respaldo, con pocos estudios y pocas personas. Nombrar con detalle lo que se siente (tamaño, temperatura, si se mueve) suele hacerlo menos pesado.",
       "",
       "**Roja.** Que el árbol te escuche o espere algo.",
       "",
       "**Negra.** Una respiración rápida y forzada, de rondas, hasta que hormiguean las manos. Puede marear y hacer perder el conocimiento. **No se practica aquí, ni sola ni solo.** Quien la ofrece como atajo no suele nombrar ese riesgo.",
       "",
       "**Las tres preguntas:** quién lo dice · quién lo ha comprobado · quién gana si lo crees.",
       "",
       "Esto es una historia de estudio, no consejo médico. Si algo en ti duele de verdad, habla con alguien de confianza o con un profesional. En España: 112 (urgencias) y 024 (conducta suicida)."
      ]
     }
    ],
    "tam": "S",
    "fin": true,
    "ch": [
     {
      "l": "Pasar a la parte siguiente",
      "to": "p2_01",
      "main": 1
     }
    ]
   }
  }
 },
 {
  "id": "p2",
  "titulo": "II · Echar raíces",
  "lugar": "Las Galerías",
  "inicio": "p2_01",
  "estado": "escrita",
  "escenas": {
   "p2_01": {
    "t": "Bajar",
    "txt": [
     "Pasan nueve días en el Claro y no cuentas los últimos. Barres con Lin, que te deja la escoba un rato y vuelve a quitártela cuando ya has cogido el ritmo. Duermes. Apoyas la oreja en la corteza y cuentas hasta perder la cuenta. El teléfono sigue en el bolsillo; ya no lo notas todo el día, solo cuando te agachas.",
     "Una mañana Lin deja la escoba apoyada en el tronco y dice que hoy se baja.",
     "—¿Se baja adónde?",
     "—Debajo. —Señala el suelo con la barbilla—. Hay raíces. Los árboles de este tamaño tienen más por debajo que por encima, aunque a nadie le guste pensarlo. Se sube desde abajo. Eso lo aprendí tarde.",
     "—Yo no lo he comprobado —dice Teo, que ha aparecido con la libreta en la mano y las ojeras de otra noche mala—. Lo digo por si alguien me pregunta.",
     "—Te lo cuento y luego lo compruebas —dice Lin.",
     "La entrada está detrás de la cabaña: un hueco entre dos raíces gruesas como muslos, tapado con una plancha de madera. Lin la aparta. Sale un olor frío, de tierra recién abierta, que te entra por la nariz y te baja directo al estómago. Debajo hay una escalera. No de piedra ni de madera: de raíces, entrelazadas por los años, con peldaños que se han ido formando donde la gente pisaba.",
     "Bajas el primer tramo con las dos manos agarradas a una raíz. Las palmas, húmedas, calientes, con ganas de soltarse. Bajas el segundo. A la altura del tercero, el cuerpo entero dice que no, y lo dice por partes. Primero los pies: el derecho se queda un segundo en el aire, buscando por dónde volver. Luego las manos, que aflojan sin permiso. Luego las rodillas, que quieren doblarse hacia arriba, hacia la plancha y la luz.",
     "—Si quieres subir, se sube —dice Lin desde abajo, sin darse la vuelta—. No se te va a quitar el sitio.",
     "No subes. No es valentía. Es que, si subes, tendrás que volver a bajar, y esa idea es más pesada que la escalera.",
     "Cuando llegas abajo la luz de la linterna tiembla sobre un techo bajo y húmedo, de tierra con hilos blancos colgando. Teo viene detrás y respira con la boca abierta.",
     "—Esto es una tontería —dice, en voz baja, y no lo apunta."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir a Lin escalera abajo",
      "to": "p2_02"
     }
    ]
   },
   "p2_02": {
    "t": "Las Galerías",
    "txt": [
     "Las Galerías no son una cueva. Es lo primero que notas, cuando el pasillo se abre y la linterna ya no hace falta: son un sitio donde vive gente.",
     "Hay lámparas de aceite en nichos cada diez pasos, con un hilo de humo que sube recto. Hay puertas pequeñas, de tablas, con cortinas detrás. Hay voces. No una conversación, muchas, que llegan de otros pasillos y se mezclan antes de llegar hasta ti, de manera que oyes la melodía de lo que dicen y no las palabras: alguien que discute con paciencia, alguien que se ríe a escondidas, un cacharro que cae y un «ya está» pronunciado con mucho cansancio. Un olor a tierra, a cebolla frita, a lana mojada. Una temperatura de sótano en domingo.",
     "Cada puerta tiene su hora. No es una manera de hablar: por la de la cocina sale siempre la luz de un mediodía de invierno, con el vapor muy derecho; por la del fondo, la de una madrugada que no acaba de clarear; una tercera está atada con cuerda, y por debajo se cuela olor a limón, que aquí abajo no hay. Berta dice que se llama antes de abrir, por si dentro es tarde.",
     "—Aquí se quedan los que ya no quieren subir —dice Lin—. Y los que no pueden. Y algunos que están de paso desde hace veinte años.",
     "Pasáis junto a una sala larga con una mesa de tablones y gente sentada con cuencos. Una mujer ancha, de brazos fuertes, remueve un caldero con una pala de madera. Te mira, mira a Lin, y levanta las cejas sin dejar de remover.",
     "—Alguien más —dice—. ¿Se come lo que le pongan?",
     "—Pregúntaselo.",
     "—Pregúntaselo tú, que tú siempre dices que sí.",
     "—Es Berta —te explica Lin, ya de espaldas—. Manda aquí. A veces con razón.",
     "Te sirven un cuenco sin que lo pidas. Está caliente. Lleva lentejas, cebolla, algo ácido que no identificas, y lo comes de pie, con la espalda en la pared, porque cuando se sienta uno en una mesa de desconocidos hay que hablar, y aún no.",
     "A tu lado, un hombre de unos cuarenta años corta cuerda con un cuchillo. Tiene una oreja más baja que la otra. No te saluda; levanta el cuchillo en un gesto parecido al de brindar. Dos mujeres hablan de una gotera. Un niño de siete u ocho años pasa corriendo con una lámpara más grande que él y todos le abren paso sin mirarle, de memoria.",
     "Durante un rato no piensas en nada. Después, sí.",
     "Piensas en la gente que no está aquí. En la lista de personas que te escribieron los últimos meses mientras tú contestabas con una palabra, o ninguna. Piensas en una de ellas y el nombre se te sube a la garganta con la sopa. Lo dejas ahí. No lo tragas ni lo dices.",
     "Las manos están ocupadas con el cuenco y los pies firmes en el suelo, y eso no se parece a lo de arriba, en el Claro. Arriba mirabas hacia afuera. Aquí, sin cielo, no hay donde mirar más que adentro, y el cuerpo, que lo sabe, ha empezado a dar señales: un picor en la planta del pie izquierdo, un tirón en el hombro, ganas de recorrer el pasillo entero ahora mismo, sin saber hacia dónde.",
     "—Eso es normal —dice Lin, que te ha visto—. Los pies quieren irse. Dales un rato; se les pasa, o aprenden.",
     "—¿Cuánto rato?",
     "—Cuarenta años, a veces. A mí ya casi no me hablan.",
     "Teo, en la otra punta de la sala, discute con alguien sobre si las lentejas llevan tomillo. Tiene la libreta abierta sobre la mesa y, por una vez, no parece defenderse de nadie.",
     "Lin se saca una piedrecita del bolsillo roto y la pone sobre la mesa, en el borde.",
     "—Cuatro cosas —dice—. Dos, por lo menos. Aquí se aprende a estar de otra manera, y no con los ojos."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Seguir a Lin",
      "to": "p2_03"
     }
    ]
   },
   "p2_03": {
    "t": "La pizarra de Berta",
    "txt": [
     "Junto a la puerta de la cocina cuelga de un clavo una pizarrilla agrietada. Una línea de tiza: *piezas, calle, pliegue, hoja.* Debajo, con otra letra y más fuerte, *NO TOCAR EL GRIFO*.",
     "—Eso es lo que hay —dice Berta, sin soltar el cucharón—. Cuatro cosas que se aprenden sin que nadie se enfade. No te las voy a numerar. Si te sale una, a mí con una me vale.",
     "Teo mira la pizarra con el dedo levantado, buscando una falta de ortografía. No la hay. Se queda con el dedo en el aire, defraudado.",
     "Cae una gota del techo en un cubo, cada cuatro segundos, más o menos. La cuentas sin querer. A la décima Berta te pone el cucharón en la mano —«sujeta»— y se va por un pasillo a decirle a alguien lo que piensa de un grifo.",
     "Cuando vuelve ya has servido tres cuencos, y nadie ha dicho que lo hagas."
    ],
    "tam": "S",
    "hub": {
     "min": 2,
     "sale": "p2_04",
     "raices": [
      {
       "id": "brocado",
       "l": "Las ocho piezas",
       "to": "p2_03a"
      },
      {
       "id": "pies",
       "l": "Pies descalzos",
       "to": "p2_03b"
      },
      {
       "id": "pliegue",
       "l": "El pliegue",
       "to": "p2_03c"
      },
      {
       "id": "prudente",
       "l": "La hoja de las señales",
       "to": "p2_03d"
      }
     ]
    }
   },
   "p2_03a": {
    "t": "Las ocho piezas",
    "txt": [
     "Al fondo de una galería ancha, donde el techo sube lo suficiente para estirar los brazos, hay un hombre moviéndose.",
     "Lo primero que piensas es que no se mueve. Está de pie, con los brazos a los lados, y luego, sin que sepas cuándo ha empezado, las dos manos están a la altura del ombligo, con las palmas hacia arriba, sosteniendo un cuenco que no hay. Luego el cuenco sube. Despacio, con los hombros quietos, hasta la cara. Luego se vuelve: las palmas miran al techo y los brazos empujan hacia arriba una tapa invisible, y los talones, que no sabías que podían, se despegan del suelo un dedo.",
     "Es un hombre de sesenta años o de cuarenta con mala vida; no lo sabrías decir. No te mira. Tampoco mira a nadie.",
     "—Es el que enseña —dice Lin—. Nadie sabe cómo se llama. Él tampoco lo ha dicho. Se limita a enseñar ocho cosas y a corregir cuando se lo pides.",
     "Cuando termina la pieza, la deshace con la misma lentitud con que la hizo, y entonces te mira, y es una mirada normal, de alguien que no ha estado en ningún sitio especial.",
     "—Es una cosa pequeña —dice—. Ocho piezas. Cada una dura lo que dura. Se hacen al setenta por ciento. Es decir, a menos de lo que te cabe. Si te duele, vas demasiado lejos; si no notas nada, vas demasiado poco. Entre las dos, hay un sitio ancho.",
     "Te enseña la primera. *Alzar el cuenco.* Es lo que acabas de ver, pero ahora tienes que hacerlo tú: manos abajo, subir sin tirar de los hombros, empujar al final. Te sale rígido. Te sale con la mandíbula, que se ha puesto otra vez a trabajar sola. Te corrige con dos dedos: te toca la mandíbula, la deja un poco más abajo, y se va a otra cosa.",
     "*Abrir la puerta pesada.* Una mano empuja hacia delante, la otra se queda atrás, el peso va de un pie al otro. Se nota en los muslos más que en los brazos. Te ríes. No sabes por qué; es la sensación de que tu cuerpo, que has tratado como un mueble que llevas encima, resulta que sabe hacer cosas.",
     "*Cargar el cántaro.* *Mirar atrás sin mover los pies.* Cada una te cuesta, y cada una, a la tercera repetición, se te afloja un poco.",
     "—Mañana otras cuatro —dice el hombre.",
     "—¿Y si lo hago mal?",
     "—Lo harás mal. Luego, menos mal. Luego, sin darte cuenta, bien. Hay un peligro, y es que lo hagas bien sin estar. Entonces es gimnasia con música de fondo. No te servirá de nada y no lo notarás. Eso lo dije yo hace años y me costó darme cuenta.",
     "Se queda mirando sus propias manos, que no parecen suyas."
    ],
    "tam": "L",
    "e": {
     "raiz": 1
    },
    "ch": [
     {
      "l": "Aprender las otras cuatro",
      "to": "p2_03a2"
     },
     {
      "l": "Volver",
      "to": "p2_03"
     }
    ],
    "pausa": {
     "t": "Una pieza lenta",
     "min": 5,
     "txt": "Elige una sola y hazla despacio, al setenta por ciento de lo que podrías, sin llegar nunca al dolor. Si algo tira o duele, para. Con las rodillas flojas y la respiración por la nariz."
    }
   },
   "p2_03a2": {
    "t": "Las otras cuatro",
    "txt": [
     "Al día siguiente, o al otro, el hombre te espera en la misma galería, y no dice nada de que hayas vuelto. Te enseña las otras cuatro.",
     "*Cernir la harina:* las dos manos van y vienen delante del vientre, pasando un cedazo que no hay, con las rodillas flojas y la columna larga. *Tocar la tierra con las dos manos:* bajar sin tirar de la espalda, doblando las rodillas lo que haga falta, y subir sin hacerlo de golpe. *Tensar el arco sin disparar:* uno de los brazos se estira, el otro recoge, los ojos van detrás de la mano que se aleja. *Sacudirse:* subir los talones y dejarlos caer, un golpe suave y otro y otro, hasta que se te mueve todo, los dientes, los hombros, lo que llevabas colgado.",
     "La última te sorprende. A los diez golpes, algo se te suelta en el cuerpo, justo bajo las costillas, y respiras por debajo de donde llevabas semanas respirando. No lo celebras. Hay un hombre que no te mira ni te felicita, y eso ayuda.",
     "—Esto también es poco —dice—. No lo apunte nadie.",
     "Teo, que ha llegado y está ahí, quieto, cierra la libreta."
    ],
    "tam": "M",
    "e": {
     "raiz": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p2_03"
     }
    ]
   },
   "p2_03b": {
    "t": "Pies descalzos",
    "txt": [
     "Un tramo de galería, cuarenta pasos, donde el suelo es grava, barro, tablas y piedras lisas, por este orden o por el contrario. Lin lo llama «la calle». La gente lo cruza descalza cuando tiene el día.",
     "—¿Para qué? —preguntas.",
     "—Para saber por dónde pisas. Quien no sabe por dónde pisa, no sabe por dónde va.",
     "Teo, ya con las botas en la mano, mira el suelo con desconfianza.",
     "—No se ha demostrado que los pies descalzos...",
     "—No se trata de demostrar. Se trata de pisar.",
     "Los pies, dentro de las botas, llevan semanas olvidados. Miras el tramo entero: primero la grava, que será una sucesión de pequeñas decisiones; después el barro, de un frío que se adivina; después las tablas, sueltas. Cada pie, notas, tiene ya su opinión: el izquierdo busca el borde, el derecho se ancla al talón.",
     "No apetece. Tampoco es lo contrario."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Quitarte las botas y pisar",
      "to": "p2_03b1",
      "no": {
       "criterio": 2
      }
     },
     {
      "l": "Mirar el suelo antes de quitarte nada",
      "to": "p2_03b2",
      "si": {
       "criterio": 2
      }
     }
    ]
   },
   "p2_03b1": {
    "t": "La calle, sin mirar",
    "txt": [
     "Te quitas las botas y pisas. La grava obliga a ir despacio; el barro sube frío por el empeine, como si tuviera ganas de seguir. A los veinte pasos pisas algo que no es ni una cosa ni la otra. Un frío en el arco del pie, limpio y breve, y luego el calor. Te sientas en una tabla. En el arco, un corte de dos dedos de largo, poco hondo, que sangra más de lo que merece.",
     "Lin se agacha, lo mira sin prisa, y moja un trapo en el cubo de agua que tiene colgado.",
     "—Cristales —dice—. La gente rompe cosas y las deja. Pasa una vez al mes. Se aprende a mirar antes de pisar, que es lo mismo que decir que se aprende después.",
     "Te lo venda. Aprietas los dientes y notas que el dolor es pequeño y que, aun así, la mandíbula lo ha aprovechado para apretar más. Hoy no se camina. Teo se queda contigo y no apunta nada, o eso parece."
    ],
    "tam": "S",
    "e": {
     "raiz": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p2_03"
     }
    ]
   },
   "p2_03b2": {
    "t": "La calle, mirando",
    "txt": [
     "Antes de quitarte las botas te agachas y miras. Con la linterna de Lin, que no pregunta por qué, el suelo se vuelve otra cosa: en un par de sitios, entre el barro, hay destellos pequeños. Un cristal verde, de botella. Otro, más fino, casi invisible, de lado.",
     "—Esos —dices.",
     "—Esos —confirma Lin, y los aparta con la punta del cepillo a un montón, sin añadir nada.",
     "Pisas después. Cuarenta pasos de grava que, esta vez, son de verdad cuarenta, uno a uno, el peso yendo del talón al borde externo y de ahí a los dedos. No te han obligado a mirar; has mirado porque la pregunta de Lin del primer día, quién lo ha comprobado, también se aplica a un suelo. Teo, al final, se ha parado junto al montón de cristales y lo mira como se mira a un compañero de trabajo."
    ],
    "tam": "S",
    "e": {
     "raiz": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p2_03"
     }
    ],
    "pausa": {
     "t": "Pies descalzos en suelo seguro",
     "min": 5,
     "txt": "Solo sobre suelo que has mirado antes: hierba, tierra, madera, el suelo de casa. Pasos lentos, notando cada apoyo. Si hay algo cortante o te duele, para y ponte el calzado."
    }
   },
   "p2_03c": {
    "t": "El pliegue",
    "txt": [
     "Berta dice que esto no se lo enseña a cualquiera, y se lo enseña a todo el mundo. Es lo único de la Galería que lleva nombre propio y es el más tonto.",
     "—Se llama el pliegue. —Se pone en medio de la cocina con el delantal lleno de harina y los brazos en jarras—. Aquí. En la ingle. Donde se te junta la pierna con la barriga. Todo el mundo dobla desde la cintura, que es de donde no se dobla, y luego se queja de la espalda.",
     "Te lo enseña. Pies abiertos. Rodillas sueltas. La pelvis hacia atrás, como si fueras a sentarte en una silla muy lejana, y el tronco inclinándose hacia delante sin que se encorve la espalda. Es incómodo en cuanto lo haces de verdad. Es ridículo en cuanto lo ve alguien.",
     "Teo lo ve. Se queda de pie con la libreta, mirando cómo os dobláis Berta y tú, ella con soltura y tú con el culo mal colocado, y empieza a reírse. Una risa de nariz, que se le escapa antes de que pueda controlarla, y que no suena a nada que él tuviera preparado.",
     "—Perdona —dice—. Es que... —Y no puede seguir.",
     "Te ríes tú también. Hace meses que no te ríes así, y te sorprende ver que la risa pasa por el cuerpo antes que por la cabeza: sale del diafragma, rebota en las costillas, te sube por la garganta. Por un segundo, el nudo debajo del esternón se mueve de sitio.",
     "—Ahora tú —le dice Berta a Teo.",
     "—Yo observo.",
     "—Tú doblas, o no comes lentejas.",
     "Teo deja la libreta sobre la mesa. Se dobla. Es peor que tú."
    ],
    "tam": "M",
    "e": {
     "atencion": 1
    },
    "m": {
     "teo": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p2_03"
     }
    ],
    "pausa": {
     "t": "El pliegue",
     "min": 3,
     "txt": "De pie, pies a la anchura de la cadera, rodillas flojas. Dobla desde la ingle, no desde la cintura, con la espalda larga y solo hasta donde no tire. Sube despacio. Si notas dolor en la espalda o mareo, para."
    }
   },
   "p2_03d": {
    "t": "La hoja de las señales",
    "txt": [
     "En una de las paredes de la Galería principal hay una hoja pegada con cera. Lleva ahí tanto tiempo que la cera ha amarilleado hasta cubrir parte del texto. Hay quien la lee al pasar y quien nunca la ha visto. Debajo, de pie, una mujer pequeña y de manos grandes arregla una raíz que se ha movido.",
     "—Léela —dice, sin girarse—. Entera. No es larga.",
     {
      "q": [
       "**Cuatro señales**",
       "*Escrito en las Galerías por las que se fueron de una escuela y volvieron. Pegado el tercer invierno, firmado.*",
       "",
       "**1.** No se puede preguntar. Quien pregunta «es que no está dentro».",
       "**2.** Se te aparta de la gente que te quiere, por tu bien: «lo que te distrae te ata».",
       "**3.** Cuando no funciona, la culpa es tuya. Nunca del método.",
       "**4.** Lo importante es secreto, y solo quien se queda lo sabrá.",
       "",
       "*Con una sola basta para parar. Con dos, mejor irse. Si has llegado a las cuatro, ya estaba hecho: culpa de quien lo hizo bien.*",
       "— T. y las otras."
      ]
     },
     "—¿Quién es T.? —preguntas.",
     "—Yo —dice la mujer. Se vuelve; tiene una cara cuadrada y sin prisa—. Tomasa. Estuve cuatro años dentro de una de esas. Me dijeron que no escribiera a mi hermana hasta terminar, y terminé a los cuatro años y mi hermana ya no estaba.",
     "No lo dice con rabia ni con pena. Lo dice como cuenta alguien que ha dejado de recordarlo con el estómago.",
     "—No era mala gente —añade—. Había alguien que me quería bien, y lo que me quería, bien, era que no hiciera caso a nadie más.",
     "Hay un silencio en el que se oye una gota en algún sitio de las Galerías.",
     "—¿Y cómo se sabe? —preguntas—. Si es desde dentro.",
     "—No se sabe. Se huele. —Se encoge de hombros—. Si te encuentras explicando a tus amigos que ya no puedes quedar, y el motivo es una frase de otra persona, hay que mirar. Eso no está en la hoja. Lo he añadido ahora.",
     "Vuelve a su raíz. Te quedas leyendo otra vez la primera señal."
    ],
    "tam": "L",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p2_03"
     }
    ]
   },
   "p2_04": {
    "t": "El hombre, sin brillo",
    "txt": [
     "Lo ves por primera vez en el pasillo de las lámparas. Lleva una chaqueta gris. Una chaqueta normal, de lana, un poco gastada en los codos, sin un solo reflejo. Si no fuera por la sonrisa, no lo reconocerías.",
     "—Perdona —dice, bajando la voz para que no lo oiga nadie más—. Me alegro de que hayas bajado. Es peor de lo que parece, aquí abajo. La gente se aprovecha de los que llegan. Se cuentan cosas. Hay quien lleva años cobrando por lo que dice que es gratis. A mí me han pasado cosas. —Se toca el pecho, a la altura de una cicatriz que no se ve—. Y no quiero que te pasen a ti.",
     "Los pasos de alguien cruzan al fondo. El hombre baja todavía más la voz.",
     "—Yo te puedo proteger. Con una condición, y es poca cosa. Solo necesito saber lo que haces y con quién hablas. Cada día. Es una cuestión de confianza. Tú me lo cuentas y yo te cuido.",
     "No ha dicho en ninguna parte qué puede salir mal, y vuelves a notar que no lo ha dicho, porque otra vez tiene la voz del que ha ensayado. La diferencia es que ahora no te ofrece nada que pueda doler. Solo te ofrece cuidado, que es lo único que pesa de verdad, y llevas semanas sin que nadie lo haga.",
     "Las manos, las dos, están cerradas. Los pies, en cambio, se han girado un poco hacia el lado por donde él se iría: hacia la escalera, hacia arriba, hacia la salida.",
     "—Es lo mejor para ti —dice—. Te lo digo yo, que lo he pasado."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguirle",
      "to": "p2_04a",
      "m": {
       "atajo": 1
      }
     },
     {
      "l": "Preguntarle de dónde viene",
      "to": "p2_04b",
      "e": {
       "criterio": 1
      }
     },
     {
      "l": "Contárselo a Lin",
      "to": "p2_04c",
      "m": {
       "lin": 1
      }
     }
    ]
   },
   "p2_04a": {
    "t": "Seguirle",
    "txt": [
     "Durante unos días le cuentas lo que haces. Es fácil. Él pregunta con interés, anota en la cabeza, devuelve lo que dices con una frase mejor que la tuya. «Con quién has hablado hoy.» «¿Y eso te ha sentado bien?» «Yo no me fiaría de ella.»",
     "Para tener algo que contarle hablas menos con los demás. Cenas tarde con él, en el pasillo de las lámparas, un pan que trae él. Berta sigue poniendo tu cuenco en su sitio y cada noche se enfría. A la cuarta, entre dos cucharas, hay un hueco de madera donde estaba. Berta no te mira. Remueve el caldero, y tú te quedas en la puerta con el estómago de pronto muy pequeño.",
     "El quinto día Lin te pregunta cómo vas, sin dejar de pelar un tubérculo.",
     "—Bien.",
     "—¿Y ayer a las seis, dónde estabas?",
     "—Por ahí.",
     "Es una palabra pequeña. La has dicho muy deprisa, con una voz que habías usado otras veces, en otro sitio, con otra gente. Lin dice «vale» y sigue pelando. El cuchillo no cambia de ritmo."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p2_05"
     }
    ]
   },
   "p2_04b": {
    "t": "De dónde viene",
    "txt": [
     "—¿De dónde vienes? —preguntas—. Antes de aquí.",
     "—De muchos sitios.",
     "—¿De dónde?",
     "La sonrisa no se mueve, pero algo dentro de ella pestañea. Dice un nombre de lugar, y lo dice demasiado rápido, y no lo repites. Lo ha cambiado a mitad, el nombre; es lo que hace quien miente delante de alguien que conoce el sitio.",
     "—Gracias por el cuidado —dices—. Ya me apaño.",
     "—Cuando quieras.",
     "No te sigue. Se queda en el pasillo de las lámparas, quieto, con las manos juntas por delante, y cuando miras atrás ya no está."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p2_05"
     }
    ]
   },
   "p2_04c": {
    "t": "Contárselo a Lin",
    "txt": [
     "Se lo cuentas a Lin en la cocina, entre dos cacerolas. No levanta la vista. Cuando terminas, deja el cucharón con cuidado.",
     "—¿Dónde está?",
     "—Se ha ido.",
     "—Siempre se ha ido. —Se limpia las manos en el delantal—. Gracias por decírmelo. Lo apunto. No en la libreta de Teo: aquí. —Se toca la sien, y por un segundo parece mucho más vieja—. Es lo que hacen. Preguntan qué haces y con quién hablas. Tú se lo has dicho a alguien que no ha ido a quitártelo. Eso ya es muchísimo."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p2_05"
     }
    ]
   },
   "p2_05": {
    "t": "El maestro que no deja preguntar",
    "txt": [
     "Llega un día de humedad, de los que bajan por las paredes en hilos. Llega con tres seguidores detrás, todos con la misma manera de caminar, el peso en los talones, la mirada a media altura.",
     "Se llama a sí mismo el Maestro, con mayúscula, y no se le ha oído decir otro nombre. Es un hombre alto, de sesenta años quizá, con la cara afeitada y una voz lenta y cálida, como un chocolate que se enfría. Ha traído algo que en las Galerías no hay: un método. Números. Cuadros. Una pizarra pequeña en la que va apuntando con tiza el número de respiraciones de cada seguidor en cada sesión, el estado de ánimo del uno al diez, el tiempo de cada práctica, la suma. Todo es medible. Todo se corrige.",
     "Se instala en la sala grande. Pone una hora: tres de la tarde. «Quien llegue a las tres, entra; quien no, no.» No dice qué se hace. Dice que se sabrá dentro.",
     "Teo no se lo cree. Lo dice. En la cena de la primera noche, con la libreta abierta sobre la mesa, le pregunta a uno de los seguidores qué estudios respaldan lo que hacen. El seguidor sonríe, mueve la cabeza con simpatía y responde: «Es que si preguntas así, es que todavía no estás dentro».",
     "Teo lo anota. Pone *señal 1* y lo subraya. En una pared de las Galerías hay una hoja con cuatro señales para reconocer a quien aísla; la primera es que no se puede preguntar.",
     "Al día siguiente, a las tres, Teo entra.",
     "No lo notas hasta que ves la libreta cerrada y la pizarra de tiza con su nombre escrito en una columna, un número al lado. Lo hace con ganas. Se le ve en los hombros, que han dejado de estar a la defensiva. El Maestro le pregunta algo bajo, y Teo contesta con una sinceridad que no le conocías, y el Maestro asiente, y le pone la mano en la nuca con cuidado. Teo cierra los ojos.",
     "Y lo entiendes aunque nadie te lo cuente. Teo, que lleva toda su vida pidiendo pruebas, ha encontrado a alguien que le da cifras. Cifras con las que se puede vivir. Un 7 hoy. Un 8 mañana. Después de tantos años de dudar de todo, alguien le ha dado un número que sube.",
     "No es tonto. Es una persona que lleva mucho tiempo con hambre.",
     "Por la noche, al apagarse las lámparas, oyes en un pasillo la voz del Maestro:",
     "—Lo que te distrae te ata.",
     "Una frase. Seis palabras. Ya la has oído: la dijo Lin una noche en la cabaña, con la cuchara a medio camino, y nadie le dio importancia. Tienes la mandíbula apretada y no sabes por qué."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Decirle a Teo lo que has visto",
      "to": "p2_05a",
      "si": {
       "criterio": 2
      }
     },
     {
      "l": "Verlo desde lejos",
      "to": "p2_05b",
      "no": {
       "criterio": 2
      }
     }
    ]
   },
   "p2_05a": {
    "t": "Lo que has visto",
    "txt": [
     "—Teo.",
     "—Ahora no.",
     "—Escribiste *señal 1*. Y la subrayaste.",
     "Teo cierra la libreta. Aprieta los labios. Una verdad le ha llegado en el peor momento, y se le nota.",
     "—Lo sé —dice—. Lo sé. Pero mira, estoy mejor. Duermo. Hay un sitio donde ir a las tres. No necesito que me expliques lo que ya sé. —Te toca el codo, rápido, y aparta la mano—. No te enfades. De verdad que lo he mirado.",
     "Lo que has visto no cambia nada. Se queda ahí, entre los dos, en medio del pasillo."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p2_06"
     }
    ]
   },
   "p2_05b": {
    "t": "Desde lejos",
    "txt": [
     "Lo ves desde la puerta de la cocina. Teo entre los otros, de espaldas, con las manos en las rodillas. Sin libreta. Hace una pregunta y el maestro sonríe y no la contesta, y Teo sonríe también, aliviado de que no se la haya contestado. Algo en ese alivio te inquieta, pero no sabrías decir qué.",
     "Te quedas un rato de pie, sin entrar. Vuelve a ti una sensación conocida: la de mirar algo que se mueve y no saber qué es lo que falla."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p2_06"
     }
    ]
   },
   "p2_06": {
    "t": "Teo se va",
    "txt": [
     "Se va un jueves. Nadie lo detiene.",
     "El Maestro sube por la escalera de raíces con sus tres seguidores y con Teo, que lleva la mochila a la espalda y una cara limpia, de ya decidido. Se despide en la cocina de Berta, que le da un trozo de pan envuelto en un paño sin decir nada, y se despide de Tomasa, la mujer que cuida las raíces, que no levanta la cabeza de la raíz. Se despide de Lin, que está de pie con el cepillo y que le dice:",
     "—Si vuelves, hay sopa.",
     "—Estoy bien, Lin.",
     "—Lo sé. Si vuelves, hay sopa.",
     "A ti te encuentra en el pasillo de las lámparas. Se quita el reloj de la muñeca y te lo pone en la mano. La correa está tibia.",
     "—Ahí no se pueden llevar —dice—. Dicen que el tiempo es de los distraídos.",
     "—Teo.",
     "—Cuarenta segundos —dice. Y se encoge de hombros, y sonríe con una sonrisa que no es la suya, más ancha y más dócil. Hace un gesto con la mano, tardío, un adiós que parece más un saludo—. Cuídamelo.",
     "Se va. Su libreta, la azul y curvada, queda abierta sobre la mesa de la sala larga. Hay una página escrita. La reconoces, es suya, letra pequeña y apretada: *señal 1, señal 2, señal 3*, y debajo, sin tachar, *pero me siento bien*.",
     "El reloj te pesa en la mano. Lo cierras en el puño. En la oreja te queda la respiración de Lin, que no sabes si te acompaña o te espera.",
     "Nadie sube detrás. Lo que baja es el eco de los pasos, los suyos y de los otros, por las paredes, hasta que no queda nada."
    ],
    "tam": "M",
    "m": {
     "teo": -1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p2_07"
     }
    ]
   },
   "p2_07": {
    "t": "La mesa de la cocina",
    "txt": [
     "Esa noche te quedas con el reloj en la mano hasta que la correa se enfría. No sabes dónde dejarlo. Al final lo pones en el bolsillo del teléfono, junto al papel de las tres preguntas, y los tres objetos se aprietan entre sí como parientes en un entierro.",
     "Lin está sentada a la mesa de la cocina de Berta, que ya ha apagado las lámparas y se ha ido. Tiene una sola lámpara de aceite delante, y las manos abiertas encima de la mesa, vacías. No barre. Te das cuenta de que nunca la habías visto sin hacer algo con las manos.",
     "—Siéntate —dice—. O no. Pero aquí.",
     "Te sientas. Hay un silencio largo en que se oye el agua en la pared.",
     "—Esa frase —dice por fin— la dijo el Maestro. «Lo que te distrae te ata.»",
     "—Sí.",
     "—La he dicho yo. —No te mira—. Exactamente así. Con esas palabras. Yo la inventé, o la oí y la hice mía, ya ni sé, hace cuarenta años. La dije muchas veces.",
     "Mueve un dedo sobre la mesa, trazando una línea que no existe.",
     "—Tenía tu edad. Un chico. No te digo cómo se llamaba, porque no sé si hoy se llama así. Llegó al Claro con la cara que traen todos: la mandíbula, el pecho alto, un montón de cosas a las que contestaba sin contestar. Y yo era joven y tenía un método. Me lo habían enseñado, y a mí me había salvado. Una respiración rápida, honda, de rondas, que a mí me había quitado un peso de encima el primer día. Lo había comprobado yo. En mi cuerpo, una sola vez, pero yo.",
     "Se detiene. Una piedrecita se le cae del bolsillo y rueda por el suelo hasta debajo de tu silla. Lin no se agacha. Es la primera vez que no recoge una.",
     "—Se la enseñé. Él se puso peor, pero se puso peor y parecía mejor, ¿sabes? Mareos, manos dormidas, ojos brillantes. Yo le decía: es la señal. Y él quería creerme. Y para que no se distrajera de lo que le estaba haciendo bien, le dije que dejara de escribir a su madre hasta que terminara. Y a un amigo. Y a... bueno. A todos. «Lo que te distrae te ata.»",
     "—¿Y?",
     "—Se fue. Cuando terminó, o cuando creyó que terminaba, se fue con lo que le había enseñado en el bolsillo. Y yo me quedé con el Claro. —Por primera vez te mira, y tiene los ojos secos y rojos—. Cuarenta años, y lo único que he hecho distinto es barrer. Barrer, mira. Hay penitencias menos útiles.",
     "—No eras tú. Eras...",
     "—No me consueles, que lo hago mal. —Pero lo dice sin aspereza—. Esa gente que lo hace, los que aíslan, no sabe que lo hace. Se cree la única que te quiere bien. Yo lo creí. Y lo peor es que lo fui, a ratos. Me importaba de verdad. Eso lo hace imposible de ver desde dentro.",
     "Aprietas el reloj en el bolsillo. Sin pensarlo, tus pies han rodeado las patas de la silla y empujan contra el suelo, hacia la puerta, hacia las escaleras, hacia arriba, lejos de esta cocina donde alguien acaba de decirte que la persona que te ha enseñado a respirar se equivocó gravemente. Los pies quieren irse. Las manos también: aprietan los bordes del asiento. Es el cuerpo diciendo, con toda claridad: *aquí no*.",
     "—Si quieres irte —dice Lin— te lo voy a entender. Y si te quedas, no te voy a pedir nada. Esta noche no hay piedra. Lo que te he dicho no va con color. Es lo que hay."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Quedarte",
      "to": "p2_08",
      "m": {
       "lin": 1
      }
     },
     {
      "l": "Irte",
      "to": "p2_07b",
      "m": {
       "lin": -1
      }
     }
    ]
   },
   "p2_07b": {
    "t": "La escalera, otra vez",
    "txt": [
     "Subes. Los pies te llevan solos, uno, otro, uno, y cuando llegas al tercer tramo de la escalera de raíces tienes las dos manos agarradas a la misma raíz y no sabes cuándo la has cogido.",
     "Arriba hay noche, o lo que aquí cuenta como noche, y un aire fresco que baja desde el Claro. Si quisieras podrías llegar hasta el tronco. Podrías sentarte con la espalda contra la corteza y escuchar el árbol, que respira cada cuarenta segundos aunque nadie lo cuente.",
     "No sigues. Te quedas en medio de la escalera, a media altura, con el reloj de Teo apretado en el bolsillo. Pasa un rato largo en el que lo único que sientes es el cuerpo: las rodillas, que tiemblan; las manos, que sudan; la boca del estómago, cerrada.",
     "Es el cuerpo el que te baja. No tú. Lo notas porque no has decidido nada, y de repente el pie derecho está en el peldaño de abajo, y el izquierdo, y luego los dos.",
     "Lin sigue en la mesa. Tiene la piedrecita en la palma de la mano, la que se le cayó. Te ha esperado sin dejar de mirar el aceite, y cuando llegas no dice nada de que te hayas ido.",
     "—No vale la pena que te lo explique otra vez —dice—. Si has vuelto, lo has oído."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Volver con ella",
      "to": "p2_08"
     }
    ]
   },
   "p2_08": {
    "t": "Una raíz blanca",
    "txt": [
     "A la mañana siguiente, en un hueco entre dos tablas, sale del suelo algo blanco. Fino, un hilo de coser. Va hacia abajo, que es el único sitio que no se ha mirado.",
     "Tomasa lo ve primero y no dice nada. Lo cubre con un puñado de tierra húmeda y le pone una piedra plana al lado, para que se vea dónde está."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Abrir el cuaderno de la parte",
      "to": "p2_cuaderno",
      "main": 1
     }
    ]
   },
   "p2_cuaderno": {
    "t": "Cuaderno de la parte II",
    "txt": [
     {
      "q": [
       "**Cuaderno · Parte II · Las Galerías**",
       "",
       "**Verde.** Las señales de un maestro que aísla las conoce quien las ha vivido: no deja preguntar; te aparta de quien te quiere; la culpa siempre es tuya; lo importante es secreto. *Firmado en la hoja de las Galerías por Tomasa y otras.* Con una basta para parar.",
       "",
       "**Amarilla.** Las ocho piezas lentas, al setenta por ciento y sin dolor, suelen dar sensación de peso y de apoyo. Hay respaldo en estudios pequeños. Una sola pieza hecha con atención vale más que ocho hechas sin ella: lo dijo el que las enseña.",
       "",
       "**Roja.** Que sentirte mejor con un grupo demuestre que el grupo es bueno.",
       "",
       "**Negra.** Cualquier práctica que te pida cortar con la gente que te quiere para «no distraerte». No se ofrece como ejercicio de ningún tipo.",
       "",
       "**Lo que dijo Lin y no lleva color:** que se equivocó, y cómo.",
       "",
       "*Pausas de esta parte, todas opcionales:* una pieza lenta de las ocho · pies descalzos solo por suelo que se ha mirado antes · el pliegue de cadera.",
       "",
       "Esto es una historia de estudio, no consejo médico. Si algo en ti duele de verdad, habla con alguien de confianza o con un profesional. En España: 112 y 024."
      ]
     }
    ],
    "tam": "S",
    "fin": true,
    "ch": [
     {
      "l": "Pasar a la parte siguiente",
      "to": "p3_01",
      "main": 1
     }
    ]
   }
  }
 },
 {
  "id": "p3",
  "titulo": "III · El tronco y los ríos",
  "lugar": "El Tronco",
  "inicio": "p3_01",
  "estado": "escrita",
  "escenas": {
   "p3_01": {
    "t": "Subir por la corteza",
    "txt": [
     "Se sale de las Galerías por otra escalera, más corta y más empinada, que acaba en una trampilla de madera hinchada por la humedad. Lin empuja con el hombro. Entra la luz y hace daño en los ojos, después de tanto aceite.",
     "Estáis en el tronco, a su altura media. No en el Claro: más alto, mucho más. Abajo, si te asomas, el suelo es una mancha verdosa y lejana, y el bosque con sus hojas colgadas parece una alfombra que alguien dejó sin terminar. Delante, a la espalda y por todos lados, corteza. Una pared gris y rugosa que sube hasta una niebla que debe de ser lo que hay arriba cuando uno aún no ha llegado.",
     "El camino es una repisa. Un reborde natural, de un metro de ancho, que da la vuelta al tronco en espiral, y en el que alguien, hace tanto tiempo que ya no se sabe quién, fue poniendo pasamanos de cuerda en los tramos peores. Hay que ir despacio. Lin va delante, con la escoba atada a la mochila y la linterna colgada del cinto.",
     "Cada cuarenta segundos la repisa sube un dedo y baja otro. Las cuerdas están atadas con holgura para eso, y los primeros pasos son de marinero. En la corteza hay iniciales talladas: las recientes, a la altura de los ojos; las viejas, más arriba; las más viejas, ya fuera de alcance. Lin dice que los nombres suben un palmo por década y que nunca ha visto subir ninguno. Tampoco se ha quedado a mirar.",
     "—Aquí no hay nada que barrer —dice, aunque nadie ha preguntado—. Lo sé. Es el hábito.",
     "Subes. Notas los muslos a los diez minutos, los gemelos a los veinte, y a la media hora algo distinto: la respiración, que ha bajado sola. Ya no va por el pecho. Cuando te das cuenta, la tienes en la barriga, llena y suave, una respiración que no es la tuya de hace un mes. Es cosa de las piezas que repetiste abajo, o de la subida, o de que no lleva nadie la cuenta. No lo comprobarás.",
     "Hay agua. Lo oyes antes de verla: un sonido de cosa que cae, que baja por el tronco por alguna grieta, como si el árbol, además de respirar, sudara. En algunos tramos hay un hilo que cruza la repisa y que se salta de una zancada. En otros, un chorro del grosor de un brazo, helado, que hay que atravesar con una mano en la cuerda y los zapatos empapados.",
     "No estás pensando; lo sabes porque, de pronto, te asalta un pensamiento, el primero en horas: *Teo habría anotado cuántos escalones*. Lo piensas con una nostalgia seca y exacta.",
     "Miras el reloj de Teo, que ahora llevas tú en la muñeca. No es la hora lo que buscas. Cuentas el segundero y el árbol, que en algún lugar respira, y en cuarenta segundos él y tú volvéis a coincidir, y es una compañía estúpida y pequeña.",
     "Lin se vuelve en un recodo, sin preguntar nada.",
     "—Ya casi."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p3_02"
     }
    ]
   },
   "p3_02": {
    "t": "Seis ríos",
    "txt": [
     "La repisa se ensancha hasta ser un patio. Es una terraza natural en el tronco, tan grande que cabría una iglesia, y por ella, desde arriba, bajan seis ríos.",
     "No son ríos grandes. Son arroyos, cada uno en su propio cauce tallado en la corteza, que cruzan la terraza de lado a lado y se despeñan por el borde. Pero es difícil verlos como arroyos, porque cada uno tiene carácter. Es lo primero que ves: que no se parecen.",
     "El primero baja rápido y casi sin ruido, un hilo plateado y frío que nunca parece estar donde lo viste hace un instante. El segundo es rojizo, de barro, y hace espuma y chasquea, y despide un vapor tibio que huele a hierro. El tercero salta; es el más ruidoso, brilla, hace burbujas, y cada tanto, sin motivo, salpica hacia arriba. El cuarto se enreda: da vueltas sobre sí mismo, forma remolinos pequeños, y la misma agua parece volver a pasar. El quinto es lento, ancho, de un gris liso, con un olor a lluvia de hace mucho. Y el sexto está al fondo, más allá de los otros, y no lo miras bien: es verde oscuro, sin espuma, tan quieto que parece una cosa pintada.",
     "Cada cuarenta segundos los cinco primeros se arrugan a la vez, un temblor de lado a lado que los despeina y los devuelve a su cauce. El sexto no se arruga.",
     "Una barca vieja, atada con una cuerda a un poste, cabecea en el cauce del cuarto. Sobre una roca cercana hay un tablón clavado, con un mapa grabado a cuchillo. Seis ríos. Seis nombres. Debajo de cada uno, una palabra más pequeña y una estación.",
     "—Los ríos tienen nombres —dice Lin—. Y cada nombre se le pone a algo que se siente. Pero los nombres los puso gente. No el árbol.",
     "—¿Se puede cruzar cualquiera?",
     "—Se puede cruzar casi cualquiera. —Lin entrecierra los ojos mirando el último, el verde—. Casi. Elige por cuál empezar. A ti te toca saber cuál se te acerca más.",
     "Es una pregunta que no sabes cómo contestar. Pero al mirar los cauces, el cuerpo hace algo: hay uno al que los ojos vuelven solos, uno al que los pies, que tienen su propia opinión, se van acercando por su cuenta. Y hay otro, el de la derecha, hacia el que los hombros se encogen, y no sabes por qué.",
     "El sexto río, el verde, no te lo ofrecen. Tampoco lo has pedido."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Cruzar el del miedo",
      "to": "p3_02m"
     },
     {
      "l": "Cruzar el de la ira",
      "to": "p3_02i"
     },
     {
      "l": "Cruzar el de la alegría inquieta",
      "to": "p3_02a"
     },
     {
      "l": "Cruzar el de la preocupación",
      "to": "p3_02p"
     },
     {
      "l": "Cruzar el de la tristeza",
      "to": "p3_02t"
     }
    ]
   },
   "p3_02a": {
    "t": "El de la alegría inquieta",
    "txt": [
     "Es el más agradable, y a mitad del cauce empiezas a desconfiar. Salta, te salpica, te hace reír con una risa corta. Las burbujas te explotan en las rodillas.",
     "Pero no puedes dejar de moverte. Los pies quieren seguir, los ojos se van a otro lado, la lengua quiere decir una cosa más. Hay algo de prisa en esa alegría, algo que no se compra con ninguna risa, y que se parece mucho a no poder parar.",
     "Llegas a la otra orilla con el corazón rápido, riéndote sin ganas de reír. Te sientas. Tardas un rato en volver a tu tamaño."
    ],
    "tam": "S",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver a la terraza",
      "to": "p3_03"
     }
    ]
   },
   "p3_02i": {
    "t": "El de la ira",
    "txt": [
     "Caliente, rojizo, con el vapor pegado al pecho. Al meter el pie, el barro te traga hasta el tobillo y hay que tirar para sacarlo. Chasquea.",
     "Los puños, cerrados sin que los hayas cerrado. El calor sube por el cuello hasta las orejas, y en el centro del pecho hay una presión que no duele, que es concreta, una mano abierta que empuja desde dentro.",
     "Cruzas con los dientes apretados. En la otra orilla, te das cuenta de que has estado discutiendo con alguien en tu cabeza durante todo el cauce, y que no recuerdas con quién."
    ],
    "tam": "S",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver a la terraza",
      "to": "p3_03"
     }
    ]
   },
   "p3_02m": {
    "t": "El del miedo",
    "txt": [
     "Es el más frío y el más fácil de perder de vista. Cruzas por unas piedras mojadas y, a mitad del cauce, el agua te roza los tobillos como una mano que comprueba si todavía estás.",
     "Se te cierra algo bajo las costillas, atrás, a la altura de los riñones. Es un frío estrecho, de funda. Los hombros suben solos, las rodillas se doblan un poco, la mandíbula se queda quieta, sin masticar.",
     "Acabas en la otra orilla antes de enterarte de que has cruzado. No te has caído. Por dentro sigues cruzando."
    ],
    "tam": "S",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver a la terraza",
      "to": "p3_03"
     }
    ]
   },
   "p3_02p": {
    "t": "El de la preocupación",
    "txt": [
     "Se enreda. Pones el pie en una piedra y el agua, al girar, te devuelve la misma imagen que hace un momento: lo que dijiste, lo que no, lo que dirán, lo que viene. Se repite. A la tercera vuelta ya sabes cómo acaba y sigues dándole vueltas.",
     "El cuerpo lo marca en la barriga, a la altura del ombligo, un peso pegajoso. Un peso de comida que no ha entrado.",
     "Cruzas lento. El cauce es fácil; a cada paso piensas en el siguiente y en los cinco que le siguen. Lin, que ha cruzado el suyo con dos zancadas, te espera sin ayudar."
    ],
    "tam": "S",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver a la terraza",
      "to": "p3_03"
     }
    ]
   },
   "p3_02t": {
    "t": "El de la tristeza",
    "txt": [
     "Ancho. Hay que meterse hasta la rodilla, y el agua está tibia de un modo que casi incomoda: no frío, no calor, una temperatura de lo que se ha quedado quieto demasiado tiempo.",
     "Está en el pecho, arriba, en la zona de las clavículas. Una presión como de manta mojada. Respirar cuesta un poco más. Los brazos pesan, la cabeza pesa, los párpados caen. No hay ninguna imagen concreta. Solo ese lugar, bajo la garganta, donde algo se queda sin salir.",
     "Cruzas despacio, y no por prudencia. En mitad del cauce te detienes un momento, sin motivo. El agua te sube un dedo por la pierna."
    ],
    "tam": "S",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver a la terraza",
      "to": "p3_03"
     }
    ]
   },
   "p3_03": {
    "t": "La cuerda de las sábanas",
    "txt": [
     "En la terraza hay más gente de la que pensabas. Una mujer tiende sábanas en una cuerda que cruza los seis cauces por encima, y al pasar sobre el agua cada sábana se oscurece un dedo por abajo, de un color distinto según el río. Dos críos empujan una hoja por el cuarto cauce y la pierden en un remolino; el mayor la rescata, y el pequeño ya ha olvidado que era suya. Un hombre ordena frascos tras un tablón. Otro remienda una red sin un solo pez a la vista.",
     "Lin se deja caer sobre una piedra y se frota las rodillas con las dos manos. Dice que se queda. Que hay una barca, una hoja de plantas, un vaso de agua y un puente, y que vayas por el orden que quieras, o por ninguno."
    ],
    "tam": "S",
    "hub": {
     "min": 2,
     "sale": "p3_04",
     "raices": [
      {
       "id": "rios",
       "l": "La barquera y el mapa",
       "to": "p3_03a"
      },
      {
       "id": "plantas",
       "l": "El tablón de las plantas",
       "to": "p3_03b"
      },
      {
       "id": "sal",
       "l": "Agua y sal",
       "to": "p3_03c"
      },
      {
       "id": "cuerpo",
       "l": "El puente que avisa",
       "to": "p3_03d"
      }
     ]
    }
   },
   "p3_03a": {
    "t": "La barquera y el mapa",
    "txt": [
     "La barca que cabecea en el cuarto cauce tiene dueña, aunque no la hayas visto: una mujer menuda, de espalda ancha, que sale de debajo de la lona con una pértiga y la mira como si fuera un arma que nunca ha usado.",
     "—Soy la que cruza. Si quieres que te cruce, di qué río. Si no, déjame dormir.",
     "No se llama de ninguna manera. Dice que los barqueros no tienen nombre, tienen orilla. Dice que lleva en ese cauce desde antes de que el tablón del mapa fuera tablón, y que su abuela hacía lo mismo, y que a su abuela se lo contó una mujer de otra orilla que ya nadie ha visto.",
     "—Esto —señala el mapa con la pértiga— no lo hice yo. Lo grabaron unos antiguos. Dicen que cada río corresponde a una emoción, a un sitio del cuerpo y a una estación. Miedo, de invierno, va por los riñones. Ira, de primavera, por el hígado. Alegría, de verano, por el corazón. Preocupación, de la estación de en medio, por la barriga. Tristeza, de otoño, por el pecho.",
     "—¿Y es verdad?",
     "La barquera se rasca la nuca.",
     "—Es un mapa. Sirve para no perderse. Si te pasas el día pensando en tu hígado, te has equivocado de río. Los antiguos no estaban hablando de tu hígado; estaban hablando de cómo se nota. A mí me ha servido mucho. A ti, no lo sé.",
     "—Roja —dice Lin, de lejos, sin levantarse—. En lo del hígado. Amarilla en lo de ordenar lo que sientes.",
     "—Eso —dice la barquera—. Lo que ella dice.",
     "—Y si es solo un mapa —preguntas—, ¿por qué me lo enseñas?",
     "—Porque un mapa mal usado te mete en el barro, pero sin mapa te quedas en la orilla. —Escupe al agua, con cierta delicadeza—. Hago esto. Te hago una pregunta tonta. Cuando la respondas, yo te diré si me ha servido.",
     "Se sienta en el borde de la barca y hunde la pértiga en el agua, sin ganas.",
     "—Dime qué sientes. Cansancio no, que el cansancio es lo que queda después.",
     "Tardas. Buscas dentro de la boca, de los hombros, del pecho. «A disgusto», dices al fin, y ella chasquea la lengua: eso es una puerta, y le interesa lo que hay detrás. Se te llena la garganta de algo seco. Y entonces sale solo.",
     "—Vergüenza. En la cara, caliente, y en el estómago un hueco, como el de cuando te llaman por el nombre entero.",
     "—¿Se parece a algún río?",
     "Miras la terraza. Los seis cauces tienen los ojos clavados en ti, o eso parece. No se parece a ninguno. Se parece un poco al de la tristeza, que tiene peso, y un poco al del miedo, que se esconde. Es un afluente que no está en el mapa.",
     "—No —dices.",
     "La barquera sonríe por primera vez.",
     "—Eso quería saber: que a veces el río no está en el mapa. Si me lo llegas a encajar, te habría echado de la barca.",
     "Se mete bajo la lona. Un rato después la oyes murmurar «hígado, hígado», muy bajito, con el tono de quien repasa una lista de la compra, y luego nada."
    ],
    "tam": "L",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p3_03"
     }
    ],
    "pausa": {
     "t": "Nombrar una emoción y dónde está",
     "min": 3,
     "txt": "Elige una emoción que reconozcas ahora mismo. Busca dónde se nota en el cuerpo: tamaño, temperatura, si se mueve. Escríbelo en una línea o dilo en voz baja. No hace falta arreglarlo."
    }
   },
   "p3_03b": {
    "t": "El tablón de las plantas",
    "txt": [
     "El hombre del tablón se llama Rosendo y no le gusta que lo llamen herbolario. Dice que vende hojas, que es distinto. Delante tiene frascos con tapones de corcho y, clavada al tablón con cuatro chinchetas oxidadas, una hoja grande con una columna que ocupa un tercio del ancho.",
     {
      "q": [
       "**Plantas del Tablón · revisado en el tercer invierno de la terraza**",
       "*Lo que se cuenta, no lo que se receta. Firmado: Rosendo.*",
       "",
       "| Planta | Lo que se dice | Piedra | **Precauciones** |",
       "|---|---|---|---|",
       "| Manzanilla | Infusión suave para el estómago y para el rato antes de dormir | Amarilla | Alergias en quien reacciona a otras compuestas (margarita, ambrosía) |",
       "| Valeriana | Se usa para dormir. Respaldo modesto, resultados mixtos | Amarilla | Somnolencia; no con alcohol ni con calmantes; consultar con un profesional |",
       "| Jengibre | Contra las náuseas, caliente | Verde (para náuseas leves) | Con anticoagulantes, consultar |",
       "| Hipérico | Para el ánimo bajo, leve o moderado. Estudios con resultados desiguales; no sustituye un tratamiento | Amarilla | **Interactúa con muchos medicamentos** (antidepresivos, anticonceptivos, anticoagulantes). Pregunta antes. |",
       "| «La que cura todo» | Lo que dice el que la vende | Negra | Todas |",
       "",
       "*Si tomas medicación, pregunta a un profesional antes de cualquier planta. Lo que aquí se cuenta no sustituye eso.*"
      ]
     },
     "—La columna de la derecha es la más importante —dice Rosendo—, y la gente solo lee la de la izquierda. Se llama «precauciones» y tiene que estar a la vista siempre. Si no está a la vista, la planta que vendo es otra.",
     "—¿Y si no tengo medicación?",
     "—Entonces la planta es lo que es: un poco de agua caliente con algo dentro. —Se frota el pulgar con el índice, contando monedas que no hay—. Me gusta. Pero me gusta lo que hay, no lo que prometen. Tuve una vez a una señora que quería la valeriana para el duelo. Se lo dije: «la valeriana te hará dormir, el duelo seguirá ahí cuando te despiertes».",
     "Se acaricia un frasco.",
     "—No voy a ofrecerte nada para probar. No es mi sitio. Pero la hoja es tuya, puedes mirarla cuanto quieras.",
     "Miras la columna de la derecha. La repasas con el dedo, línea a línea. Al leer *hipérico*, algo se te mueve en la memoria, una voz que decía «tómate algo, anda, y para un rato», y no sigues tirando del hilo."
    ],
    "tam": "M",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p3_03"
     }
    ]
   },
   "p3_03c": {
    "t": "Agua y sal",
    "txt": [
     "A media tarde te mareas un poco. Sin motivo. Un zumbido, una luz con manchas, el pulso en la sien.",
     "Lin no pregunta. Te pone en la mano un vaso de agua y media galleta salada, tan dura que cruje antes de morderla.",
     "—Antes de ponerle nombre a nada —dice—, bebe y come algo. Muchas veces es eso. La mitad de lo que llamamos angustia es hambre con prisa.",
     "Es lo más corriente que has oído en dos semanas. Te lo bebes. Te la comes. A los diez minutos el zumbido se ha ido y lo que queda es una persona sentada en el suelo, cansada de un modo normal."
    ],
    "tam": "S",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p3_03"
     }
    ]
   },
   "p3_03d": {
    "t": "El puente que avisa",
    "txt": [
     "Para pasar de la terraza a la repisa siguiente hay dos puentes. Los dos son de cuerda y tablas, y se cruzan sobre un hueco de la corteza al que no le ves el fondo. Uno está a la izquierda, junto a la mujer que tiende ropa. El otro, a la derecha, junto al hombre de la red. Los dos parecen igual de viejos.",
     "Te acercas al de la izquierda y pones el pie en la primera tabla. Antes de mover el otro, el estómago se te cierra. Es un gesto breve y brusco, de mano que se cierra. Retiras el pie. Todavía no has pensado nada.",
     "No te mueves. Sientes el corazón, que ha ganado velocidad sin decirte nada. Ninguna razón: la tabla parece firme, la cuerda no cruje.",
     "—Eso —dice una voz.",
     "Una anciana pequeña está sentada en el suelo, junto al poste del puente, tejiendo una cuerda. No la habías visto. Tiene las manos como raíces de jengibre.",
     "—Yo no he dicho nada. —No levanta la vista de la cuerda—. El estómago se entera antes. Lo miden con aparatos, dicen, y sale lo mismo. Avisa. No siempre bien.",
     "—¿Es mejor el de la derecha?",
     "—Prueba.",
     "Cruzas al de la derecha. El estómago no dice nada. Los pies sí: se asientan, las rodillas se aflojan, el corazón baja. Una calma limpia. Cruzas hasta la mitad sin pensar.",
     "En la mitad, una tabla se mueve.",
     "No se rompe. Se desplaza, un palmo, con un chasquido de madera cansada. El pie se te va a un hueco. Te agarras a la cuerda con las dos manos y el pulso, de golpe, vuelve a las sienes. La tabla se ha quedado suelta. No habría aguantado un peso entero.",
     "Recuperas el equilibrio. Vuelves a la terraza por la misma tabla, esta vez mirando antes de cada paso. La anciana ha dejado de tejer.",
     "—Ahí lo tienes —dice—. El de la izquierda, tampoco era bueno. Seguramente le falta una tabla que no se ve. Y el de la derecha, que te daba calma, tenía una tabla suelta. Lo que sentías era verdad, pero no lo sabía todo.",
     "—Entonces ¿para qué me sirve?",
     "—Para mirar. —Retoma la cuerda—. El cuerpo avisa, y vale la pena escucharlo. Pero sentirte en calma no prueba que estés bien, ni sentirte mal que algo esté mal. Es un dato. Se pone en la balanza con los demás.",
     "Mira el puente por un momento.",
     "—A mí me falló una vez. Firmé una cosa con el pulso de una piedra; me acuerdo de que el lápiz no se movió. Tardé años en salir de ella.",
     "Te sientas junto a ella. No dices nada, y la anciana, para variar, tampoco. Después de un rato, los dos puentes dejan de ser iguales."
    ],
    "tam": "L",
    "e": {
     "atencion": 1,
     "criterio": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p3_03"
     }
    ]
   },
   "p3_04": {
    "t": "El vendedor de agua",
    "txt": [
     "Al caer la tarde, en un rincón de la terraza donde ayer no había nada, hay un puesto. Un carro con toldo, unas botellas alineadas, y un hombre con delantal de cuero que habla con una voz que ya conoces.",
     "La chaqueta de hoy es de camarero. Blanca, sin una arruga, con botones dorados. El pelo, peinado. Sonríe, claro, pero la sonrisa ha cambiado de altura: ya no te la dirige a ti sino a todos a la vez.",
     "—¡Agua del Río de Todo! —dice—. El que cura lo que ningún otro cura. Un solo sorbo, y el miedo se va; el segundo, y la ira; el tercero, y la pena. Embotellada en origen, sin pasar por los otros cauces. Sin aditivos. Con garantía.",
     "Hay gente alrededor. Dos mujeres miran las botellas con una atención casi dolorosa. El hombre de la red ha dejado la red. Una botella cuesta una promesa: la de volver mañana y contar cómo ha ido.",
     "—A ti, que llevas más tiempo cargando que los demás —te dice, y no sabes cómo sabe lo que sabe—, te hago el mejor precio. Una botella. Y la tercera, gratis.",
     "Lin está al borde de la terraza, con la escoba atada a la mochila y la linterna en la mano. Lo ha visto. Se ha quedado quieta como un animal que oye un ruido conocido. Tiene los nudillos blancos sobre el asa. Baja la linterna hasta que el cono de luz le cae en los pies y la cara queda en sombra.",
     "El hombre la ha visto también. Lo sabes porque, durante un segundo, la sonrisa se le olvida. Después la recupera, más ancha, y sigue hablando. Y tú no sabes por qué los dos hacen como si no se conocieran."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Comprar",
      "to": "p3_04a",
      "m": {
       "atajo": 1
      }
     },
     {
      "l": "Preguntarle de qué río es",
      "to": "p3_04b",
      "e": {
       "criterio": 1
      }
     },
     {
      "l": "Probar un sorbo y escupirlo",
      "to": "p3_04c",
      "e": {
       "atencion": 1
      }
     }
    ]
   },
   "p3_04a": {
    "t": "Comprar",
    "txt": [
     "La botella es fría, de un verde bonito. La abres con el pulgar. Le pagas con la bolsa de galletas saladas que Lin te metió en el bolsillo para el camino, y el hombre las cuenta con la punta del dedo, una a una, para que no se rompa ninguna: es lo único que hace con cuidado.",
     "Bebes. Sabe a agua, con algo dulce detrás y una sequedad después, en el paladar. No pasa nada. Ni mejor ni peor, y esa nada, que sería un dato, te sabe a falta.",
     "—Ya lo notarás —dice el hombre—. Tarda. Mañana, otra.",
     "Duermes como no dormías desde hace meses, de golpe, con la boca abierta. Te despierta el sol en la cara, alto, de mediodía. Te falta saliva. Detrás de los ojos hay un martillo pequeño que no para, y lo primero que piensas es en las galletas. Lin ha esperado toda la mañana sentada en una piedra, con la escoba atada a la mochila, sin barrer. No dice nada. Te da agua del cubo.",
     "El miedo está donde estaba. El puesto, cuando miras, sigue ahí, y tú, sin darte cuenta, ya estás pensando en el camino hacia él."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p3_05"
     }
    ]
   },
   "p3_04b": {
    "t": "¿De qué río?",
    "txt": [
     "—¿De qué río es?",
     "—Del de Todo.",
     "—No está en el mapa.",
     "—Está en el mapa que yo uso.",
     "—Enséñamelo.",
     "El hombre mira el tablón de la roca, a veinte pasos, y luego te mira a ti. Sonríe y no saca ningún mapa.",
     "—El tuyo tiene seis —dice—. El mío, siete. El séptimo no se ve; por eso es tan bueno.",
     "Una mujer, a tu lado, deja la botella en el carro. No dice nada. El hombre ni la mira: ya le está hablando a otra."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p3_05"
     }
    ]
   },
   "p3_04c": {
    "t": "Un sorbo",
    "txt": [
     "—Una prueba —dices—. Un sorbo.",
     "Sonríe, encantado. Te sirve en una cucharita de madera. Te lo pones en la boca y esperas, sin tragar, atento a la lengua, al paladar. Hay un sabor: dulce primero, amargo detrás, y algo metálico. Y un picor casi imperceptible en la punta de la lengua, de los que avisan.",
     "Lo escupes en el suelo.",
     "—¿Qué? —dice él, en el primer tono real que le has oído—. ¿Por qué?",
     "—No sabe a agua.",
     "Lin, a lo lejos, deja de apretar el asa."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p3_05"
     }
    ]
   },
   "p3_05": {
    "t": "El río que no cruzas",
    "txt": [
     "Lin no dice nada del hombre. Por la mañana, o lo que te queda de ella, Lin ya va hacia el borde de la terraza como si nada hubiera pasado. Se pone a barrer una repisa que no tiene polvo.",
     "Tú te quedas mirando el sexto río.",
     "Está al fondo, pegado a la pared de la corteza, donde nadie se acerca. Verde oscuro, liso, tan lento que no sabes en qué dirección va. Ni espuma. Ni olor. Es, de todos, el único que no tiene sonido, y se te ocurre que por eso estás oyéndolo. Cuando el árbol respira, los otros cinco se arrugan de lado a lado. Este no. Sigue liso, sin enterarse.",
     "En la roca del mapa, el sexto nombre está tan gastado que hay que acercarse mucho para leerlo, y aun así no te lo dices en voz alta. *Lo que se fue.* Debajo, en letra más pequeña, la palabra *pérdida* y una estación, la última.",
     "Vas hacia él. Con los pies. Sin que te pregunten.",
     "El río te llega a los tobillos y está templado. Un paso más. Es poca profundidad. Se ve el fondo, que es piedra lisa y sedimento y algo que brilla. Un paso. El pie se queda donde está.",
     "No es una piedra. Es otra cosa. Es que, de repente, no sabes qué haces aquí.",
     "El pecho. Es la primera vez que lo sientes así: una puerta que, desde dentro, alguien sostiene con todo su cuerpo para que no se abra. Los brazos, cruzados sin querer. La mandíbula. El estómago, un puño. En el bolsillo, un teléfono muerto que pesa lo que pesaría un teléfono vivo con sesenta y tantas cosas por leer.",
     "Respiras alto. Respiras por la boca. Intentas pasar al otro lado con la pierna izquierda, y la pierna izquierda no va.",
     "—No hace falta —dice Lin, desde la repisa, sin acercarse.",
     "—Es un río.",
     "—Es un río. Y tú estás aquí. Cada cosa tiene su tiempo.",
     "No te empuja. No dice «ánimo», ni «tú puedes», ni nada de las frases que te han dicho otras veces y que no sirven. Hay una distancia entre los dos de unos quince metros, y la mantiene, y desde esa distancia, que no sabrías explicar, te sostiene.",
     "Lo que sientes no está en el mapa. Los antiguos tuvieron palabras para el miedo y la ira y las otras, y ninguna para esta.",
     "No lo piensas más. Lo único que sabes es que no cruzas."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Quedarte en la orilla, mirándolo",
      "to": "p3_05a"
     },
     {
      "l": "Sentarte junto a Lin y contárselo un poco",
      "to": "p3_05b"
     }
    ]
   },
   "p3_05a": {
    "t": "La orilla",
    "txt": [
     "Sales del agua con los pies fríos y te sientas en la orilla. No cruzas. No te dices nada. Miras el río, que mira para otro lado, y la temperatura del cuerpo va bajando como baja una sopa.",
     "Pasa mucho rato. A veces, un pensamiento: *no puedo*. A veces, el siguiente: *sí puedo, pero no hoy*. Por turnos. Sin pelear entre sí.",
     "Te das cuenta de que no estás haciendo nada. Tampoco lo estropeas."
    ],
    "tam": "S",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p3_06"
     }
    ]
   },
   "p3_05b": {
    "t": "Junto a Lin",
    "txt": [
     "Subes a la repisa y te sientas a su lado. Ella sigue barriendo, o hace que barre. Pasados unos minutos, dices:",
     "—Hay alguien.",
     "No dices más. Lin no pregunta nada. Pone el cepillo en el suelo, de pie, apoyado en la roca.",
     "—Vale —dice.",
     "—No sé si puedo contarlo.",
     "—Vale.",
     "Pasa un rato. No es incómodo. Lin se saca una piedrecita del bolsillo y te la da en la mano, caliente. No dice qué color es."
    ],
    "tam": "S",
    "e": {
     "relacion": 1
    },
    "m": {
     "lin": 1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p3_06"
     }
    ]
   },
   "p3_06": {
    "t": "Hojas pequeñas",
    "txt": [
     "A la mañana siguiente hay hojas en la corteza. Pequeñas, del tamaño de la uña del meñique. Ocho, diez, una fila que sube por una grieta hacia donde no se ve. Verdes. Mojadas por el agua que baja.",
     "Las tocas con la yema. Una te deja una mancha fría en el dedo. Lin pasa a tu lado sin parar, y por una vez no lleva escoba."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Abrir el cuaderno de la parte",
      "to": "p3_cuaderno",
      "main": 1
     }
    ]
   },
   "p3_cuaderno": {
    "t": "Cuaderno de la parte III",
    "txt": [
     {
      "q": [
       "**Cuaderno · Parte III · El Tronco y los ríos**",
       "",
       "**Mapa y territorio.** El mapa de los ríos (emoción, parte del cuerpo, estación) es una forma tradicional de ordenar lo que se siente. Sirve como mapa; mal usado, se toma por el cuerpo.",
       "",
       "**Verde.** Beber agua y comer algo antes de darle nombre a un malestar: a menudo es eso.",
       "",
       "**Amarilla.** El cuerpo da señales antes de que pensemos, y esas señales pueden entrar en una decisión. Nombrar con precisión una emoción y dónde se nota suele hacerla menos pesada. Hay respaldo, con estudios pequeños. Algunas infusiones suaves (manzanilla, jengibre) para malestares leves. El hipérico, con resultados desiguales y muchas interacciones: nunca sin preguntar antes.",
       "",
       "**Roja.** Que cada emoción «sea» un órgano concreto. Que una planta, sola, cure el ánimo. **Sentirte en calma no prueba que estés bien; sentirte mal tampoco prueba que algo vaya mal.**",
       "",
       "**Negra.** Una botella «que lo cura todo». Tomar plantas con medicación sin preguntar a un profesional. Quien vende el remedio universal rara vez enumera las precauciones.",
       "",
       "**Sin color:** hay una emoción que no está en el mapa y tiene nombre propio.",
       "",
       "*Pausas de esta parte, opcionales:* nombrar una emoción y dónde está · beber agua y comer algo.",
       "",
       "Esto es una historia de estudio, no consejo médico. Si algo en ti duele de verdad, habla con alguien de confianza o con un profesional. En España: 112 y 024."
      ]
     }
    ],
    "tam": "S",
    "fin": true,
    "ch": [
     {
      "l": "Pasar a la parte siguiente",
      "to": "p4_01",
      "main": 1
     }
    ]
   }
  }
 },
 {
  "id": "p4",
  "titulo": "IV · Las ramas se abren",
  "lugar": "La Copa",
  "inicio": "p4_01",
  "estado": "escrita",
  "escenas": {
   "p4_01": {
    "t": "La subida",
    "txt": [
     "Lo último que se deja atrás es la niebla. Llevas días dentro de ella y no te habías dado cuenta, igual que no se nota el ruido de una nevera hasta que se apaga. Un recodo de la repisa, un tramo de cuerda más empinado que los otros, y de pronto el aire es otro: más ligero, que se te mete en el pecho con prisa y sale despacio.",
     "Sales a la Copa.",
     "No es lo que imaginabas. Esperabas ramas, hojas; aquí arriba el árbol sigue sin hojas. Lo que hay es una meseta, un suelo ancho, ondulado, de corteza y musgo, que cabalga sobre las primeras ramas del tronco, tan gruesas que cada una es un camino. Entre ellas, huecos con viento. Y el viento: es lo primero que te recibe, de lado, con un puñado de frío que te quita el pelo de la frente.",
     "El suelo está marcado. Por toda la corteza, más claras que el gris, hay huellas de hojas: óvalos del tamaño de una mano, miles, con su nervio y su rabito, como si cada hoja del árbol se hubiera apoyado un día y se hubiera ido dejando solo la forma. Cuando el viento pasa por encima de una, suena. Una nota baja, de botella soplada, y cada huella la suya. Andar por la Copa es pisar un teclado sin dedos.",
     "—Esa no —dice Lin, rodeando una huella más oscura que las otras—. Es la que suena a mi madre.",
     "Aquí no hay muros. Se ve el cielo. Tiene un color de casa vieja, un blanco sucio con una luz detrás, y debajo se extiende, enorme y sin bordes, el bosque con sus hojas colgando. Desde arriba parecen un tapiz de cobre. No se mueve ninguna, ni con este viento.",
     "Das tres pasos y el cuerpo se detiene.",
     "No ha sido un mareo. Ha sido una cosa más antigua, un frío en la planta de los pies y en la parte interna de los muslos, una advertencia de animal: *no más*. Te agachas sin pensarlo. Pones las manos en el suelo. Lo que quieres es agarrarte a algo que no se mueva, y el suelo es el único sitio que no se mueve.",
     "—Eso es el vértigo —dice Lin, a tu espalda. Ha subido más despacio que tú y se apoya en la escoba—. El cuerpo se ha dado cuenta de lo lejos que está del suelo, y nadie le había avisado.",
     "—¿Se pasa?",
     "—Se pasa o se aprende a andar con él. No hay otra.",
     "Te quedas a cuatro patas, respirando. Alto, otra vez. Con la boca. El viento te sopla en la nuca. Por detrás, Lin dice algo que no oyes, y por delante tienes un insecto que sube por una brizna de musgo con una calma que ya quisieras.",
     "Te acuerdas de una de las ocho piezas, la de tocar la tierra con las dos manos: bajar sin tirar de la espalda, subir sin hacerlo de golpe. Ya estás abajo. Subes como se sube en ella, rodilla a rodilla, dejando que las manos se queden en el suelo hasta el final. Tardas. Cuando lo consigues, las rodillas ya no son tuyas, pero el cielo sí, de golpe, entero."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p4_02"
     }
    ]
   },
   "p4_02": {
    "t": "Cuatro trapos",
    "txt": [
     "Cuatro caminos salen de la meseta, cada uno por una rama, y al empezar cada uno hay un montón de piedras con un trapo atado. Los trapos no se mueven igual: el del primero cuelga; el del segundo golpea contra las piedras; el del tercero está tieso, apuntando hacia el bosque, y el viento viene de allá. El del cuarto lleva un nudo que alguien ha rehecho muchas veces.",
     "Lin se queda junto al primero. Dice que a los tres primeros puedes ir con ella a diez pasos o sin ella. Al cuarto, no: a ese se va con ella al lado, sentados, sin prisa, y no hay vergüenza en ninguna de las tres cosas."
    ],
    "tam": "S",
    "hub": {
     "min": 2,
     "sale": "p4_03",
     "raices": [
      {
       "id": "atencion",
       "l": "La rama larga",
       "to": "p4_02a"
      },
      {
       "id": "frio",
       "l": "La laguna helada",
       "to": "p4_02b"
      },
      {
       "id": "suenos",
       "l": "Los sueños",
       "to": "p4_02c"
      },
      {
       "id": "quien",
       "l": "¿Quién observa?",
       "to": "p4_02d"
      }
     ]
    }
   },
   "p4_02a": {
    "t": "La rama larga",
    "txt": [
     "La rama larga es un camino de tres metros de ancho que avanza hacia el vacío, a lo largo de una pared de nubes. A mitad de recorrido, una mujer sentada con las piernas cruzadas y una lata de galletas abierta en el regazo. En la lata hay lentejas secas. A su lado, un hueco de la anchura de un cuerpo.",
     "Te sientas en él. Nadie te lo ha dicho.",
     "—Yo empecé contando —dice, sin abrir los ojos. La voz es grave y va a su paso, con un rodeo en cada frase—. Contaba hasta diez y siempre perdía el nueve, que mi hermana, la de la cabra, decía que el nueve es un número con dos caras. Bueno. Cuando te vayas, que te irás, y vuelvas, que volverás, pasas una lenteja de la lata a la mano. Y ya.",
     "Cierras los ojos. El aire sube y baja, y a veces no hace ninguna de las dos cosas. Luego el peso del culo en la rama, el picor detrás de una oreja. Una cuerda que golpea. Un pájaro que no conoces. Las ideas llegan como carros por una calle, y ni se corre tras ellas ni se las para.",
     "A los tres minutos te has ido: la lista de lo que tienes pendiente, que aquí también la traes. A los cinco, una conversación de hace un año, entera, con sus pausas. A los siete, un coche que no existe. Cada vez que vuelves coges una lenteja y la cambias de lata a palma. Al acabar el rato tienes once en la mano, redondas y frías. Once veces te fuiste, y once te diste cuenta.",
     "La mujer abre los ojos y te las quita con dos dedos para devolverlas a la lata.",
     "—Un vecino mío veía luces, a los diez años. Yo llevo dos mil lentejas y no he visto nada, y no me quejo, el caldo sale igual. Si las ves, a la roja con ellas. —Tapa la lata—. Mañana vuelves y las contamos otra vez."
    ],
    "tam": "L",
    "e": {
     "atencion": 1,
     "aliento": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p4_02"
     }
    ],
    "pausa": {
     "t": "Atención sostenida",
     "min": 10,
     "txt": "En una silla o de pie, ojos abiertos o cerrados. Observa la respiración, luego el cuerpo, luego los sonidos, luego los pensamientos que pasan, sin perseguirlos ni echarlos. Sin retener el aire ni forzarlo. Si algo se vuelve incómodo, abre los ojos y para."
    }
   },
   "p4_02b": {
    "t": "La laguna helada",
    "txt": [
     "La segunda rama acaba en un hueco, y en el hueco hay una laguna del tamaño de un patio. El agua es negra y quieta y tiene una cáscara fina de hielo en los bordes. Ni siquiera con este viento debería haber hielo. Hay.",
     "Hay una figura en la orilla, de pie, con los brazos cruzados. Una persona delgada, envuelta en una manta, de la que apenas se le ven los ojos. Habla a un chico que se está desvistiendo.",
     "El chico tiene tu edad. No lo has visto nunca. Va descalzo, con la piel de gallina, y tiembla, y el temblor ya parece más de excitación que de frío.",
     "—Es muy sencillo —dice la figura, con una voz tranquila y firme—. Haces lo que te digo con la respiración. Muchas veces. Y luego entras. Dentro, el cuerpo hace el resto. Cuando salgas, no volverás a tener miedo.",
     "Lo que le pide al chico es respirar a un ritmo que aquí no se cuenta, muchas veces seguidas, y luego meterse en un agua que quita el aliento.",
     "Lin está a tu lado. Ni siquiera se ha movido.",
     "—La Mirada del Frío —dice, en voz baja—. Hay quien la practica con cuidado, con gente, con límites. Algo hay: estudios pequeños, resultados modestos. Y hay quien ve a un chico delgado, lo mete en un agua helada y lo deja solo. Hoy, aquí, es lo segundo.",
     "El chico respira. Las manos le tiemblan y se le ponen pálidas. Mira el agua con una cara que reconoces, la tuya del primer día en el Claro, con otro nombre. Da un paso hacia el borde."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Detenerlo antes de que entre",
      "to": "p4_02b1",
      "e": {
       "criterio": 1
      }
     },
     {
      "l": "Sacarlo del agua",
      "to": "p4_02b2",
      "e": {
       "relacion": 1
      }
     },
     {
      "l": "Quedarte mirando",
      "to": "p4_02b3"
     }
    ]
   },
   "p4_02b1": {
    "t": "Detenerlo",
    "txt": [
     "—Espera.",
     "Sale más fuerte de lo que esperabas. El chico no se gira. La figura sí.",
     "—No interrumpas. Se rompe el ritmo, y luego hay que empezar otra vez desde el principio, y las rondas se cuentan, y yo ya llevaba setenta.",
     "—Pues que se rompa.",
     "Te has puesto entre el chico y el agua sin saber cómo, con los brazos un poco abiertos y las rodillas flojas. A través de la suela notas el hielo del borde. La figura tiene las botas secas, y las manos.",
     "—Hoy tú no has entrado.",
     "—No hace falta que entre yo. Entré muchas veces, hace años, y tengo la piel como un pellejo y no he vuelto a tener miedo de nada. De nada. Eso es lo que se busca.",
     "Le tiembla un poco la manta. No contestas.",
     "Te vuelves hacia el chico. Cuesta más que lo otro.",
     "—Hoy no. Ni solo.",
     "El chico ha dejado de respirar de esa manera. Tiene la cara a la que el color vuelve a ratos.",
     "—¿Y tú quién eres? —dice la figura.",
     "—Alguien con la mandíbula apretada, como él.",
     "El chico se sienta en la orilla y se echa sobre los hombros la ropa que había dejado. La figura recoge sus cosas, que son pocas, sin una palabra, y se va por la rama con un paso medido que no es de huida, aunque lo parece.",
     "—Gracias —dice el chico. Y luego, más bajo—: No sé por qué iba a hacerlo.",
     "Te quedas un momento sin saber qué hacer con las manos. Lin pasa a tu lado y te las coge un segundo, una sola vez, y las suelta."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Volver",
      "to": "p4_02"
     }
    ]
   },
   "p4_02b2": {
    "t": "Sacarlo",
    "txt": [
     "No llegas a tiempo de pararlo. Entra.",
     "El chico mete los pies, las rodillas, y de pronto lo ves quedarse quieto, con la boca abierta y los ojos sin foco, y caer de lado con un ruido corto, y el agua se lo traga hasta los hombros. No grita. Es lo peor. No hay un grito.",
     "Estás dentro antes de pensarlo. El frío es una cosa física, un golpe plano en el pecho que te vacía los pulmones de golpe. Lo agarras por debajo de las axilas. Pesa. Tiene la cabeza torcida. Los dientes no le castañetean: están apretados, la mandíbula rígida. Tiras. Resbalas. El cuerpo no te responde como quieres, las manos no sienten, las piernas están lejos.",
     "Lin entra por el otro lado, con el delantal pegado al cuerpo, y entre los dos lo sacan.",
     "Lo tumbáis de lado sobre la corteza. Respira. Tose. Respira. Tiene la piel gris y los labios amoratados y una expresión absoluta de no haber entendido nada. Le ponéis mantas, y la figura de la manta, que no se ha movido, se queda de pie con los brazos cruzados.",
     "—Se ha desmayado —dice Lin, sin mirarla—. Se desmaya la gente. Pasa. Y a veces, si nadie lo ve, se ahoga.",
     "El chico abre los ojos. Tarda un rato en saber dónde está. Lo primero que hace es mirarte las manos mojadas, que le han agarrado.",
     "Lin manda a alguien de la rama vecina a buscar a un médico, y hasta que llega no deja que el chico se levante ni que se quede solo.",
     "—Aunque diga que está bien —dice—. Sobre todo si lo dice.",
     "Tú tiemblas toda la tarde. Duermes mal. Dos días después sigues notándote los pulmones como bolsas de papel."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Volver",
      "to": "p4_02"
     }
    ]
   },
   "p4_02b3": {
    "t": "Mirar",
    "txt": [
     "No te mueves. Algo en ti sabe que debería, y otra parte observa. El chico entra en el agua, da dos pasos, se detiene. Luego las rodillas se le doblan sin ruido, como si alguien hubiera cortado un hilo.",
     "Es Lin la que entra. Lo saca por las axilas, con el delantal empapado, y lo tumba de lado en la corteza. El chico tose. Tiene los labios morados, y tarda mucho en saber dónde está. Alguien corre a buscar a un médico. La figura de la manta se va por la rama sin volverse.",
     "Tú sigues en el mismo sitio. Te das cuenta de que has contenido la respiración tanto rato que te duele el pecho. No has hecho nada, y el cuerpo lo sabe. Esa noche, al cerrar los ojos, vuelves a ver las rodillas."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Volver",
      "to": "p4_02"
     }
    ]
   },
   "p4_02c": {
    "t": "Los sueños",
    "txt": [
     "La tercera rama no lleva a ningún sitio: es un nido. Una concavidad grande, de corteza, forrada de lana vieja, donde una mujer joven duerme, o hace que duerme, con un cuaderno abierto sobre el pecho. Cuando te acercas abre un ojo.",
     "—Ocupa un hueco —dice, y bosteza a media frase—. Duérmete. No hace falta que sea bueno.",
     "Hace calor en el nido. Todo huele a lana y a madera. Cierras los ojos y, cuando los abres, estás soñando.",
     "Es un sueño de pasillos. Estás dentro del árbol, y desde dentro es una casa de anillos, círculos concéntricos de madera con un pasillo en cada uno. Hay luz. Sale de la propia madera, de unos nudos que brillan como lámparas. Andas por el pasillo y los anillos van estrechándose hasta un centro del tamaño de una habitación, y en la habitación hay una mesa larga, de cocina, con un teléfono encima que vibra. Se mueve sobre la madera, una y otra vez, y tú intentas cogerlo y los dedos no responden, y cuando por fin lo tienes, no hay pantalla.",
     "Despiertas con la mano cerrada.",
     "La soñadora no te mira. Mira el techo.",
     "—Escribe lo que recuerdes —dice, y otro bostezo—. Sin pensar todavía qué significa. Los sueños no predicen nada, a mí me han dicho de todo y no se ha cumplido ni una. Sirven para ver con qué te mueves por dentro. —Se rasca un tobillo—. Material. Oráculo, no.",
     "Le contestas con el cuaderno. Una línea basta.",
     "—Tienes la mano cerrada —dice ella.",
     "La abres. No tenías nada."
    ],
    "tam": "M",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p4_02"
     }
    ],
    "pausa": {
     "t": "Diario de sueños",
     "min": 0,
     "txt": "Al despertar, escribe una línea con lo que recuerdes de lo que has soñado. Sin interpretarlo todavía.",
     "cuaderno": true
    }
   },
   "p4_02d": {
    "t": "¿Quién observa?",
    "txt": [
     "La cuarta rama lleva a un saliente de roca. Allí hay una figura con la espalda a la niebla, sentada de frente al hueco, que ni te mira.",
     "—Ahí no se entra sin compañía —dice Lin, a tu lado. La voz no es la de siempre: va más baja y más cuidadosa—. Lo que hay aquí se hace con alguien delante. Conmigo, si me dejas. Si no, no.",
     "—¿Qué es?",
     "—Una pregunta. Una sola. —Hace una pausa—. Hay una cosa que debes saber antes: esto mueve cosas que uno cree firmes. Sobre quién eres y quién lleva el volante. Es una Mirada muy honrada, pero también la que más cuidado pide. A quien está de duelo, o muy hundido, o con ideas de hacerse daño, no se le hace. Se le acompaña de otra manera, con otra gente, con un profesional. Y a quien lo hace, tampoco se le deja solo. ¿Me entiendes?",
     "Asientes.",
     "—Te lo digo una sola vez. Si ahora hay algo de eso, lo dices y lo dejamos. Y no pasa nada."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Hacerlo con ella delante",
      "to": "p4_02d1",
      "si": {
       "lin": 2
      }
     },
     {
      "l": "Decir que todavía no",
      "to": "p4_02dp",
      "si": {
       "lin": 2
      }
     },
     {
      "l": "Esperar",
      "to": "p4_02dp",
      "no": {
       "lin": 2
      }
     }
    ]
   },
   "p4_02d1": {
    "t": "Quién",
    "txt": [
     "Lin se sienta a tu lado, a un palmo. Pone las manos sobre las rodillas, abiertas, a la vista, y te mira un segundo para que sepas que está.",
     "—Trato —dice—. Si algo se vuelve raro, si el suelo se va o las cosas parecen de mentira, abres los ojos y me miras a mí. Y yo te digo cinco cosas que veo. Es todo el trato.",
     "La figura de espaldas a la niebla no se vuelve. Habla de cara al vacío, una voz seca y suave:",
     "—Una sola pregunta. No hay que contestarla. Solo hay que mirar.",
     "Hay un viento flojo. Lin respira a tu lado, y se la oye.",
     "—¿Quién observa?",
     "Al principio es un juego. Tú. Claro. Tú, que miras. Pero la figura no ha dicho «qué»; ha dicho «quién», y al mirar para encontrar a quien mira, lo que sale al paso es siempre otra cosa que se mira: la mandíbula, la respiración, una frase hecha, un recuerdo. Las vas viendo pasar. Y detrás de todas, hoy, no encuentras a nadie: solo ruido de fondo.",
     "Por un momento el suelo se te va. No mucho. Es como cuando, en un tren parado, el de al lado arranca y crees que eres tú.",
     "Abres los ojos. Lin ya está diciéndolo.",
     "—Tu pie izquierdo, apoyado. La roca amarilla de allí. El viento en tu oreja. Mis manos. El agua en una grieta, a tu derecha.",
     "Cinco. Vuelves. Tiemblas un poco, no mucho.",
     "—Podemos dejarlo aquí —dice Lin—. Dejarlo también es hacerlo. ¿Quieres seguir?",
     "Los pies. La roca. Esperas a que las dos cosas estén quietas, y entonces dices que sí, un poco más. Lin no aparta los ojos de ti. Cierras los tuyos.",
     "Y entonces ves a alguien.",
     "No es el que mira. Es otro, más pequeño, que está tras una ventanilla, un mostrador, y que tiene una sola tarea: contestar. Alguien viene y pregunta, y él contesta con una frase que ya está hecha. Estoy bien. Ahora no puedo. Luego te llamo. Todo bien. Estoy bien.",
     "Lleva meses ahí. Tiene la cara cansada del turno de noche de toda una vida. A su espalda hay una puerta con tres cerrojos. No la mira.",
     "Lo ves con claridad, y eso es lo difícil. Contesta a una madre que llama los domingos. A un jefe. A un compañero de piso. A una voz de una amiga, que lleva diez meses preguntando lo mismo con distintas palabras. Y se contesta a sí mismo, sobre todo a sí mismo, cada mañana, delante del espejo del ascensor.",
     "Hoy no ves a nadie más. Ves un oficio.",
     "Abres los ojos. Lin tiene los suyos puestos en ti, quieta, con las manos abiertas. No dice nada. Hace tiempo que sabe que no hay que decir nada.",
     "Lloras, de un modo que no es de cine: sin ruido, con las lágrimas que bajan por los lados de la nariz y que no te molestas en secarte. No es pena. No sabes qué es. Pasa.",
     "—¿Vale? —dice, por fin.",
     "—No sé.",
     "—Vale también.",
     "La figura sigue de espaldas. Cuando habla, lo hace con el mismo tono seco, y por primera vez te parece cansada.",
     "—Es un buen ejercicio. Lo vendo yo y lo digo yo. Más de uno, según mis cuentas, que no son de fiar, se ha quedado sin suelo unas semanas por hacerlo sin nadie al lado. Que no se lo hagan a nadie solo.",
     "Lo dice una sola vez. No la vuelves a oír."
    ],
    "tam": "L",
    "m": {
     "quien": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p4_02"
     }
    ]
   },
   "p4_02dp": {
    "t": "Todavía no",
    "txt": [
     "Lin asiente, como si hubiera sabido la respuesta antes de que la dieras.",
     "—Vale. Otro día. Esto no tiene prisa, y la pregunta tampoco se va a ir a ningún sitio.",
     "No te lo reprocha. Pone una piedra pequeña en el saliente, para saber dónde ha quedado. Te coge del codo con dos dedos, y volvéis por la rama."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Volver",
      "to": "p4_02"
     }
    ]
   },
   "p4_03": {
    "t": "El hombre de las estrellas",
    "txt": [
     "Aparece de noche, que aquí arriba es cuando el cielo se vuelve más grande. La chaqueta es negra, cerrada hasta el cuello, con puntitos bordados de plata en los hombros que, cuando se mueve, hacen un dibujo. No lo has visto sonreír de lejos. Cuando llegas hasta él, ya lo ha hecho.",
     "—Has llegado alto —dice. Tiene la voz más lenta que otras veces, más cálida, de predicador que ha aprendido a bajar—. Casi nadie llega. Y justo aquí, que tienes el cielo entero, te falta una sola cosa. Ver.",
     "Señala hacia arriba. Hay estrellas, muchas, más de las que habías visto en la vida.",
     "—No las estás viendo —dice—. Ves puntos. Las estrellas son otra cosa. Se pueden ver de verdad, por dentro, una noche entera sin dormir, mirando una llama, con la respiración que sabes. Entonces se ven. Se ve lo que hay detrás de ti. Lo que lleva meses detrás.",
     "Te toca la sien con un dedo, un segundo. El dedo está frío.",
     "—Una sola noche. Y lo que huyes, lo ves. No tienes que aguantarlo más.",
     "No ha dicho nada que pueda salir mal. Y ha dicho justo lo que no podías oír sin encogerte. *Lo que lleva meses detrás.* Esta vez ha acertado más que nunca.",
     "De noche las huellas de hojas se encienden por dentro, de un verde de luciérnaga, y el suelo se llena de manos pequeñas abiertas. El hombre las pisa todas con cuidado de no pisar ninguna; conoce el sitio y no es de aquí.",
     "Detrás de ti, desde un poco lejos, Lin no dice nada. Tiene el rostro hacia otro lado. Ha empezado a barrer una piedra."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Aceptar",
      "to": "p4_03a",
      "m": {
       "atajo": 1
      }
     },
     {
      "l": "Preguntarle quién lo ha comprobado",
      "to": "p4_03b",
      "e": {
       "criterio": 1
      }
     },
     {
      "l": "Irte",
      "to": "p4_03c",
      "e": {
       "atencion": 1
      }
     }
    ]
   },
   "p4_03a": {
    "t": "Una noche entera",
    "txt": [
     "Te sientas frente a una llama. Respiras como te indica. Pasan horas. A la tercera, una euforia sin motivo; a la quinta, una tos seca y los ojos como arena. Ves luces, claro: es lo que hace una cabeza vacía de sueño cuando mira fijo una llama muchas horas. No son estrellas. Hacia el final dejas de saber si tienes los ojos abiertos.",
     "Amanece con una resaca por dentro. El hombre se ha ido antes del alba, sin despedirse, con la discreción del que ya ha cobrado. Te ha cobrado la noche, que no se devuelve, y la manta que llevabas sobre los hombros: la ha doblado y se la ha llevado bajo el brazo.",
     "Lin llega con agua y media galleta. No dice nada. No dice «te lo dije». Te sienta con la espalda contra una piedra y se queda al lado, mirando hacia otra parte."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p4_04"
     }
    ]
   },
   "p4_03b": {
    "t": "Una respuesta buena",
    "txt": [
     "—¿Tú la has hecho? La noche entera.",
     "—Dos veces.",
     "—¿Y qué viste?",
     "El hombre se queda un momento con la boca abierta, buscando algo en un bolsillo que acaba de recordar vacío.",
     "—Eso es mío.",
     "—Entonces ¿cómo sabes que a mí me servirá?",
     "—Porque a ti te hace falta.",
     "Es una buena respuesta. Te lo parece, y ahí está lo malo: no tienes nada que ponerle debajo. Él lo sabe, y sonríe con una ventaja pequeña, y se va por la rama con los hombros bordados de plata.",
     "Lin, a lo lejos, deja de barrer la piedra. No te dice si has hecho bien."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p4_04"
     }
    ]
   },
   "p4_03c": {
    "t": "Dormir",
    "txt": [
     "—Gracias —dices—. Esta noche duermo.",
     "Es una frase absurda. Sale sola. El hombre abre la boca, no tiene respuesta, y por un segundo ves en su cara a una persona sin chaqueta.",
     "Duermes. Es lo mejor que has hecho en toda la semana."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p4_04"
     }
    ]
   },
   "p4_04": {
    "t": "La cima",
    "txt": [
     "Hay un sitio, al final de todos los caminos de la Copa, donde la meseta se acaba y empieza el cielo. No es un precipicio; es una punta ancha de corteza que sobresale, plana, con un reborde de musgo. Lin se queda atrás, a unos diez pasos, con la escoba al hombro.",
     "Vas hasta el borde sin nadie. El viento ya no viene de lado: sube desde el vacío y te empuja de vuelta hacia la corteza, con una mano ancha y paciente entre los omóplatos. No tienes miedo a caerte. Es raro: aquí, que es lo más alto, el vértigo ha desaparecido.",
     "Sacas el teléfono.",
     "No lo habías sacado desde que llegaste. Es un rectángulo negro, con un rasguño en una esquina que no recordabas, y la pantalla te devuelve un trozo de cielo y una cara. Estás a punto de no reconocerla. Es más delgada de lo que pensabas. Tiene la mandíbula apretada hasta en reposo.",
     "Sin batería. Pero sabes todo lo que lleva dentro.",
     "Lo sabes porque, antes de que se apagara, durante meses, las notificaciones llegaban y tú leías la primera línea sin abrir. Para no dejar rastro. Para que la otra persona no viera que lo habías leído, porque habrías tenido que contestar. «¿Comemos el jueves?» «Oye, ¿estás bien?» «No hace falta que me cuentes, dime solo que has llegado a casa.» «Estoy aquí, ¿vale?» «Te echo de menos, idiota.» Y una vez, solo una, un mensaje en mayúsculas con un signo de interrogación: «¿HE HECHO ALGO?»",
     "Sesenta y uno. Sesenta y un mensajes de Noa, de la misma persona, que lleva desde los quince años a tu lado y que no te ha hecho nada. Diez meses.",
     "Y tú, que las pocas veces que contestabas, contestabas lo mismo. *Estoy bien. Ahora no puedo. Luego te llamo.* Una frase que sonaba normal. Una frase que dices a todo el mundo. Una frase que, repetida, es una puerta cerrada con muy buenos modales.",
     "Seguías queriéndola. Contestarle de verdad habría sido parar, y parar era caerse.",
     "Por eso corrías. Por eso las mañanas de camisa planchada, los correos, los turnos, las citas que no eran citas, el móvil que no soltabas ni en el baño. Toda esa vorágine de la que has venido huyendo no era un sitio. Era una manera de no estar en casa cuando alguien llamara.",
     "Te da vergüenza y te da algo parecido a la altura. Aprietas el teléfono con las dos manos y no sabes si lo vas a tirar o lo vas a besar.",
     "No haces ninguna de las dos cosas. Lo guardas."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Contarle a Lin lo que ya sabías",
      "to": "p4_04a",
      "si": {
       "quien": 1
      }
     },
     {
      "l": "Dejar que Lin se siente a tu lado",
      "to": "p4_04b",
      "no": {
       "quien": 1
      }
     }
    ]
   },
   "p4_04a": {
    "t": "Lo que ya sabías",
    "txt": [
     "—Ya lo vi —dices, sin volverte—. Allí, en el saliente.",
     "—Lo sé —dice Lin. No se acerca.",
     "—Estaba esperando verlo con luz.",
     "—¿Y?",
     "—Es más pequeño de lo que creía. Y más viejo.",
     "Lin hace un ruido con la garganta que no es de pregunta ni de respuesta.",
     "—Pasa —dice—. Ven aquí. No hace falta que lo mires sin nadie al lado."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p4_05"
     }
    ]
   },
   "p4_04b": {
    "t": "Lin se sienta",
    "txt": [
     "Lin llega. No la has llamado. Se sienta en el borde, a una distancia razonable, con las piernas colgando. No te mira. Mira el bosque.",
     "—No he oído lo que has pensado —dice—. Ni necesito oírlo. Tienes el teléfono en la mano. Y eso, por lo que veo, hoy ya es mucho.",
     "Se queda un buen rato en silencio.",
     "—Cuando puedas —añade—. No antes."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p4_05"
     }
    ]
   },
   "p4_05": {
    "t": "Cuarenta y un segundos",
    "txt": [
     "Miras el reloj de Teo. Son las seis de la tarde y un poco más. El árbol, abajo, empieza su inspiración. Cuentas con el segundero.",
     "Uno. Dos. Cinco. A los doce, se te cuela el nombre. Lo dejas pasar. A los veinte, otra vez, y lo dejas pasar. A los treinta, no hay nada. Lo hay: el viento, el reloj, el pulso detrás de la oreja. A los treinta y cinco, ningún pensamiento. A los treinta y nueve, ninguno. A los cuarenta, el árbol termina de bajar.",
     "A los cuarenta y uno, nada.",
     "A los cuarenta y dos, tienes que llamarla.",
     "No lo piensas con esas palabras. Lo sabe antes tu mano derecha, que ha vuelto al bolsillo."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Abrir el cuaderno de la parte",
      "to": "p4_cuaderno",
      "main": 1
     }
    ]
   },
   "p4_cuaderno": {
    "t": "Cuaderno de la parte IV",
    "txt": [
     {
      "q": [
       "**Cuaderno · Parte IV · La Copa**",
       "",
       "**Verde.** Los desmayos y accidentes por respirar con fuerza antes de meterse en agua fría están documentados.",
       "",
       "**Amarilla.** La atención sostenida (observar la respiración, el cuerpo, los sonidos, los pensamientos, sin retener el aire) se ha estudiado bastante, con efectos modestos; suele ayudar a notar y a descansar. Escribir los sueños sirve como material para pensar; suele ayudar a notar con qué se mueve uno por dentro.",
       "",
       "**Roja.** Que los sueños predicen. Que a los diez años de sentarse aparecen luces o presencias. Que ver estrellas por dentro, una noche sin dormir, cure nada. El «yo» como proceso, sin nadie detrás: es una idea, no un resultado.",
       "",
       "**Negra.** La respiración forzada seguida de frío extremo. No dormir una noche entera mirando una llama. **No se practica aquí ni se ofrece como ejercicio.** El ejercicio de «¿quién observa?» no se hace sin alguien delante, y no se hace con duelo, hundimiento o ideas de hacerse daño.",
       "",
       "**Sin color:** lo que se le dice a alguien cada día para no tener que decirle la verdad.",
       "",
       "*Pausas de esta parte, opcionales:* atención sostenida · diario de sueños.",
       "",
       "Si en esta parte algo ha movido cosas que pesan, no lo lleves solo. Habla con alguien de confianza o con un profesional. En España: **112** (urgencias) y **024** (conducta suicida, las 24 horas, gratuito)."
      ]
     }
    ],
    "tam": "S",
    "fin": true,
    "ch": [
     {
      "l": "Pasar a la parte siguiente",
      "to": "p5_01",
      "main": 1
     }
    ]
   }
  }
 },
 {
  "id": "p5",
  "titulo": "V · La flor del criterio",
  "lugar": "La Biblioteca",
  "inicio": "p5_01",
  "estado": "escrita",
  "escenas": {
   "p5_01": {
    "t": "La Biblioteca",
    "txt": [
     "Se baja de la Copa por el otro lado, que es más suave, y en dos días se llega a la Horquilla: el sitio donde el tronco, ya delgado, se parte en dos brazos y entre ellos queda un valle de corteza que el viento no alcanza. Allí hay un pueblo. Casas de tabla pegadas a las ramas, pasarelas, tendederos, un mercado bajo toldos en la rama de la izquierda. Y en la de la derecha, hueca, la Biblioteca.",
     "No es un edificio. Es el interior de una rama que alguien vació hace siglos y llenó de estantes, desde el suelo hasta una bóveda que se pierde en la penumbra. Huele a papel viejo y a savia. Las lámparas son de cera y alumbran solo donde miras: el estante que tienes delante se enciende, y el resto, cuando apartas los ojos, se apaga sin ruido, y el pasillo vuelve a ser un lomo cerrado. Nadie camina de frente. Los habituales andan con una mano rozando los lomos, para saber por dónde pasaron. Las escaleras de mano llegan hasta alturas que dan un poco de vértigo, y eso, tras la Copa, ya casi te hace gracia.",
     "Los libros tienen todos una cosa en común: el lomo lleva un sello. Un círculo de tinta, del tamaño de una moneda, y dentro tres posibles palabras. *Leído entero.* *Un tramo.* *Solo la ficha.*",
     "Lo ves con una claridad que te sorprende, desde la puerta. Un estante entero de sellos azules, de *entero*: los menos. Una pared gris de *un tramo*. Y a lo largo de toda la nave, mucho más abajo, una estantería interminable de *solo la ficha*, libros que alguien ha citado sin abrir y de los que se sabe solo lo que dice la ficha.",
     "Los de *solo la ficha* no tocan la madera: flotan un dedo por encima y se balancean cuando alguien pasa. Los *leídos enteros* pesan tanto que el estante se ha combado bajo ellos y cruje cuando entra el viento.",
     "—Aquí no se miente —dice una voz, a la altura de tu codo—. Se dice cuánto se ha leído.",
     "Es un hombre bajo, con las mangas remangadas y los dedos manchados de tinta. Tiene en la mano un sello grande, de madera, y una almohadilla. No dice su nombre. Los de los sellos, explica, no tienen nombre, tienen sello.",
     "—Se dice cuánto sabes —añade—. Cuánto parece que sabes se ve solo.",
     "Lin se queda en la puerta, apoyada en la escoba. Desde que llegaste no la habías visto detenerse ante ningún sitio.",
     "—Yo espero fuera —dice—. Aquí dentro me cuesta."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_02"
     }
    ]
   },
   "p5_02": {
    "t": "Un sello para tu papel",
    "txt": [
     "El del sello te tiende la almohadilla, húmeda, con olor a violetas pasadas, y señala con la barbilla el bolsillo donde llevas el papel de las tres preguntas.",
     "—Eso. ¿Cuánto lo has leído?",
     "—Es corto. Entero.",
     "—Leerlo es distinto de haberlo comprobado. —Te da el sello de madera, que pesa, con el mango oscurecido por dedos—. Un tramo, entonces. Pon tú el sello.",
     "Lo pones. El círculo de tinta sale torcido: *un tramo*. El papel de Lin, que llevaba años sin fecha, tiene ahora un sello, y se te hace raro y justo.",
     "—Cuatro estantes merecen la pena —dice después, limpiándose los dedos en la manga—. No los elegí yo, los eligieron los que llegaron antes. Se leen por la parte que más incomoda."
    ],
    "tam": "S",
    "hub": {
     "min": 2,
     "sale": "p5_03",
     "raices": [
      {
       "id": "fuentes",
       "l": "Fuentes",
       "to": "p5_02a"
      },
      {
       "id": "riesgos",
       "l": "Riesgos",
       "to": "p5_02b"
      },
      {
       "id": "flor",
       "l": "Lo no demostrado",
       "to": "p5_02c"
      },
      {
       "id": "duda",
       "l": "La duda sana",
       "to": "p5_02d"
      }
     ]
    }
   },
   "p5_02a": {
    "t": "Fuentes",
    "txt": [
     "Sobre la puerta, grabada en piedra, hay una frase de letras gastadas. La habías leído al entrar sin leerla. El del sello te la señala con el sello.",
     "*SOLO USAMOS UNA DÉCIMA PARTE DE LA MENTE.*",
     "—¿Cuántas veces la has oído?",
     "—Siempre. En todas partes.",
     "—¿Es cierta?",
     "—No sé.",
     "—Hilo —dice él, y se saca una madeja del delantal.",
     "Cada ficha va atada con un hilo al libro que cita. Cogéis la punta del libro más reciente y camináis: pasillo, escalera, otro pasillo, el hilo tenso entre las manos, por debajo de lectores que no levantan la cabeza. Tres libros, doce, treinta. Los hilos cambian de color, del rojo al pardo, y huelen a más viejo en cada tramo. En todos los lomos, *solo la ficha*. Ninguno se ha abierto del todo; las cubiertas ni se han arrugado. A las dos horas se te han cansado las piernas. A él no.",
     "El hilo acaba en un cajón bajo. Dentro, una tarjeta amarilla escrita a mano, con tinta azul: *No consta fuente primaria.* Debajo, una firma, y se nota que quien la puso tampoco se lo creía.",
     "—Se ha repetido —dice—. Eso es otra cosa que haberse comprobado.",
     "Te quedas mirando la tarjeta. Es tan pequeña que podría perderse en un bolsillo, y por eso, supones, la guardan en un cajón bajo.",
     "—Se me da bien dudar —añade, sin quejarse—. A veces he dudado de gente a la que quería.",
     "Cierra el cajón con la rodilla. Estampa el sello en el último libro de la cadena, que aún no lo tenía: *solo la ficha*, bien puesto."
    ],
    "tam": "L",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p5_02"
     }
    ]
   },
   "p5_02b": {
    "t": "Riesgos",
    "txt": [
     "En el fondo de la Biblioteca, detrás de un biombo, hay una cama. No es un lugar de lectura: es una enfermería sin médico. En la cama hay una mujer de unos treinta años, sentada, con las rodillas contra el pecho. Las manos van de un lado a otro, de las rodillas a la cara y de la cara a las rodillas, sin parar. Mira sin ver.",
     "—Aurora —dice el del sello, bajo—. Lleva cuatro días así.",
     "Te cuenta lo que se sabe. Llegó al Mercado hace una semana, de un retiro de tres días en una ladera, con mucha gente y un guía que hablaba bien, donde se respiraba mucho rato y de un modo muy intenso, en grupo, a oscuras. Le había ido bien al principio. Se había reído. Había llorado. Salió con la sensación de estar más abierta que nunca. A la segunda noche dejó de dormir. A la tercera dejó de reconocer la cara de su hermano, que la había acompañado.",
     "Nadie sabe por qué. No es lo habitual. Algunos de los que hacen estas cosas no tienen nada. Otros, una de cada muchas, se quedan en un sitio del que cuesta salir. Hay gente a la que le pasa sin motivo. Hay gente a la que le pasa porque ya traía un hilo suelto.",
     "—El guía —dice el del sello— se fue a otro sitio a dar otro retiro. No ha vuelto a preguntar.",
     "Aurora te mira, de repente, con una lucidez breve.",
     "—¿Sabes si he apagado la luz? —pregunta.",
     "—Sí —dices, sin saber si es verdad.",
     "—Gracias. No lo recordaba.",
     "Y vuelve a mirar sin ver."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Quedarte con ella",
      "to": "p5_02b1",
      "e": {
       "relacion": 1
      }
     },
     {
      "l": "Ir a buscar a la médica del Mercado",
      "to": "p5_02b2",
      "e": {
       "criterio": 1
      }
     }
    ]
   },
   "p5_02b1": {
    "t": "Quedarte con ella",
    "txt": [
     "Te quedas. No sabes hacer nada; eso es lo primero que te dices. Pero te sientas en el borde de la cama, a una distancia que no la agobie, y miras la pared de enfrente, con ella.",
     "Aurora tiene las manos yendo de las rodillas a la cara y de la cara a las rodillas, sin parar. Las tuyas, sin consultarte, se ponen a pasar un cedazo que no hay delante del vientre, despacio, de lado a lado: la pieza de cernir la harina. No es para ella. Es lo único que sabes hacer con las manos. A la media hora las de Aurora van más despacio. A la hora, una se queda quieta sobre la rodilla, y tú no la miras, para que no se dé cuenta.",
     "No le hablas de nada. Te preguntas, a ratos, si estás haciendo algo útil. Después te acuerdas de Lin a quince metros del sexto río, sosteniéndote sin acercarse. Que tú estés ahí, mirando la pared, cambia algo del aire, y a la tercera hora ya no se mueve tanto.",
     "Cuando llega el hermano, no viene solo: ha ido al Mercado a buscar a la médica, una mujer con la bata sin planchar que no dice buenas noches y se sienta donde estabas tú. Habla con Aurora a media voz, le toma el pulso y dice que esta misma noche tiene que verla quien sabe. El hermano te toca en el hombro y no dice gracias. Te mira a los ojos. Lo dice con eso.",
     "Esa noche, al irte, tienes las manos temblando. No de frío. Del mismo temblor leve de una cosa que ha pasado cerca. Y entiendes, de repente, de qué hablaba Lin cuando dijo, en la Copa, que hay cosas que no se hacen sin nadie delante."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Volver",
      "to": "p5_02"
     }
    ]
   },
   "p5_02b2": {
    "t": "La médica",
    "txt": [
     "Corres por la pasarela hasta el Mercado, y preguntas en tres puestos hasta que alguien te señala una casa con un farolillo verde. Una mujer abre la puerta. Tiene una bata sin planchar y unos ojos que te miran de arriba abajo en un segundo. No dice buenas noches.",
     "—¿Qué ha tomado?",
     "—No ha tomado nada. Ha respirado.",
     "—Eso es tomar algo —dice, y coge un maletín—. Vamos.",
     "En la Biblioteca habla con Aurora a media voz, con un orden que se nota ensayado: nombre, día, cuándo dormiste, qué ves. Le toma el pulso. Ni se asusta ni la trata como a un caso. A los diez minutos se vuelve hacia el hermano y le dice con claridad lo que hay que hacer: no dejarla sola ni un momento, y esta misma noche a un sitio donde la vea quien sabe.",
     "—No es culpa suya —le dice—. Ni tuya. Pero esto no se arregla con voluntad.",
     "A la salida te para en la puerta.",
     "—Has hecho bien en venir a buscarme. A veces la gente se queda mirando.",
     "No sabes qué contestar. Es una frase que te suena a algo dicho sobre ti."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Volver",
      "to": "p5_02"
     }
    ]
   },
   "p5_02c": {
    "t": "La flor",
    "txt": [
     "En el borde de la Horquilla, donde el viento sí llega, hay una flor.",
     "Es la única que has visto desde que entraste en El Otoño Quieto, y la ves desde lejos, porque brilla. Es grande: un círculo de pétalos del ancho de una mesa, de un morado que parece mojado, con un centro de polen dorado. A quien la mira de frente le da la espalda, un pétalo tras otro, con un crujido de silla de mimbre; por eso la gente espera en cola y se sienta de lado, de dos en dos, a un metro, mirándola de reojo. Y a los pocos minutos, hablan.",
     "—Ven cosas —te susurra un hombre de la cola—. La flor da visiones. Es sabido.",
     "Una mujer, sentada frente a ella, cuenta que está en un campo de trigo y que su abuela, ya muerta, le dice un nombre. Un chico ve a un gigante. Un hombre mayor llora con una sonrisa y no dice qué ve.",
     "Te sientas de lado. No hay nada que oler, nada que beber: la flor no se toca. Y en los primeros minutos no ves nada. Después sí: algo se dibuja, no del todo, en el hueco del polen. Una cocina. Una luz amarilla. Una mesa. Hay alguien de espaldas.",
     "La mesa la conoces: está en la línea que escribiste en el nido, con tu letra, *mesa de cocina, teléfono sin pantalla*. No sabes si te la devuelve la flor o la has puesto tú en el hueco del polen. Te inclinas un poco, y la imagen se deshace como un sueño al incorporarse.",
     "El hombre de los sellos, que te ha seguido de lejos, deja una piedra roja sobre uno de los pétalos.",
     "—Para que lo sepas —dice—. No pasa nada por mirar. Se cuenta, se escucha, se disfruta, si te sirve. No se construye encima.",
     "Una ráfaga baja de la Copa. La piedra roja se desliza por el pétalo y se va por el borde, y cae, sin ruido, a un sitio donde nadie la va a buscar."
    ],
    "tam": "M",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p5_02"
     }
    ]
   },
   "p5_02d": {
    "t": "La duda sana",
    "txt": [
     "En el Mercado, junto a la entrada, un puesto con una pizarra ofrece «el método de los doce». Una mujer de ojos amables te enseña los testimonios, escritos a mano: *Doce personas que lo probaron. Doce, y a las doce les fue bien. ¿Quieres ser la decimotercera?*",
     "El del sello, que se ha quedado a tu lado con las manos a la espalda, pregunta sin levantar la voz.",
     "—¿Cuántas lo probaron en total?",
     "—Doce.",
     "—¿Doce, y a doce les fue bien? ¿O empezaron más, y doce llegaron al final?",
     "La mujer mira la pizarra como si fuera a contestar por ella.",
     "—Bueno, empezaron bastantes más, claro, siempre empieza más gente de la que acaba, es lo normal, pero los que se quedaron, esos...",
     "—¿Y los que se fueron?",
     "—Se fueron.",
     "—¿Por qué?",
     "—Quizá no estaban preparados.",
     "—¿A cuántos les fue bien sin hacer nada? —preguntas tú. Sale solo, y te sorprende oírlo en tu voz, en voz alta, delante de alguien que sonreía.",
     "La mujer ya no sonríe como antes. No es hostilidad; es la incomodidad de no haberse hecho nunca esas preguntas. A ti te sube un calor a la cara. Has apagado a alguien, y no se ve manera de hacerlo sin apagar.",
     "—No lo sé —dice.",
     "—Gracias —dice el del sello—. Esa es la respuesta más útil que se puede dar.",
     "Te lo explica de camino a la Biblioteca, en una sola frase, que no te hace falta apuntar: una muestra pequeña, sin comparación, contada solo por los que se quedaron, no demuestra casi nada, y quien lo cuenta suele ganar algo si lo crees. Es la tercera pregunta de Lin con otro vestido."
    ],
    "tam": "M",
    "e": {
     "criterio": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p5_02"
     }
    ]
   },
   "p5_03": {
    "t": "Teo vuelve",
    "txt": [
     "Es de noche cuando oyes la voz, y la reconoces antes de ver la cara.",
     "—Hola.",
     "Está en la puerta de la Biblioteca. Es más delgado que cuando se fue, o lo parece. Lleva la misma camisa, pero sin dos botones, y los zapatos cubiertos de un barro que no es de aquí. En la mano no lleva nada. Tienes que mirar dos veces para entenderlo: no lleva la libreta.",
     "—Llevo tres semanas sin apuntar nada —dice—. Y me acuerdo de todo. Es un fastidio.",
     "Lin ha dejado la escoba. Se ha acercado a la puerta sin hacer ruido y se ha quedado detrás de ti, a una distancia que no es la de siempre. No dice «hay sopa». No dice nada. Tiene las manos entrelazadas por delante del delantal, y los nudillos, otra vez, de ese blanco.",
     "Teo entra. Se sienta en un banco. Te mira, y mira el reloj que llevas en la muñeca, el suyo.",
     "—Te lo has quedado.",
     "—Me dijiste que te lo cuidara.",
     "—Sí. —Se ríe sin ganas, por la nariz—. No pensé que lo hicieras.",
     "Hay un silencio de un minuto. Teo se rasca una ceja. Le tiembla la pierna derecha, que sube y baja, y se queda mirándola como si fuera de otra persona.",
     "—Mira —dice—. Me tiembla. Lo noto. Desde hace tres días. Antes no lo notaba, pero seguro que me temblaba. —Levanta la vista—. No lo estoy apuntando. Es una cosa rara. Estoy ahí, sin hacer nada con ello."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Escucharlo",
      "to": "p5_03a",
      "e": {
       "relacion": 1
      },
      "m": {
       "teo": 2
      }
     },
     {
      "l": "Darle el reloj sin decir nada",
      "to": "p5_03b",
      "m": {
       "teo": 1
      }
     }
    ]
   },
   "p5_03a": {
    "t": "Lo que cuenta Teo",
    "txt": [
     "—Cuéntame —dices.",
     "Teo tarda. Respira. Empieza por el final, que es una forma de empezar que Lin conoce.",
     "—Me dijeron que había que dejar el teléfono. Mi madre me llamaba los domingos. Lo había dejado, ya, la primera semana. Pero ella seguía llamando, y una de las seguidoras me contó que una vez, en la sala, había sonado el mío, y el Maestro lo había cogido. Y había dicho que yo estaba bien. Que no me llamara más.",
     "—Teo...",
     "—No lo sabía. Me enteré a las tres semanas. De pura casualidad. Yo allí tenía un 8 en la pizarra, ¿sabes? Un 8 de ánimo, que era la nota más alta de los últimos años. Y de pronto vi que ese 8 estaba hecho con lo que me quitaban.",
     "Se ríe de verdad esta vez, una risa corta y fea.",
     "—Con números. Yo, con números. Y me lo tragué. Y cuando por fin pregunté «¿quién lo ha comprobado?», me dijeron lo de siempre: «Es que si preguntas así, todavía no estás dentro». Y esa noche, en el pasillo, oí la otra. «Lo que te distrae te ata.» El Maestro decía que la había aprendido de un hombre de paso, y ese hombre, de una mujer que barría debajo de un árbol. —Se vuelve, y por primera vez la mira—. Era tu frase, Lin.",
     "Lin no se mueve. No baja la cabeza. Dice:",
     "—Lo sé. Se la dije a otro, hace cuarenta años.",
     "—Entonces ya has hablado de esto.",
     "—Con quien ha querido escuchar.",
     "Teo asiente. No parece que tenga pensado perdonar nada. Tampoco parece que quiera hacerla pagar. Solo lo ha dicho, que es lo que le hacía falta.",
     "—He vuelto porque había sopa —dice, y por una vez no se sabe quién de los tres sonríe primero."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_04"
     }
    ]
   },
   "p5_03b": {
    "t": "El reloj",
    "txt": [
     "Te desabrochas la correa y se lo das. Teo lo coge con las dos manos, como a un animal pequeño. Mira la esfera y la acerca a la oreja un segundo, y lo deja sobre la mesa.",
     "No pregunta nada. Tú tampoco. Teo se queda mirando el segundero hasta que da la vuelta entera.",
     "—Mañana —dice, al cabo de un rato—. Mañana te cuento."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_04"
     }
    ]
   },
   "p5_04": {
    "t": "El hombre sin chaqueta",
    "txt": [
     "Está en el Mercado, al final de la tarde, cuando se recogen los toldos. De pie junto a un carro sin mercancía, con las manos en los bolsillos.",
     "Al principio no lo reconoces. Es la camisa: una camisa blanca, corriente, con una mancha de grasa en el puño. Sin chaqueta. Sin brillo, sin botones dorados, sin estrellas bordadas. Es un hombre de unos sesenta años con las ojeras hondas, un pelo que ya no está peinado, la cara ancha y de pronto muy cansada de una persona que ha ensayado mucho tiempo una sonrisa y que hoy, por lo que sea, no se la ha puesto.",
     "Se queda quieto cuando te ve. No sonríe. No dice nada. Es la primera vez que no habla primero.",
     "Lin ha salido de la Biblioteca. Se detiene a diez pasos. Y se oye, nítida, en el silencio del Mercado que se apaga, una sola palabra suya, dicha sin fuerza.",
     "—Mauro.",
     "Él cierra los ojos.",
     "—Maestra —dice.",
     "No hay más durante un rato. El viento mueve un toldo. Un perro cruza entre los carros.",
     "—Lo sabías —dice Lin.",
     "—Supe que estabas aquí cuando vi la escoba. —Hace un gesto con la cabeza hacia ella—. Siempre me ha pasado. Llego a un sitio y la veo, la escoba, y sé que estás en alguna parte del suelo.",
     "Se saca las manos de los bolsillos. Son manos que han dejado de ocuparse de nada.",
     "—No he venido a vender —dice, y es la primera cosa que dice sin sonreír—. Llevo sin chaqueta cuatro días. Se me ha roto. Lo cual es una manera de decirlo.",
     "Se vuelve hacia ti. Tarda en mirarte.",
     "—Sé lo de tu mandíbula, por si te lo preguntabas —dice—. No la leí en ti. La tengo igual. Tuve tu edad, yo. Y llegué a un sitio con un árbol, y la mujer que barría me enseñó una cosa que me quitó un peso de encima el primer día, y yo me creí todo lo demás.",
     "Lin no habla.",
     "—Me fui con ella en el bolsillo —continúa—. Y la enseñé. A mucha gente, durante muchos años. Con mi chaqueta, con mi sonrisa. Al principio me lo creía. Os lo juro, me lo creía. Y cuando dejé de creerlo ya cobraba por ello, que es un estado que se parece mucho a seguir creyéndolo.",
     "—¿Y tu madre? —dice Lin.",
     "Mauro baja la mirada. Pasa un segundo.",
     "—Me esperó. Me abrió la puerta, cuando volví. Estaba más vieja. No me preguntó nada. Me puso un plato. Y eso... —Se toca la sien con dos dedos—. Eso fue lo peor, que no me lo preguntara.",
     "La luz se va. Alguien, a lo lejos, enciende una lámpara.",
     "—No te pido nada —dice, a los dos—. Hace falta que lo sepáis. Es todo."
    ],
    "tam": "L",
    "ch": [
     {
      "l": "Acusarlo",
      "to": "p5_04a",
      "no": {
       "atajo": 1
      }
     },
     {
      "l": "Acusarlo",
      "to": "p5_04d",
      "si": {
       "atajo": 1
      }
     },
     {
      "l": "Escucharlo",
      "to": "p5_04b",
      "e": {
       "relacion": 1
      }
     },
     {
      "l": "Irte",
      "to": "p5_04c",
      "e": {
       "atencion": 1
      }
     }
    ]
   },
   "p5_04a": {
    "t": "Acusarlo",
    "txt": [
     "Rabia. La nombras antes de abrir la boca: caliente, en la nuca, con algo de vergüenza debajo. Nombrarla no la apaga; te deja un segundo para decidir qué haces con ella.",
     "—Casi me haces daño —dices.",
     "No era lo que pensabas decir. Sale con una fuerza de la que no sabías.",
     "—Me dijiste lo de mi mandíbula y casi te creo. Diez meses de no estar, y tú, con tu chaqueta, ofreciéndome arreglarlo en tres tardes. Tres. ¿Cuántos otros hay como yo?",
     "Mauro no se defiende. Lo mira Lin. Lo mira el viento. Te mira él, con un tipo de atención que no tenías registrada en su repertorio.",
     "—Muchos —dice—. No sé cuántos. Debería saberlo.",
     "—¿Y por qué lo haces?",
     "—Porque sé hacerlo. —Se mira el puño de la camisa y se frota la mancha de grasa con el pulgar; no sale—. Y porque a las ocho de la tarde siempre hay alguien esperando en una puerta.",
     "El enfado te deja, de golpe, y detrás no hay lo que esperabas. No hay alivio ni triunfo. Hay cansancio.",
     "Mauro no dice nada más. Se queda donde está, que es lo único que le queda por dar."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_05"
     }
    ]
   },
   "p5_04b": {
    "t": "Escucharlo",
    "txt": [
     "—¿Qué ocurrió después?",
     "La pregunta no la esperaba nadie, él menos. Mauro parpadea.",
     "—¿Cuándo?",
     "—Después de tu madre.",
     "Se sienta. En el suelo, sin más, de espaldas a un carro. Lin no se mueve, y tú, tras un momento, te sientas también, a un metro, con las rodillas dobladas.",
     "—Me quedé un mes —dice—. Dormía en el cuarto de siempre. Salía a por pan. Y una tarde, en el bar de la esquina, vi a un chico con la mandíbula apretada. —Sonríe un poco, y es una sonrisa corta, desprovista—. Y vi que le podía vender. Y se lo vendí. Y el mes siguiente me fui. Mi madre murió el año pasado. Fui al entierro con una chaqueta nueva.",
     "Lo cuenta sin darse pena. Como quien enumera cosas sobre una mesa.",
     "—No sé por qué te lo cuento —termina—. Es la primera vez que me preguntan sin querer algo.",
     "Lin sigue sin hablar. Pero se ha sentado también. En el suelo del Mercado, tres personas en círculo y ningún motivo, mientras alguien, lejos, canta una canción tan baja que podría ser el viento."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_05"
     }
    ]
   },
   "p5_04c": {
    "t": "Irte",
    "txt": [
     "No dices nada. Das la vuelta. Te vas por la pasarela con las manos en los bolsillos, sin correr, sin prisa, y notas la mirada de Mauro entre los omóplatos, sin ningún peso.",
     "Es una manera de decir que no es hoy. Cuando te aprietas la mandíbula, te das cuenta de que, desde el primer día, ha cambiado una cosa: ya no se te cierra sola. Eres tú.",
     "Detrás, a lo lejos, oyes a Lin decir una frase, y la voz de él, más baja, que contesta."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_05"
     }
    ]
   },
   "p5_04d": {
    "t": "Lo que aceptaste",
    "txt": [
     "—Me hiciste daño —dices.",
     "No era lo que pensabas decir. Sale con una fuerza de la que no sabías.",
     "—Me dijiste lo que quería oír y te dije que sí. Y después, cuando no servía, pensé que era culpa mía. Que no lo había hecho bien.",
     "Mauro no se defiende. Te mira con un tipo de atención que no tenías registrada en su repertorio.",
     "—Eso también te lo vendí —dice—. Va incluido. Si funciona, es el método; si no, eres tú.",
     "—Fui yo quien dijo que sí.",
     "—Dijiste que sí a lo que te conté. Lo que no te conté es cosa mía.",
     "Te quedas sin nada más que decir. No hay alivio, ni triunfo. Pero algo que llevabas encima desde aquel día ya no lo llevas entero: una parte se ha quedado ahí, en el suelo del Mercado, delante de él."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_05"
     }
    ]
   },
   "p5_05": {
    "t": "Mentira propia",
    "txt": [
     "No duermes. Te sientas en el borde de la rama, sobre el vacío, con los pies colgando, y sacas otra vez el teléfono. Es una cosa que haces ahora sin querer, igual que antes lo hacías sin parar.",
     "*Luego te llamo.*",
     "Cuentas. No las veces, que son muchas. Cuentas lo que había detrás.",
     "Detrás había una idea pequeña y eficaz, tan cómoda que durante diez meses te sirvió de suelo: *mientras no pare, no he elegido nada*. Mientras fueras deprisa, ninguna de las cosas que no hacías era una decisión tuya. No contestar a Noa no era dejar de contestar; era no tener tiempo. No tener tiempo no es culpa de nadie. Es una forma de no haber hecho nada, que es la única inocencia que quedaba a mano.",
     "Y debajo de esa, otra, más vieja, y de esa no sabes más: que si paras, no habrá nadie.",
     "Te acuerdas del mensaje cuarenta y siete. Solo leíste la primera línea, sin abrirlo: *Sé que no contestas, y no pasa nada, solo quiero que lo sepas.* Había más. Noa quería contarte algo, y tú viste que quería, y dejaste el teléfono boca abajo.",
     "No sabes qué era. Llevas meses sin saberlo, y esta noche no saberlo es más cruel que cualquier cosa que pudiera poner.",
     "Durante diez meses has estado diciendo que no podías. Y podías. Es esa la mentira. La que sostenía todo lo demás. No «estoy bien». *No puedo.*",
     "El árbol, debajo, empieza su respiración. Cuentas sin contar.",
     "Cuando te acuestas, tienes la mejilla húmeda y no recuerdas haber llorado. Te sorprende la limpieza que deja, parecida a la de haber puesto por fin una cosa en el suelo."
    ],
    "tam": "M",
    "e": {
     "criterio": 1,
     "relacion": 1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p5_06",
      "main": 1
     }
    ]
   },
   "p5_06": {
    "t": "Flores pequeñas",
    "txt": [
     "Por la mañana hay flores en la rama baja. Cuatro, cinco, pequeñas, blancas, de las que casi no se ven. Nadie las ha plantado. Nadie lo menciona.",
     "Teo las mira un rato desde el banco, con las manos en las rodillas. Nunca le habías visto esa manera de mirar sin que nada le pase por el bolígrafo. Se le mueven los labios. No dice lo que cuenta."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Abrir el cuaderno de la parte",
      "to": "p5_cuaderno",
      "main": 1
     }
    ]
   },
   "p5_cuaderno": {
    "t": "Cuaderno de la parte V",
    "txt": [
     {
      "q": [
       "**Cuaderno · Parte V · La Biblioteca y el Mercado**",
       "*Las cuatro piedras de todo lo dicho hasta aquí.*",
       "",
       "**Verde.** Preguntar quién lo dice, quién lo ha comprobado y quién gana si lo crees. Una muestra pequeña, sin comparación y contada solo por quien se quedó, casi no demuestra nada. Una frase repetida muchas veces no por eso tiene fuente. Respirar de forma muy intensa en grupo y a oscuras puede, en algunas personas, provocar crisis serias. Cuando alguien no duerme y no reconoce a la gente, se avisa a quien sabe: una médica, un servicio de urgencias.",
       "",
       "**Amarilla.** La duda sirve para que no te engañen, no para no dejarte querer.",
       "",
       "**Roja.** Que una flor dé visiones, que un número que sube pruebe que algo funciona, que alguien con un método hermoso no pueda hacer daño.",
       "",
       "**Negra.** Aislar a alguien de quien le llama «por su bien». Prácticas intensas en grupo, a oscuras, sin nadie que sepa cuidar.",
       "",
       "**Sin color:** lo que se dice cuando por fin se dice.",
       "",
       "Si alguien cerca no duerme, no reconoce a la gente o dice cosas que no tienen sentido, llama a urgencias (112) o a quien sepa. Si eres tú quien se hunde, 024."
      ]
     }
    ],
    "tam": "S",
    "fin": true,
    "ch": [
     {
      "l": "Pasar a la parte siguiente",
      "to": "p6_01",
      "main": 1
     }
    ]
   }
  }
 },
 {
  "id": "p6",
  "titulo": "VI · El fruto",
  "lugar": "El Bosque que cae",
  "inicio": "p6_01",
  "estado": "escrita",
  "escenas": {
   "p6_01": {
    "t": "El Bosque",
    "txt": [
     "Bajas del árbol por una escalera de cuerdas que alguien ha ido añadiendo durante generaciones, y en la última cuerda, con los pies a un palmo del suelo, ocurre. Lo primero es una hoja.",
     "Cae a tu lado. No hace ruido. Es roja con el borde parduzco, del tamaño de una mano, y se posa en el musgo con una suavidad que te hace pensar que no ha caído, que se ha apoyado. La miras. Levantas la vista.",
     "Otra. Otra. Un trazo de cobre desde las ramas hasta el suelo, diez, cincuenta, una lluvia lenta y sin viento. Todo el bosque está empezando a soltar lo que llevaba tanto tiempo agarrando. Las hojas se desprenden de una en una, y cada una, al pasar, brilla un segundo, como si recordara algo.",
     "—Son años —dice Lin.",
     "Ha bajado detrás de ti, con la escoba al hombro, y no la usa. Se queda mirando caer las hojas con la cara de haber esperado una cosa tanto tiempo que ya no recuerda cómo se reconoce.",
     "—Cada hoja que cae es una de las que quedaron colgadas. Tienen años dentro. No de los árboles: de la gente que pasó por aquí queriendo que algo cayera. Y no caía.",
     "Una pasa delante de tus ojos. Por un instante ves en ella algo: una cara, una mesa, una luz. Es un recuerdo, o la sombra de uno. Antes de que lo compruebes ha tocado el suelo.",
     "—¿Por qué ahora?",
     "—No lo sé. —Lin hace una pausa—. Puede que porque alguien ha dejado de apretar. Puede que sea el aire. No lo ha comprobado nadie, y no quiero que lo comprobéis: me gusta así.",
     "Te agachas y coges una. Pesa lo que pesa una hoja. La dejas otra vez donde estaba.",
     "Hay un olor a tierra mojada y a madera nueva, que no se parece a ningún otro, y que te llena el pecho por la parte de abajo, donde hace semanas que llevas respirando."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Seguir",
      "to": "p6_02"
     }
    ]
   },
   "p6_02": {
    "t": "El primer montón",
    "txt": [
     "Por la mañana la puerta de la casa baja no abre del todo. Hay una duna de hojas contra ella, a la altura de la cadera, seca por fuera y húmeda al fondo, y huele a tierra de debajo. En la calle la gente se ayuda con palas de madera, sin hablar mucho. Un crío con un cesto se zambulle en una pila y sale con una hoja en cada oreja.",
     "Lin mira cómo cunde el trabajo, con la escoba al hombro y sin usarla. Dice que esta vez no se barre, que se espera.",
     "—Hay cuatro cosas, si te cansas de esperar. Hoy puedes no.",
     "Dejas la pala apoyada en la pared, con media duna todavía por quitar, y no te buscas ninguna razón."
    ],
    "tam": "S",
    "hub": {
     "min": 2,
     "sale": "p6_03",
     "raices": [
      {
       "id": "imagen",
       "l": "Hablar con una imagen",
       "to": "p6_02a"
      },
      {
       "id": "umbral",
       "l": "El círculo",
       "to": "p6_02b"
      },
      {
       "id": "semanas",
       "l": "Seis semanas",
       "to": "p6_02c"
      },
      {
       "id": "devolver",
       "l": "Devolver",
       "to": "p6_02d"
      }
     ]
    }
   },
   "p6_02a": {
    "t": "Hablar con una imagen",
    "txt": [
     "En un hueco entre dos raíces vive una mujer que no tiene nada de especial. Ni gesto, ni voz. Vende papel. Sentada en un taburete, con una pila de hojas en blanco y un lápiz que se afila con los dientes.",
     "—Siéntate —dice—. Cuéntame qué le preguntarías al árbol, si hablara.",
     "—No habla.",
     "—No. Pero tú sí, y a veces conviene darle un sitio a lo que dirías si hablara.",
     "Te explica sin darle importancia. Hay una manera de hacerlo que consiste en imaginar a alguien (un árbol, una persona, un animal, lo que salga) y dejarle contestar por escrito, sin forzarlo. No porque ese alguien exista. Porque en el hueco entre lo que te preguntas y lo que te contestas, a veces, se cuela algo de lo que sabías y no habías dicho.",
     "—Se llama imaginación activa —dice—. Y es una Mirada con una luz y con un fallo. La luz: puede ayudar a oírse. El fallo: hay quien cree que lo que contesta la imagen es verdad de fuera. No es. Es tuyo. Lo que dice, lo has puesto tú, aunque no lo supieras.",
     "—¿Y si me da miedo lo que conteste?",
     "—Entonces escribe que te da miedo, y lo apartas. Y paras cuando quieras.",
     "Escribes. La primera pregunta que te sale es *¿qué esperas?*, y no la corriges, y la miras en el papel, un poco ridícula, con tu letra apretada.",
     "Cierras los ojos. Imaginas el tronco. Y la respuesta no viene como una voz: es una quietud con forma de frase.",
     "*No espero. Respiro.*",
     "Reconoces enseguida la frase. Es la de Lin, la de la cabaña, la de la primera cena. Te da un poco de rabia: era de esperar que lo que contestara una imagen del árbol fuera lo que ya te habían dicho. Pero la mujer del papel, que te ha visto la cara, sonríe un poco.",
     "—Pasa muchísimo. Casi siempre es algo que oíste. No pasa nada. Lo importante es la segunda línea. ¿Qué le contestas?",
     "Te quedas con el lápiz parado. Contestas:",
     "*Yo también.*",
     "La mujer del papel te quita la hoja, la dobla en cuatro sin leerla y la mete entre las otras."
    ],
    "tam": "L",
    "e": {
     "atencion": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p6_02"
     }
    ],
    "pausa": {
     "t": "Diálogo escrito",
     "min": 0,
     "txt": "Escribe una pregunta al árbol, y debajo lo primero que conteste en tu cabeza, sin corregirlo. Luego tu respuesta. Tres o cuatro líneas bastan.",
     "cuaderno": true
    }
   },
   "p6_02b": {
    "t": "El círculo",
    "txt": [
     "A las afueras del pueblo, bajo un techo de hojas que ya no están, hay un círculo de esterillas. Doce personas. Dos más, de pie, con un cuaderno, que no se sientan: son quienes llevan el círculo. Se oye un murmullo bajo.",
     "Lin está al borde, quieta, con la escoba apoyada en un árbol.",
     "—Este círculo lo hacen siempre igual —dice—. Con dos personas que lo conducen, que se han formado años, y que antes de empezar hablan con cada uno por separado. Sin eso, no entro. Con eso, a veces.",
     "Una de las facilitadoras te ve y se acerca. Es una mujer de mediana edad, de voz serena, con unas gafas colgadas del cuello.",
     "—Antes de nada tengo que preguntarte unas cosas —dice—. Tu salud. Si hay embarazo, problemas del corazón o de la tensión, epilepsia, algún episodio de los que dejan huella en la cabeza, ideas de hacerte daño. Y si tienes miedo, o si hace poco te ha ocurrido algo muy fuerte.",
     "Contestas. A algunas dices que no. A otras dices que sí, más o menos. Ella apunta, escucha y levanta la vista.",
     "—Hay gente a la que no le recomiendo hoy el círculo —dice, con mucha claridad—. A veces no es el momento, y a veces hace falta antes otra cosa; el círculo sigue siendo el mismo. Y nadie está obligado. Si no entras, no pasa nada. Y no se te dirá que es porque no estás «preparado».",
     "Hay una pausa.",
     "—Esto no se hace solo, ni en casa, ni con un vídeo, ni sin alguien que sepa. Esta es una Mirada que tiene su límite en el cuidado, que es lo que cuesta. Y no promete nada. Hay quien sale como si hubiera dormido; hay quien sale igual; y a algunos les remueve, y por eso estamos nosotros.",
     "Lin da un paso hacia el círculo. Te mira. Sin pedirte nada."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Entrar con Lin",
      "to": "p6_02b1",
      "e": {
       "relacion": 1
      }
     },
     {
      "l": "Quedarte fuera, cuidando las botas",
      "to": "p6_02b2",
      "e": {
       "atencion": 1
      }
     }
    ]
   },
   "p6_02b1": {
    "t": "Entrar con Lin",
    "txt": [
     "Te sientas junto a ella, en la esterilla del borde. No se cuenta lo que se hace en el círculo. Es una cosa que se oye y se siente por dentro, y no por fuera, y las palabras le sirven poco.",
     "Lo que se cuenta es lo que ves al salir. Gente sentada, con la cara limpia y los ojos hinchados. Alguien que se ríe sin motivo. Alguien que llora sin motivo. Una de las facilitadoras que pasa de uno en uno con vasos de agua. Lin, a tu lado, con la cabeza apoyada en las rodillas, de una edad que no le conocías.",
     "—Gracias por venir —dice, sin levantar la cabeza.",
     "—¿Por qué?",
     "—Hacía treinta años que no entraba a esto. Y no quería hacerlo sola."
    ],
    "tam": "S",
    "m": {
     "lin": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p6_02"
     }
    ]
   },
   "p6_02b2": {
    "t": "Cuidar las botas",
    "txt": [
     "Te quedas fuera. Recoges las botas de los que han entrado, las alineas con cuidado, y te sientas en un tocón a mirar el cielo sin hojas, entre las hojas que caen.",
     "Pasa mucho tiempo. Escuchas lo que llega desde el círculo: un murmullo, un llanto, una risa. Y entre todo eso, una respiración tranquila, la tuya, que no sabes a qué ritmo va.",
     "Cuando salen, alguien te da las gracias por las botas. Es muy poco. Lo guardas como si no lo fuera."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Volver",
      "to": "p6_02"
     }
    ]
   },
   "p6_02c": {
    "t": "Seis semanas",
    "txt": [
     "Las seis semanas empiezan sin que nadie las llame así, un día en que te levantas antes que el sol y sales a la puerta de la casa baja que te han dado, entre hojas que caen, y haces un movimiento lento, el primero que te sale, y luego otro, y notas que los pies se asientan en un suelo que ahora es de hojas blandas y no de corteza, y a la tercera hoja que te cae en el cuello lo dejas, porque tienes frío y has dormido mal y te parece una tontería; esa es la primera semana, que pasa entre desayunos de pan duro, cuencos de agua caliente, pasos hasta la fuente y un gallo que canta a las cuatro y cuarto, siempre y cuarto, y del que nadie en el pueblo se hace responsable; la segunda trae un día de lluvia que dura cuatro, y los pasas dentro, con Teo al otro lado de la mesa, que ya no escribe y se pasa de dedo en dedo la piedrecita de Lin, y con Mauro al otro lado del cristal, que cada mañana se queda de pie junto a la fuente sin pedir nada y sin que nadie le diga que se vaya, y el tercer día de lluvia le tiras un trapo a la cabeza a Teo por el ruido de la piedrecita, por nada, y le pides perdón, y él dice que no se ha enterado, y es mentira; en la tercera semana te aburres con un aburrimiento nuevo, de los que tienen fondo, tanto que cuentas los nudos de la pared, que son ciento doce o ciento catorce según el día, y un mediodía lloras de rabia porque la leña está húmeda y no prende, y no es por la leña, y luego prende; hay mañanas en que el cuerpo te avisa antes que tú y mañanas en que no te avisa de nada y te sientas encima de tu propio cuenco, y una en que despiertas con la mandíbula suelta y la vuelves a apretar para comprobar que sigue; en la cuarta la tristeza vuelve, una tarde, sin motivo, y la dejas estar, le buscas el sitio, que es el pecho, arriba, por las clavículas, y lloras media hora y luego te lavas la cara y vas a por leña, que sigue húmeda, porque nadie te prometió que arreglar lo de dentro arreglara lo de fuera; la quinta es la de una vecina que te enseña a hacer un nudo para los cestos y lo haces mal veintitrés veces, y la vecina dice «ya», y entiendes que el «ya» era para la veintitrés; y la sexta no la cuentas porque no recuerdas qué pasó, salvo unas mañanas de sol bajo entre los troncos y el pelo mojado de alguien que se lo lava en la fuente, y un día, sin ceremonia, estar donde estás."
    ],
    "tam": "L",
    "e": {
     "aliento": 1,
     "raiz": 1
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p6_02"
     }
    ]
   },
   "p6_02d": {
    "t": "Devolver",
    "txt": [
     "A la puerta de tu casa baja, en el hueco entre el umbral y el camino, crece una planta que has pisado cuarenta veces. Hojas anchas, con nervios paralelos, una espiga fina que sale del centro. No sabes cómo se llama. Es lo que más te sorprende: que lo que has visto cada día no tiene nombre para ti.",
     "Una mujer pasa con un cesto. Ve cómo la miras.",
     "—Llantén —dice, sin parar—. Si te cortas, lo machacas y se lo pones. Dicen. Amarilla. Se le tiene cariño.",
     "Y sigue. Es la Mirada de la Devolución, aunque no se presenta. Más tarde te enteras: no se dedica a nada, vive en una casa vecina y de vez en cuando recuerda a los recién llegados cómo se llama lo que pisan.",
     "Esa tarde te lo aprendes. Llantén. Lo dices dos veces en voz alta y notas, raro, que se te ablanda la lengua con la palabra. Cuando te cruzas con la planta, tienes algo que decirle, no ya una cosa que pisar.",
     "Más tarde coges un cuenco de agua y la riegas, a mano, un poco. Parece tonto, y es tonto, y a la vez se te asienta algo en el pecho, un saldo que se equilibra por un momento.",
     "La mujer del cesto, que lo ha visto desde lejos, no hace ningún gesto. Al pasar, dice:",
     "—No sirve para nada.",
     "—Ya.",
     "—Es lo más serio que se hace aquí. —Se detiene un segundo—. Eso sí: no promete poderes. Si alguien te dice que devolver te da poderes, es que te lo quiere cobrar."
    ],
    "tam": "M",
    "e": {
     "relacion": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p6_02"
     }
    ],
    "pausa": {
     "t": "Una línea de gratitud",
     "min": 0,
     "txt": "Escribe una línea: algo que has recibido hoy, de quien sea, y qué podrías devolver. No tiene que ser grande.",
     "cuaderno": true
    }
   },
   "p6_03": {
    "t": "Mauro",
    "txt": [
     "Mauro viene a pedirte una cosa, y lo hace de pie, con la escoba en la mano, que alguien le ha prestado. No hay chaqueta. No hay sonrisa para quien no está.",
     "—Una cosa pequeña —dice—. Sé que no tengo derecho. Déjame barrer el trozo de camino que va de aquí a la fuente. No hace falta que me lo agradezcas. Ni que me mires.",
     "Pides con los ojos a Lin lo que no te corresponde pedir.",
     "Lin lleva un buen rato apoyada en una pared, mirando las hojas caer. Se coge el borde del delantal con dos dedos.",
     "—El lado norte —dice—. Ya está medio barrido. Y por la tarde me enseñas cómo has aprendido a hacerlo tan mal.",
     "No hay perdón. No hay absolución. Mauro baja la cabeza, y se va con la escoba por el camino, y barre."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p6_03a",
      "si": {
       "mdormir": 1
      }
     },
     {
      "l": "Seguir",
      "to": "p6_03b",
      "si": {
       "mcalmar": 1
      },
      "no": {
       "mdormir": 1
      }
     },
     {
      "l": "Seguir",
      "to": "p6_03c",
      "no": [
       {
        "mdormir": 1
       },
       {
        "mcalmar": 1
       }
      ]
     }
    ]
   },
   "p6_03a": {
    "t": "Para dormir",
    "txt": [
     "—Viniste para dormir —dice Lin, cuando de Mauro ya solo queda el ruido de la escoba—. Me acuerdo.",
     "—Sí.",
     "—¿Y?",
     "Haces la cuenta. Anoche. La anterior. Las que no, que también las hubo.",
     "—Duermo. Casi siempre.",
     "—Casi siempre está bien —dice Lin—. Si me dices siempre, te saco la roja.",
     "No añades que lo que no te dejaba dormir tenía nombre. Lin tampoco lo pregunta."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p6_04"
     }
    ]
   },
   "p6_03b": {
    "t": "Para calmarte",
    "txt": [
     "—Viniste para calmarte —dice Lin, cuando de Mauro ya solo queda el ruido de la escoba—. Me acuerdo.",
     "—No sé si lo he conseguido.",
     "—¿Qué notas?",
     "Buscas. Las rodillas, flojas. La mandíbula, en su sitio. Y debajo, una cosa que no está en calma y que ya no te hace correr.",
     "—Que no se ha ido —dices—. Y que me puedo quedar.",
     "Lin asiente despacio.",
     "—Eso dura más."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p6_04"
     }
    ]
   },
   "p6_03c": {
    "t": "Por curiosidad",
    "txt": [
     "—Dijiste que venías por curiosidad —dice Lin, cuando de Mauro ya solo queda el ruido de la escoba—. Me acuerdo.",
     "—No era verdad.",
     "—Ya. —Lo dice sin reproche—. ¿Y ahora?",
     "Una hoja cae entre las dos sombras. La miras hasta que toca el suelo.",
     "—Ahora sí.",
     "—¿De qué?",
     "—De lo que me van a contestar.",
     "No dices quién. Lin mira hacia tu bolsillo, un segundo, y luego hacia otro lado."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir",
      "to": "p6_04"
     }
    ]
   },
   "p6_04": {
    "t": "Despedidas",
    "txt": [
     "Hay un momento, en todos los sitios donde se ha estado, en que se sabe que ya está. No hay anuncio. Es una tarde cualquiera, con hojas, y de repente tu cuerpo sabe que mañana no es aquí."
    ],
    "tam": "S",
    "hub": {
     "min": 2,
     "sale": "p6_05",
     "raices": [
      {
       "id": "teo",
       "l": "Teo",
       "to": "p6_04t"
      },
      {
       "id": "lin",
       "l": "Lin",
       "to": "p6_04l"
      },
      {
       "id": "mauro",
       "l": "Mauro",
       "to": "p6_04m"
      }
     ]
    }
   },
   "p6_04l": {
    "t": "Lin barre",
    "txt": [
     "Lin barre. Por supuesto. Barre las hojas del suelo del Bosque, que se acumulan más deprisa de lo que ella las quita, y es evidente que sabe que es inútil, y que sigue.",
     "—Me quedo —dice, antes de que preguntes—. Vuelvo al Claro. Hay que barrer el suelo bajo el árbol hasta que llegue alguien.",
     "—Podrías dejarlo.",
     "—Podría. —No se detiene—. Es lo único que sé hacer sin hacer daño. Con eso me conformo. Y no es una penitencia: lo era, al principio. Ahora creo que se parece más a una casa.",
     "Hay un silencio.",
     "—¿Qué quieres que te diga? —pregunta, mirándote por fin—. ¿Una frase para el camino? No tengo. Las que tuve las acabo de repasar y estoy mirando una por una a ver cuál se queda. —Hace una mueca—. Las tres preguntas. Te las llevas. Quién lo dice, quién lo ha comprobado, quién gana. Y una cuarta, que añado hoy y que es mía y no está comprobada, así que ponle la piedra que quieras.",
     "—¿Cuál?",
     "—¿Quién te está esperando?",
     "No lo dices en voz alta. Te llevas el papel."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Volver",
      "to": "p6_04"
     }
    ]
   },
   "p6_04m": {
    "t": "Mauro, otra vez",
    "txt": [
     "Barre. Al verte, no deja de barrer. Hay algo en su manera de moverse que ha cambiado: ya no pone el cuerpo en una pose; el cuerpo, sencillamente, está.",
     "—No me vengas a decir nada —dice.",
     "—No iba a decirte nada.",
     "—Mejor. —Hace un montoncito de hojas con la escoba y lo mira, satisfecho, un segundo—. Mi madre decía que lo único honesto que hay en un trabajo es el resultado. Pues mira, un montón.",
     "Se ríe de verdad. No es una risa que hayas oído nunca. Después deja de reírse y te mira con unos ojos que no son de nadie con chaqueta.",
     "—Si hablas con alguien que tenga mi cara —dice—, díselo. Que no se vaya con lo primero que le ofrezcan. —Vuelve a barrer—. Y que se coma lo que le pongan.",
     "Lo guardas."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Volver",
      "to": "p6_04"
     }
    ]
   },
   "p6_04t": {
    "t": "Teo",
    "txt": [
     "Lo encuentras sentado en el escalón de su casa, con la pierna temblando. No la detiene. No la apunta. La mira, a veces, con interés.",
     "—Me han dicho que te vas.",
     "—Mañana.",
     "—Yo me quedo un tiempo. Quiero ver cómo se acaban de caer las hojas. —Se rasca la nariz—. Si algún día llego a escribir algo, no será un cuaderno. Será una carta. Una cosa corta, a mi madre, que ya sé que contestará.",
     "Te sientas a su lado, en el escalón. La pierna le tiembla contra la tuya, y las hojas caen, y ninguno de los dos dice nada durante un rato largo.",
     "—Gracias por haberme cuidado el reloj —dice, al fin.",
     "—Era lo único tuyo que no te ataba.",
     "—Sí —dice Teo—. Eso también lo he pensado.",
     "Te da la mano. Nunca lo había hecho. Es una mano normal, seca, ligera, que aprieta justo lo necesario."
    ],
    "tam": "M",
    "e": {
     "relacion": 1
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p6_04"
     }
    ]
   },
   "p6_05": {
    "t": "La manivela",
    "txt": [
     "La noche antes de irte, en la cabaña que Lin ha hecho montar en el Bosque porque no concibe un sitio sin una, sacas el cargador de la mochila. Hace mucho que no lo tocabas. Lo desenrollas despacio, como cuando se desata un nudo que se hizo hace años.",
     "Lin está sentada a la mesa. No dice nada. Te empuja la linterna con la manivela, que tiene un cable corto al lado, y se vuelve a mirar por la ventana.",
     "Giras. Es una manivela dura, con un tirón que se nota en el hombro. Zumba. Los dedos de la mano que no gira te hormiguean un poco, porque has respirado deprisa, y los dejas, y al poco el cuerpo se asienta. Treinta vueltas. Cuarenta. En la pantalla del teléfono, tras un largo rato, aparece una línea roja, y luego un círculo, y luego la manzana, o el logo, o lo que fuera: el signo de que algo en la máquina se acuerda de ti.",
     "Cuando se enciende, tardas en mirarlo. Pasan segundos. Cuentas, sin querer, hasta cuarenta.",
     "Después lo miras.",
     "Sesenta y un mensajes. Y once más, que no estaban. No tienes cobertura: lo que ves es lo que había llegado antes de apagarse. Aun así, entre los once, la fecha de ayer. No sabes cómo. Quizá un rastro del árbol, quizá un fallo. No lo investigas.",
     "Abres el cuarenta y siete. Lo lees entero.",
     "*Sé que no contestas, y no pasa nada, solo quiero que lo sepas: me voy a otra ciudad, a seiscientos kilómetros. Me han dado el trabajo. Estoy un poco asustada y un poco contenta, y quería contártelo a ti porque a ti siempre te cuento las cosas antes que a nadie. Por si te apetece escribirme. Por si no. Sigo siendo la misma.*",
     "Lo lees una vez. Lo lees otra. El pecho. Está ahí; no te dices nada acerca de lo que es.",
     "Después escribes."
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Escribir «Estoy aquí. No estoy bien. ¿Puedo llamarte?»",
      "to": "p6_cuaderno",
      "e": {
       "relacion": 1
      }
     },
     {
      "l": "Escribir «Perdona. Te cuento.»",
      "to": "p6_cuaderno",
      "e": {
       "relacion": 1
      }
     },
     {
      "l": "Escribir «Hola.»",
      "to": "p6_cuaderno",
      "e": {
       "relacion": 1
      }
     }
    ],
    "pausa": {
     "t": "Una línea para Noa",
     "min": 0,
     "txt": "Escribe aquí la línea que le escribirías, aunque no sepas aún si la enviarás.",
     "cuaderno": true
    }
   },
   "p6_cuaderno": {
    "t": "Cuaderno de la parte VI y apéndice de verdad",
    "txt": [
     {
      "q": [
       "**Cuaderno · Parte VI · El Bosque que cae**",
       "",
       "**Apéndice de verdad.** Lo que se ha dicho en el libro, con su piedra.",
       "",
       "**Verde.** Los síntomas que da la respiración forzada (mareo, hormigueo, desmayo) no son «señal de que funciona»: son señal de que el cuerpo está pasando un mal rato. Las señales de un maestro que aísla (no dejar preguntar; apartar de quien te quiere; culpar siempre al alumno; secreto) son reconocibles y se pueden nombrar. Una muestra pequeña, sin comparación, no demuestra casi nada.",
       "",
       "**Amarilla.** Respirar despacio y sin forzar por la nariz suele aflojar el cuerpo. Movimiento lento al setenta por ciento, sin dolor. Nombrar con detalle lo que se siente. Atención sostenida sin retener el aire. Escribir los sueños. Agradecer y devolver. El cuerpo avisa, aunque estar en calma no es sinónimo de estar bien.",
       "",
       "**Roja.** Que el árbol espere o escuche. Que los sueños predigan. Que cada emoción sea un órgano, y que una planta, sola, cure el ánimo. Que una flor dé visiones. Que devolver dé poderes.",
       "",
       "**Negra.** La respiración forzada hasta el hormigueo. El frío extremo con respiración intensa. Una noche sin dormir mirando una llama. El ejercicio del «yo» en solitario y con duelo o hundimiento. Un círculo intenso sin quien sepa cuidar. Cualquier cosa que te pida cortar con quien te quiere.",
       "",
       "**Sin color:** lo que se escribe una noche, en un teléfono que acaba de encenderse.",
       "",
       "*Las tres preguntas de Lin, y una cuarta:* quién lo dice · quién lo ha comprobado · quién gana si lo crees · quién te está esperando.",
       "",
       "Esto es una historia de estudio, no consejo médico. Si algo en ti duele de verdad, habla con alguien de confianza o con un profesional. En España: **112** (urgencias) y **024** (conducta suicida, 24 horas, gratuito)."
      ]
     }
    ],
    "tam": "M",
    "ch": [
     {
      "l": "Mirar el árbol",
      "to": "p6_final"
     }
    ]
   },
   "p6_fA": {
    "t": "Hojas verdes",
    "txt": [
     "La pared está tibia. Muy abajo, el roce de siempre, de tela grande que alguien arrastra sin ganas, y se hincha, y se hincha, y la corteza se mueve un milímetro contra tu mejilla.",
     "Abres los ojos hacia arriba. En la rama más baja, a una altura que antes no habrías visto, hay hojas. Verdes. Pocas, seis o siete, con ese verde que parece mojado. No las tocas. No las cuentas. Alguien, en algún sitio, las anotará.",
     "El árbol exhala.",
     "Cuentas. Uno. Dos. Pierdes la cuenta.",
     "No empiezas otra vez."
    ],
    "tam": "S",
    "fin": true
   },
   "p6_fB": {
    "t": "Por dentro",
    "txt": [
     "Cierras los ojos y el tronco, que de fuera es una pared, se abre por dentro. No hay nada que ver y lo ves. Anillos, uno dentro de otro, un pasillo tibio en cada uno, nudos que alumbran como lámparas. No hay mesa. No hay teléfono. No hay nadie esperando. Es una sala sin deuda.",
     "Entiendes, sin palabras, que el árbol jamás esperó. Que era quien lo miraba, desde abajo, con la cabeza echada hacia atrás, quien esperaba que dejara de ser una pared.",
     "Cuando lo dejas de buscar, respira.",
     "Cuentas. Uno. Dos. Pierdes la cuenta.",
     "No empiezas otra vez."
    ],
    "tam": "S",
    "fin": true
   },
   "p6_fC": {
    "t": "Un nombre",
    "txt": [
     "Al pie del tronco, entre dos raíces, donde ayer no había nada, crece una planta de hojas anchas con una espiga fina en el centro. Te agachas. Dices un nombre en voz baja, el suyo o el que te sale, y no te contesta, claro, y el suelo, de todas maneras, parece un poco más tuyo.",
     "Hay un valle detrás de ti. Teo, con una carta a medio escribir. Berta, con sus lentejas. Tomasa, con una raíz. Un hombre barriendo el lado norte de algo. Una mujer a seiscientos kilómetros, con un teléfono boca abajo sobre una mesa.",
     "No los nombras. No hace falta: están.",
     "El árbol respira.",
     "Cuentas. Uno. Dos. Pierdes la cuenta.",
     "No empiezas otra vez."
    ],
    "tam": "S",
    "fin": true
   },
   "p6_fD": {
    "t": "Lo que hay",
    "txt": [
     "No has conseguido ninguna de las tres cosas que querías conseguir, y estás aquí. Sin hojas verdes. Sin ver lo que hay dentro. Sin saber a quién esperas.",
     "Pero la corteza está tibia contra tu mejilla, y el suelo bajo los pies es el que es, y el árbol se hincha una vez y se deshincha otra, y tú estás en medio, entre la subida y la bajada, como una cosa que cabe.",
     "Cuentas. Uno. Dos. Pierdes la cuenta.",
     "No empiezas otra vez."
    ],
    "tam": "S",
    "fin": true
   },
   "p6_final": {
    "t": "Mirar el árbol",
    "txt": [
     "Por la mañana, antes de que nadie se levante, vuelves al Claro. Es un día largo de camino, o lo parece, y no lo cuentas.",
     "El Claro está igual. El tronco, la tierra pisada, la cabaña de Lin con la chimenea apagada. Todavía no ha llegado nadie. Las hojas, de camino, siguieron cayendo, y aquí también ha empezado: unas pocas, rojas, sobre el círculo de tierra.",
     "Te quedas de pie. Eres un cuerpo en un sitio, con las rodillas flojas y los pies bien puestos. En el bolsillo, un teléfono encendido. No suena. Todavía no hay cobertura. En la bandeja de salida, un mensaje dice *pendiente*.",
     "Apoyas la oreja en la corteza."
    ],
    "tam": "S",
    "ch": [
     {
      "l": "Seguir mirando",
      "to": "p6_fA",
      "si": {
       "raiz": 3,
       "aliento": 3
      }
     },
     {
      "l": "Seguir mirando",
      "to": "p6_fB",
      "si": {
       "criterio": 10,
       "atencion": 8
      },
      "no": {
       "raiz": 3,
       "aliento": 3
      }
     },
     {
      "l": "Seguir mirando",
      "to": "p6_fC",
      "si": {
       "relacion": 6
      },
      "no": [
       {
        "raiz": 3,
        "aliento": 3
       },
       {
        "criterio": 10,
        "atencion": 8
       }
      ]
     },
     {
      "l": "Seguir mirando",
      "to": "p6_fD",
      "no": [
       {
        "raiz": 3,
        "aliento": 3
       },
       {
        "criterio": 10,
        "atencion": 8
       },
       {
        "relacion": 6
       }
      ]
     }
    ]
   }
  }
 }
];
