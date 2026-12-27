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
     "La termina. Tarda. Cuando levanta la cabeza tiene la cara de quien ha dormido poco y mal y ya no se esfuerza en disimularlo.",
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
     "Sigue barriendo. Notas que la mandíbula se te ha aflojado, solo un poco, sin pedirte permiso. No te ha preguntado nada que tengas que defender.",
     "Se hace de noche del todo mientras habla. Lin deja la escoba apoyada en el tronco, coge la linterna con las dos manos y gira la manivela. Zumba como un insecto grande. Cuenta las vueltas moviendo los labios, veinte, veintiuna, y cuando para, el cristal se pone amarillo y alumbra un círculo de suelo del tamaño de una mesa. Dentro del círculo, a la altura de las raíces, donde el tronco se ensancha y forma una especie de banco, hay cuatro piedras en fila.",
     "Una verde, del tamaño de un puño, pulida por las manos de mucha gente. Una amarilla con una grieta que la cruza de punta a punta. Una roja, áspera, de las que no se agarran bien. Y una negra, pequeña, como una nuez, en la que los ojos no se quedan. Resbalan. Te descubres mirando otra cosa y no recuerdas haberla dejado.",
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
     "—Amarilla. No porque sea mentira. Hay gente que lo ha mirado con cuidado, pero poca y con poca gente, y a ti puede servirte o no. Yo la tengo en verde, porque la he probado mucho. Tú, de momento, en amarilla. Esa es la gracia: que cada uno tiene su color, y que hay que decir en voz alta cuál es.",
     "Tercer dedo.",
     "—El árbol te escucha cuando estás tranquilo.",
     "No contestas enseguida. Miras la piedra roja. Miras el tronco, que sube y sube hasta que se acaba la luz de la linterna y empieza lo que sea que haya arriba.",
     "—Roja.",
     "—Roja. Lo dice todo el mundo y no lo ha comprobado nadie. Sigue siendo bonito. Pero no se construye nada encima.",
     "Un ruido entre las raíces. Teo ha dejado el tocón y se ha acercado sin que lo oyeras, con la libreta abierta contra el pecho. No dice nada. Escribe, y tienes la sensación de que acaba de anotar tus tres respuestas y el tiempo que has tardado en cada una.",
     "—¿Y la negra? —preguntas.",
     "Lin no mira la piedra. Mira hacia el bosque, con la expresión de quien oye un ruido lejano que no le gusta.",
     "—La negra no se toca. Ni yo la toco. Sirve para saber que está.",
     "—Toca una —dice—. La primera que se te vaya la mano."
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
     "—Eso. Un palmo está bien. Más cerca no, y menos aún sola. —Gira la manivela otra vez, dos vueltas—. Elige otra, anda. Me quedo mirando contigo mientras eliges."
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
    "t": "Cuatro cosas pequeñas",
    "txt": [
     "Duermes en el porche de una cabaña que huele a leña mojada, sin sueños que recuerdes, y te despiertas con la mandíbula otra vez apretada, como si durante la noche te hubieran vuelto a ponerla en su sitio.",
     "Lin ya está barriendo. Dice que hay cuatro cosas pequeñas y que con dos basta, las que sean, en el orden que sea. Que tampoco hay prisa, pero que ella tiene tendencia a decirlo mal y que Teo se lo ha hecho notar."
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
     "Primero no oyes nada. La corteza está fría por fuera y tibia un poco más adentro, como si la temperatura estuviera guardada y hubiera que esperar a que llegara. Luego, muy abajo, un roce largo, como el de una tela grande que alguien arrastra sin ganas. Se acaba. Y entonces la pared se mueve contra tu mejilla, un milímetro, no más: se ha hinchado.",
     "—Uno —susurra Teo.",
     "Se hincha durante bastante rato. Cuentas con él. A los dieciséis o diecisiete la pared se detiene, aguanta apenas un instante, y después empieza a bajar, más despacio que subió, con ese roce otra vez.",
     "—Cuarenta —dice Teo, en cuanto el árbol termina—. Treinta y nueve con viento. Lo he medido siete veces.",
     "Lo intentas por tu cuenta. Uno. Dos. Mientras cuentas el árbol sube; a la mitad ya estás pensando en otra cosa, en algo del teléfono que no tiene batería, en si habrá sonado, y cuando vuelves el árbol ya baja y no sabes cuántos van. Pierdes la cuenta.",
     "Nadie te regaña. Teo anota algo.",
     "Vuelves a apoyar la mejilla. No empiezas de uno: esperas a que la pared suba otra vez y empiezas ahí, con ella, mitad de cuenta, mitad de oído. Notas que lo tuyo no baja hasta el abdomen; se queda en el pecho, a la altura de las clavículas. Pero ahora sube y baja en un tiempo parecido al del tronco, solo un poco, lo suficiente para que el hueco que tenías debajo de las costillas se note un poco más pequeño.",
     "Lin, a cierta distancia, barre."
    ],
    "tam": "M",
    "e": {
     "aliento": 1
    },
    "pausa": {
     "t": "Respirar sin forzar",
     "min": 3,
     "txt": "Por la nariz, hacia el abdomen, sin retener el aire ni forzarlo. Si notas mareo o hormigueo, para y respira como siempre."
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p1_05"
     }
    ]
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
     "Os ponéis. Tú notas los pies sobre la tierra como notarías una mano que te toca sin avisar: están ahí, y llevan ahí desde que naciste, pero rara vez los has sentido los dos a la vez. El izquierdo pisa más. El derecho se agarra a los dedos, como si fuera a salir corriendo.",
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
    "pausa": {
     "t": "Estar de pie",
     "min": 5,
     "txt": "Rodillas flojas, hombros sueltos, mirada suave y sin fijar. Notar el peso en los pies. Si te mareas, siéntate."
    },
    "ch": [
     {
      "l": "Volver",
      "to": "p1_05"
     }
    ]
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
     "Te sientas en el suelo. Teo se ha quedado a unos pasos, con la libreta cerrada; por una vez no te mira con los ojos del que apunta, sino con los del que espera que alguien lo haga bien porque a él no le salió.",
     "Buscas. No sabes qué buscar, pero el cuerpo sí; se te va la atención sola hacia abajo, un poco a la izquierda, debajo de las costillas. Ahí hay algo.",
     "—Una bola.",
     "—¿De qué tamaño?",
     "—De... una nuez.",
     "—¿Por dentro o por fuera?",
     "La pregunta es absurda y, a la vez, tiene respuesta. Por fuera está caliente. Por dentro, no: por dentro es un frío compacto, como una piedra que alguien dejó mucho tiempo en la sombra.",
     "—Caliente por fuera. Frío por dentro.",
     "—¿Se mueve?",
     "—No. —Esperas—. Sí. Cuando lo miro, se aprieta.",
     "—¿Duele?",
     "—No. Aprieta.",
     "Lin asiente despacio. No dice «ya está», ni «bien», ni nada que lo cierre. Se agacha, recoge una piedrecita que se le ha caído del bolsillo, y se la guarda.",
     "—Eso es lo que hay —dice—. Con eso se trabaja. Nervios lo ha dicho todo el mundo.",
     "Sigues sintiendo el nudo. Ahora lo notas más pequeño, o más lejos; o ya no está en la nuez, sino en el sitio donde estaba la nuez, que no es lo mismo. No sabrías explicarlo. No hace falta."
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
     "No ha dicho en ningún momento que haya nada que pueda salir mal. Lo notas porque lo ha dicho todo con tanta soltura que su ausencia casi se oye, como un diente que falta.",
     "Te ha leído bien. Ese es el problema. Lo de la mandíbula es verdad, lo de los meses es verdad, y lo de que sientes el cuerpo como una casa con las ventanas cerradas es lo que querrías oír. Te hormiguea algo en la nuca. Quieres que sea cierto antes de saber si lo es.",
     "Lin no ha dicho nada. Tiene el cepillo cogido con las dos manos, y los nudillos le han cambiado de color.",
     "—Si quieres, ahora mismo —dice el hombre, y baja la voz, que es lo que hace quien ofrece de verdad—. Una ronda. Una sola. Para que lo notes y luego decidas.",
     "Teo se ha puesto de pie sin que lo oigas. Está a tu lado. Tiene la libreta cerrada y la cara de quien ha visto antes este número, en otro sitio, con otra chaqueta.",
     "—Yo no me creería nada hasta preguntar quién lo ha comprobado —dice, bajo.",
     "—¿Y tú quién eres, un inspector? —dice el hombre, riendo, sin quitarte los ojos de encima.",
     "Nadie contesta. Se oye el árbol, muy bajo, que ya está en su exhalación.",
     "Notas la mandíbula. Notas que llevas rato conteniendo algo, y que no es aire."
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
    "t": "Quién lo ha comprobado",
    "txt": [
     "—¿Quién lo ha comprobado? —dices.",
     "Es lo primero que sale, y sale en una voz que no es tuya del todo, algo más baja. El hombre ladea la cabeza, con el gesto de quien ha oído algo gracioso y sabe que no puede reírse.",
     "—Lo he comprobado yo. Con mi cuerpo. Y mucha gente.",
     "—¿Cuánta?",
     "—Muchísima.",
     "—¿Con nombre?",
     "—Gente de verdad. —Sonríe, y la sonrisa llega tarde—. No te voy a dar nombres, porque son cosas privadas, pero te aseguro...",
     "—¿Quién gana si me lo creo?",
     "Teo no ha dicho nada. Ha sacado la libreta y apunta, con la letra que le sale cuando no está de acuerdo con nadie: pequeña, apretada.",
     "—Yo no gano nada. Solo quiero ayudar.",
     "—Tres tardes —dice Lin, desde atrás.",
     "—Es lo justo. Se da tiempo a cambio de transformación.",
     "—Tres tardes —repite Lin, sin cambiar de tono—. Que es lo que le queda a quien llega sin fuerzas. Si fuera gratis, no te harían falta las tardes.",
     "El hombre se encoge de hombros con una gracia que ya no te llega. Te mira un momento más, y ves que en sus ojos hay otra cosa, de pronto: no enfado, sino cálculo, como quien reordena un listado. Da media vuelta. La chaqueta cambia de color con cada paso, hasta que el bosque se la traga y solo queda un destello verde, que dura un rato más de lo necesario.",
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
    "t": "Las tres preguntas, otra vez",
    "txt": [
     "Esa noche, en el porche, Lin saca el papel doblado y te lo vuelve a dar, que ya lo tenías, y se lo devuelves, y vuelve a dártelo. Es una manera de decir que es tuyo.",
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
     "—Dice la gente —dice Lin al cabo de un rato— que el árbol espera.",
     "—¿Espera qué? —pregunta Teo.",
     "—Eso. Lleva tanto tiempo sin hojas que la gente piensa que espera algo. El deshielo, el verano, a alguien. Hay quien viene y se queda mirando arriba, a ver si pasa. —Parte el pan—. Yo llevo cuarenta años barriendo debajo. No he visto que espere. Lo que he visto es que respira. Cada cuarenta segundos, treinta y nueve con viento. Eso lo ha comprobado Teo con su reloj, y a mí no me cuesta creerlo.",
     "—Me ha costado siete veces —dice Teo.",
     "—Lo que esperan es los que miran. El árbol, no lo sé. Nadie se lo ha preguntado de una manera que contestara.",
     "Lo dice sin pena. Después se levanta a por más caldo.",
     "Fuera, el árbol respira. Desde la mesa no se oye, pero la llama de la linterna tiembla una vez cada cuarenta segundos, y has estado un rato contando, y ahora, cuando te das cuenta, no sabes qué cuenta es."
    ],
    "tam": "M",
    "pausa": {
     "t": "Una línea del día",
     "min": 0,
     "txt": "Escribe una sola línea: qué notas ahora en el cuerpo y cómo respiras.",
     "cuaderno": true
    },
    "ch": [
     {
      "l": "Seguir",
      "to": "p1_09"
     }
    ]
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
    "fin": true
   }
  }
 },
 {
  "id": "p2",
  "titulo": "II · Echar raíces",
  "lugar": "Las Galerías",
  "estado": "pronto"
 },
 {
  "id": "p3",
  "titulo": "III · El tronco y los ríos",
  "lugar": "El Tronco",
  "estado": "pronto"
 },
 {
  "id": "p4",
  "titulo": "IV · Las ramas se abren",
  "lugar": "La Copa",
  "estado": "pronto"
 },
 {
  "id": "p5",
  "titulo": "V · La flor del criterio",
  "lugar": "La Biblioteca",
  "estado": "pronto"
 },
 {
  "id": "p6",
  "titulo": "VI · El fruto",
  "lugar": "El Bosque que cae",
  "estado": "pronto"
 }
];
