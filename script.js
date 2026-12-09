/* Proyecto Pique Macho: interacciones sin bibliotecas externas.
   El atributo defer del HTML ejecuta este archivo después de leer la página.
   El avance se conserva mientras la página permanezca abierta. */

// 1. Seleccionar los elementos del HTML.
const porcionesTexto = document.querySelector('#porciones');
const botonRestar = document.querySelector('#restar');
const botonSumar = document.querySelector('#sumar');
const cantidades = document.querySelectorAll('.cantidad');
const ingredientes = document.querySelectorAll('.ingrediente');
const estadoIngredientes = document.querySelector('#estado-ingredientes');
const botonReiniciar = document.querySelector('#reiniciar');
const pasos = document.querySelectorAll('.paso-listo');
const barraProgreso = document.querySelector('#progreso');
const estadoPasos = document.querySelector('#estado-pasos');

// 2. Configurar la receta base y los límites del selector.
const PORCIONES_BASE = 4;
const MIN_PORCIONES = 2;
const MAX_PORCIONES = 12;
let porciones = PORCIONES_BASE;
const formatoNumero = new Intl.NumberFormat('es-BO', {
  maximumFractionDigits: 2
});

// Siempre calculamos desde data-base para evitar errores acumulados.
function actualizarCantidades() {
  porcionesTexto.textContent = `${porciones} personas`;

  cantidades.forEach(function (elemento) {
    const cantidadBase = Number(elemento.dataset.base);
    const cantidadAjustada = cantidadBase * porciones / PORCIONES_BASE;
    const unidad = elemento.dataset.unidad;
    elemento.textContent = `${formatoNumero.format(cantidadAjustada)} ${unidad}`;
  });

  botonRestar.disabled = porciones === MIN_PORCIONES;
  botonSumar.disabled = porciones === MAX_PORCIONES;
}

botonRestar.addEventListener('click', function () {
  if (porciones > MIN_PORCIONES) {
    porciones--;
    actualizarCantidades();
  }
});

botonSumar.addEventListener('click', function () {
  if (porciones < MAX_PORCIONES) {
    porciones++;
    actualizarCantidades();
  }
});
// 3. Contar los ingredientes marcados.
function actualizarIngredientes() {
  let listos = 0;
  ingredientes.forEach(function (ingrediente) {
    if (ingrediente.checked) {
      listos++;
    }
  });

  if (listos === ingredientes.length) {
    estadoIngredientes.textContent = '¡Todo listo! Puedes empezar a cocinar.';
  } else {
    estadoIngredientes.textContent = `${listos} de ${ingredientes.length} ingredientes listos.`;
  }
  botonReiniciar.disabled = listos === 0;
}

ingredientes.forEach(function (ingrediente) {
  ingrediente.addEventListener('change', actualizarIngredientes);
});

botonReiniciar.addEventListener('click', function () {
  ingredientes.forEach(function (ingrediente) {
    ingrediente.checked = false;
  });
  actualizarIngredientes();
});
// 4. Mostrar el avance de la preparación.
function actualizarPasos() {
  let completados = 0;
  pasos.forEach(function (paso) {
    paso.closest('.paso').classList.toggle('completado', paso.checked);
    if (paso.checked) {
      completados++;
    }
  });

  barraProgreso.max = pasos.length;
  barraProgreso.value = completados;
  barraProgreso.textContent = `${completados} de ${pasos.length}`;
  estadoPasos.textContent = completados === pasos.length
    ? '¡Preparación completada! Buen provecho.'
    : `${completados} de ${pasos.length} pasos completados`;
}

pasos.forEach(function (paso) {
  paso.addEventListener('change', actualizarPasos);
});

// 5. Mostrar los controles solo cuando JavaScript está disponible.
document.querySelector('#control-porciones').hidden = false;
document.querySelector('#progreso-cocina').hidden = false;
botonReiniciar.hidden = false;
document.querySelectorAll('.marcar-paso').forEach(function (control) {
  control.hidden = false;
});

actualizarCantidades();
actualizarIngredientes();
actualizarPasos();
