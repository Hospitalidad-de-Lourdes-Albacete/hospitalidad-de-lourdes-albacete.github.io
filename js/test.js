// Test de servicios. Todo se calcula en el navegador: no se guarda ni se envía nada.

// Las preguntas están en preguntas.js (BANCO).
const POR_PARTIDA = 12;
const SERVICIOS = { T: 'transporte', C: 'comedor', S: 'salas', L: 'liturgia' };

const test = document.getElementById('test');
const contenedor = document.getElementById('preguntas');
const anterior = document.getElementById('anterior');
const siguiente = document.getElementById('siguiente');
const contador = document.getElementById('contador');
const barra = document.getElementById('barra');
const error = document.getElementById('error');
const intro = document.getElementById('intro');
const resultado = document.getElementById('resultado');
let preguntas = [];
let actual = 0;

// Copia desordenada de una lista (Fisher-Yates).
function barajar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function crearPregunta({ texto, respuestas, puntos }, numero) {
  const pregunta = document.createElement('fieldset');
  pregunta.tabIndex = -1;
  const titulo = document.createElement('legend');
  titulo.textContent = `${numero}. ${texto}`;
  const opciones = respuestas.map((respuesta, i) => {
    const etiqueta = document.createElement('label');
    const opcion = document.createElement('input');
    opcion.type = 'radio';
    opcion.name = `p${numero}`;
    opcion.value = puntos[i];
    etiqueta.append(opcion, ` ${respuesta}`);
    return etiqueta;
  });
  pregunta.append(titulo, ...barajar(opciones));
  return pregunta;
}

function nuevaPartida() {
  preguntas = barajar(BANCO).slice(0, POR_PARTIDA).map((datos, i) => crearPregunta(datos, i + 1));
  contenedor.replaceChildren(...preguntas);
  contenedor.dataset.sentido = 'adelante';
  barra.max = preguntas.length;
  mostrarPregunta(0);
}

function mostrarPregunta(numero) {
  actual = numero;
  preguntas.forEach((pregunta, i) => { pregunta.hidden = i !== numero; });
  anterior.hidden = numero === 0;
  intro.hidden = numero > 0;
  siguiente.textContent = numero === preguntas.length - 1 ? 'Ver resultado' : 'Siguiente';
  contador.textContent = `Pregunta ${numero + 1} de ${preguntas.length}`;
  barra.value = numero + 1;
  error.textContent = '';
}

function irA(numero) {
  // El sentido decide por qué lado entra la pregunta (ver los efectos en estilos.css).
  contenedor.dataset.sentido = numero < actual ? 'atras' : 'adelante';
  mostrarPregunta(numero);
  preguntas[numero].focus();
}

// Afinidad de cada servicio, en %: (puntos obtenidos / número de preguntas) × 100.
// Es un dato interno: no se muestra en pantalla.
function afinidades() {
  const puntos = { T: 0, C: 0, S: 0, L: 0 };
  test.querySelectorAll('input:checked').forEach((marcada) => {
    puntos[marcada.value] += 1;
  });
  return Object.fromEntries(
    Object.entries(puntos).map(([letra, n]) => [letra, (n / preguntas.length) * 100])
  );
}

// Devuelve el servicio con mayor afinidad. Si hay empate, elige uno al azar entre los empatados.
function ganador() {
  const afinidad = afinidades();
  const maxima = Math.max(...Object.values(afinidad));
  const empatados = Object.keys(afinidad).filter((letra) => afinidad[letra] === maxima);
  return empatados[Math.floor(Math.random() * empatados.length)];
}

function mostrarResultado() {
  const elegido = SERVICIOS[ganador()];
  Object.values(SERVICIOS).forEach((id) => {
    document.getElementById(id).hidden = id !== elegido;
  });
  test.hidden = true;
  intro.hidden = true;
  resultado.hidden = false;
  resultado.focus();
}

test.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (!preguntas[actual].querySelector('input:checked')) {
    error.textContent = '';
    void error.offsetWidth; // reinicia la animación del aviso si ya estaba visible
    error.textContent = 'Elige una respuesta para continuar.';
    return;
  }
  if (actual < preguntas.length - 1) irA(actual + 1);
  else mostrarResultado();
});

// Al elegir una respuesta se pasa sola a la siguiente pregunta (o al resultado).
let esperando = null;
test.addEventListener('change', () => {
  error.textContent = '';
  clearTimeout(esperando);
  esperando = setTimeout(() => test.requestSubmit(), 250); // deja ver la respuesta marcada
});
anterior.addEventListener('click', () => { clearTimeout(esperando); irA(actual - 1); });

document.getElementById('repetir').addEventListener('click', () => {
  test.hidden = false;
  intro.hidden = false;
  resultado.hidden = true;
  nuevaPartida();
  preguntas[0].focus();
});

document.getElementById('avance').hidden = false;
document.getElementById('botones').hidden = false;
nuevaPartida();
