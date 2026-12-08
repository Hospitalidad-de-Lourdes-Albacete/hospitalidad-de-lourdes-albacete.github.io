// Test de servicios. Todo se calcula en el navegador: no se guarda ni se envía nada.

// Una fila por pregunta; cada columna es la respuesta (A, B, C, D).
// T = Transporte, C = Comedor, S = Salas, L = Liturgia.
const PUNTOS = [
  'TCLS', 'TLCS', 'CTSL', 'TSCL', 'CSLT', 'CTLS',
  'STLC', 'TCSL', 'LTSC', 'TSLC', 'TCSL', 'SLTC'
];
const SERVICIOS = { T: 'transporte', C: 'comedor', S: 'salas', L: 'liturgia' };

const test = document.getElementById('test');
const preguntas = test.querySelectorAll('fieldset');
const anterior = document.getElementById('anterior');
const siguiente = document.getElementById('siguiente');
const contador = document.getElementById('contador');
const barra = document.getElementById('barra');
const error = document.getElementById('error');
const intro = document.getElementById('intro');
const resultado = document.getElementById('resultado');
let actual = 0;

function mostrarPregunta(numero) {
  actual = numero;
  preguntas.forEach((pregunta, i) => { pregunta.hidden = i !== numero; });
  anterior.hidden = numero === 0;
  siguiente.textContent = numero === preguntas.length - 1 ? 'Ver resultado' : 'Siguiente';
  contador.textContent = `Pregunta ${numero + 1} de ${preguntas.length}`;
  barra.value = numero + 1;
  error.textContent = '';
}

function irA(numero) {
  mostrarPregunta(numero);
  preguntas[numero].focus();
}

// Devuelve los servicios con más puntos (varios si hay empate).
function ganadores() {
  const total = { T: 0, C: 0, S: 0, L: 0 };
  PUNTOS.forEach((fila, i) => {
    const marcada = test.querySelector(`input[name="p${i + 1}"]:checked`);
    total[fila[marcada.value]] += 1;
  });
  const maximo = Math.max(...Object.values(total));
  return Object.keys(total).filter((letra) => total[letra] === maximo);
}

function mostrarResultado() {
  const elegidos = ganadores().map((letra) => SERVICIOS[letra]);
  Object.values(SERVICIOS).forEach((id) => {
    document.getElementById(id).hidden = !elegidos.includes(id);
  });
  document.getElementById('empate').hidden = elegidos.length === 1;
  test.hidden = true;
  intro.hidden = true;
  resultado.hidden = false;
  resultado.focus();
}

test.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (!preguntas[actual].querySelector('input:checked')) {
    error.textContent = 'Elige una respuesta para continuar.';
    return;
  }
  if (actual < preguntas.length - 1) irA(actual + 1);
  else mostrarResultado();
});

test.addEventListener('change', () => { error.textContent = ''; });
anterior.addEventListener('click', () => irA(actual - 1));

document.getElementById('repetir').addEventListener('click', () => {
  test.reset();
  test.hidden = false;
  intro.hidden = false;
  resultado.hidden = true;
  irA(0);
});

test.reset();
document.getElementById('avance').hidden = false;
document.getElementById('botones').hidden = false;
mostrarPregunta(0);
