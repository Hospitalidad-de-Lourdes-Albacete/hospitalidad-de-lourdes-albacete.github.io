// Banco de preguntas del test. Cada partida saca unas cuantas al azar.
// `puntos` dice a qué servicio suma cada respuesta, en el mismo orden:
// T = Transporte, C = Comedor, S = Salas, L = Liturgia.
// Cada pregunta debe tener una respuesta para cada servicio.
const BANCO = [
  {
    texto: 'Te encuentras una puerta misteriosa en mitad de un paseo. ¿Qué haces?',
    respuestas: [
      'La abro. La curiosidad puede conmigo.',
      'Busco alguna pista antes de tocar nada.',
      'Me imagino qué puede haber detrás.',
      'Llamo a alguien para que venga a descubrirlo conmigo.'
    ],
    puntos: 'TCLS'
  },
  {
    texto: 'Si pudieras añadir una nueva celebración al calendario, ¿cuál inventarías?',
    respuestas: [
      'El Día de hacer algo por primera vez.',
      'El Día de agradecer las pequeñas cosas.',
      'El Día de reunirse sin necesidad de tener un motivo.',
      'El Día de no tener ninguna obligación.'
    ],
    puntos: 'TLCS'
  },
  {
    texto: 'Estás en un karaoke y te toca elegir canción. ¿Cuál sería tu estrategia?',
    respuestas: [
      'Elegir una que todo el mundo conozca.',
      'Apostar por una canción que nadie se espere.',
      'Hacer una interpretación dramática, aunque desafine.',
      'Elegir una que tenga un significado especial.'
    ],
    puntos: 'CTSL'
  },
  {
    texto: '¿Qué premio te haría más ilusión ganar?',
    respuestas: [
      'Un viaje sorpresa.',
      'Una experiencia que puedas compartir con alguien.',
      'Un año entero de aprender cosas nuevas.',
      'Un premio que reconozca algo que has conseguido con esfuerzo.'
    ],
    puntos: 'TSCL'
  },
  {
    texto: 'Te despiertas y descubres que puedes entender a los animales. ¿A quién preguntarías primero?',
    respuestas: [
      'A una paloma, porque seguro que sabe todos los cotilleos de la ciudad.',
      'A un perro, para saber qué piensa de sus humanos.',
      'A un gato, porque probablemente tenga una opinión sobre todo.',
      'A una tortuga, para descubrir cuál es su secreto para vivir tan tranquila.'
    ],
    puntos: 'CSLT'
  },
  {
    texto: 'Si tuvieras que participar en un programa de televisión, ¿cuál escogerías?',
    respuestas: [
      'Un concurso de preguntas y cultura general.',
      'Un programa de aventuras y pruebas.',
      'Un concurso de talentos.',
      'Un programa donde hay que convivir y superar retos en grupo.'
    ],
    puntos: 'CTLS'
  },
  {
    texto: 'Tienes una tarde libre y decides hacer algo que nunca has hecho. ¿Qué eliges?',
    respuestas: [
      'Entrar en una actividad o taller por pura curiosidad.',
      'Coger transporte y visitar un lugar cercano.',
      'Aprender una habilidad creativa.',
      'Participar en algún plan colectivo.'
    ],
    puntos: 'STLC'
  },
  {
    texto: '¿Qué superpoder sería más útil en tu día a día?',
    respuestas: [
      'Poder detener el tiempo durante diez minutos.',
      'Recordar absolutamente todo.',
      'Saber siempre qué decir en cada momento.',
      'Poder aparecer instantáneamente en cualquier lugar.'
    ],
    puntos: 'TCSL'
  },
  {
    texto: 'Imagina que encuentras una caja con objetos de otra época. ¿Qué te gustaría encontrar?',
    respuestas: [
      'Una carta antigua con una historia desconocida.',
      'Un mapa de un lugar que ya no existe.',
      'Fotografías de personas y momentos del pasado.',
      'Un objeto extraño cuyo uso nadie conoce.'
    ],
    puntos: 'LTSC'
  },
  {
    texto: '¿Cuál de estas situaciones te representa más?',
    respuestas: [
      'Me gusta encontrar soluciones cuando algo no sale como esperaba.',
      'Me fijo en cosas que a los demás suelen pasarles desapercibidas.',
      'Me encanta dar ideas y hacer que los planes sean diferentes.',
      'Disfruto cuando consigo que algo salga adelante en equipo.'
    ],
    puntos: 'TSLC'
  },
  {
    texto: 'Si pudieras viajar en el tiempo, ¿a qué momento irías?',
    respuestas: [
      'Al futuro, para ver cómo será el mundo.',
      'A una época histórica que siempre me ha llamado la atención.',
      'A un recuerdo de mi infancia para volver a vivirlo.',
      'A un momento importante de la vida de alguien que admiro.'
    ],
    puntos: 'TCSL'
  },
  {
    texto: 'Elige una frase que te gustaría que te acompañase siempre.',
    respuestas: [
      '«No hace falta tenerlo todo claro para empezar».',
      '«La vida está hecha de momentos, no de planes perfectos».',
      '«Siempre hay una forma diferente de hacer las cosas».',
      '«Lo importante no es llegar primero, sino llegar juntos».'
    ],
    puntos: 'SLTC'
  },
  {
    texto: 'Si pudieras abrir una tienda de cualquier cosa, ¿qué venderías?',
    respuestas: [
      'Objetos curiosos que nadie sabe muy bien para qué sirven.',
      'Recuerdos y pequeños detalles para regalar.',
      'Libros, juegos y cosas que despierten la imaginación.',
      'Productos originales que todavía nadie conoce.'
    ],
    puntos: 'CSLT'
  },
  {
    texto: 'Te conceden tres deseos, pero tienen que ser para otras personas. ¿Qué elegirías?',
    respuestas: [
      'Que todo el mundo tuviera la oportunidad de descubrir algo que le apasiona.',
      'Que nadie tuviera que afrontar los momentos difíciles en soledad.',
      'Que las personas aprendieran a valorar las pequeñas cosas.',
      'Que todo el mundo pudiera cumplir algún sueño pendiente.'
    ],
    puntos: 'TSLC'
  },
  {
    texto: 'Si tuvieras que guardar un recuerdo en una cápsula del tiempo, ¿qué elegirías?',
    respuestas: [
      'Una fotografía de un momento que me hizo feliz.',
      'Una entrada o recuerdo de una aventura.',
      'Una carta con palabras que me gustaría transmitir.',
      'Un objeto que represente algo que hemos conseguido juntos.'
    ],
    puntos: 'STLC'
  },
  {
    texto: 'Si pudieras tener una conversación de una hora con cualquier personaje de ficción, ¿a quién elegirías?',
    respuestas: [
      'A alguien que siempre encuentra una salida a los problemas.',
      'A alguien que ha vivido mil aventuras y tiene historias increíbles.',
      'A alguien que sabe escuchar y comprender a los demás.',
      'A alguien con una imaginación capaz de cambiarlo todo.'
    ],
    puntos: 'TCSL'
  },
  {
    texto: 'Te proponen participar en una competición muy peculiar. ¿En cuál confiarías más en tus posibilidades?',
    respuestas: [
      'Una prueba de memoria en la que hay que recordar cientos de detalles.',
      'Un desafío en el que hay que improvisar ante situaciones inesperadas.',
      'Un concurso de creatividad en el que no hay respuestas equivocadas.',
      'Una prueba en la que hay que interpretar gestos y emociones.'
    ],
    puntos: 'CTLS'
  },
  {
    texto: 'Si pudieras conservar una sola sensación para volver a experimentarla siempre que quisieras, ¿cuál elegirías?',
    respuestas: [
      'La emoción de descubrir algo por primera vez.',
      'La tranquilidad de sentirte en un lugar seguro.',
      'La alegría de compartir un momento especial.',
      'La satisfacción de conseguir algo que parecía difícil.'
    ],
    puntos: 'TSCL'
  },
  {
    texto: '¿Qué papel sueles adoptar cuando haces algo en grupo?',
    respuestas: [
      'El que propone ideas que nadie había pensado.',
      'El que se asegura de que nadie se quede atrás.',
      'El que encuentra alternativas cuando aparece un imprevisto.',
      'El que está pendiente de los pequeños detalles.'
    ],
    puntos: 'LSTC'
  },
  {
    texto: 'Si pudieras dejar una huella en las personas que conoces, ¿cómo te gustaría que te recordasen?',
    respuestas: [
      'Como alguien que siempre estaba dispuesto a vivir nuevas experiencias.',
      'Como alguien que hacía que los demás se sintieran acompañados.',
      'Como alguien que aportaba alegría y hacía especiales los momentos.',
      'Como alguien con quien siempre se podía contar para sacar algo adelante.'
    ],
    puntos: 'TSLC'
  }
];
