// =========================================================
// Pulso Training · Presupuesto del curso
// Lab 08 (Code 201): el Gestor cobra vida
//
// El JavaScript es solo el "cable" entre el formulario y el modelo de C07:
// evento → actualizar el estado (Presupuesto) → render() → limpiar el formulario
// =========================================================

// Elementos de la página que el JS lee o escribe
const form = document.getElementById("form-mov");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");

// Estado: un Presupuesto de C07, con el nombre del curso
const presupuesto = new Presupuesto("Train the Trainer");

// Crea un Movimiento con su categoría.
// categoria es una propiedad NUEVA que se agrega al objeto (C07 · P0.2)
function crearMovimiento(nombre, tipo, valor, categoria) {
  const movimiento = new Movimiento(nombre, tipo, valor);
  movimiento.categoria = categoria;
  return movimiento;
}

// Movimientos de ejemplo (antes estaban escritos a mano en el HTML)
presupuesto.agregar(crearMovimiento("Inscripción Minera Andina", "ingreso", 1100, "inscripción"));
presupuesto.agregar(crearMovimiento("Inscripción Constructora Sur", "ingreso", 1100, "inscripción"));
presupuesto.agregar(crearMovimiento("Honorario docente", "gasto", 1500, "docente"));


// ---------------------------------------------------------
// Construye el <li> de un movimiento (mismo estilo que P3)
// ---------------------------------------------------------
// map entrega (movimiento, indice): el índice se guarda en el botón para saber cuál eliminar
function liHTML(movimiento, indice) {
  // 1. ¿Es ingreso? Lo responde el método de la clase
  const ingreso = movimiento.esIngreso();

  // 2. Colores semánticos: verde = ingreso, rojo = gasto
  let caja;
  let texto;
  let signo;
  if (ingreso) {
    caja = "bg-green-50 border-green-500 dark:bg-green-900/30";
    texto = "text-green-700 dark:text-green-300";
    signo = "+";
  } else {
    caja = "bg-red-50 border-red-500 dark:bg-red-900/30";
    texto = "text-red-700 dark:text-red-300";
    signo = "-";
  }

  // 3. Logro 3 · badge de categoría
  const badge = `<span class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full dark:bg-gray-700 dark:text-gray-300">${movimiento.categoria}</span>`;

  // 4. La plantilla HTML con los valores ya definidos
  return `<li class="flex items-center justify-between gap-3 p-3 border-l-4 rounded ${caja}">
            <span class="text-gray-800 dark:text-gray-100">
              <span class="font-medium">${movimiento.nombre}</span>
              <span class="text-xs text-gray-500 dark:text-gray-400">(${movimiento.tipo})</span>
              ${badge}
            </span>
            <span class="flex items-center gap-3">
              <span class="font-semibold whitespace-nowrap ${texto}">${signo}S/ ${movimiento.valor.toFixed(2)}</span>
              <!-- HU-01 · botón eliminar: data-indice dice qué movimiento es; aria-label lo describe para el lector de pantalla -->
              <button type="button" data-indice="${indice}" aria-label="Eliminar ${movimiento.nombre}" title="Eliminar"
                class="w-8 h-8 rounded-full text-gray-500 transition hover:bg-red-100 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 dark:text-gray-400 dark:hover:bg-red-900/50 dark:hover:text-red-200">✕</button>
            </span>
          </li>`;
}


// ---------------------------------------------------------
// Semáforo: color y texto según la cobertura de costos
// ---------------------------------------------------------
function pintarSemaforo() {
  const caja = document.getElementById("semaforo");
  const textoSemaforo = document.getElementById("semaforo-texto");
  const cobertura = presupuesto.cobertura();   // método de C07 (null si no hay gastos)

  let colores;
  if (cobertura === null) {
    colores = "bg-gray-100 border-gray-400 text-gray-700 dark:bg-gray-700 dark:text-gray-200";
    textoSemaforo.textContent = "Sin gastos registrados";
  } else {
    if (cobertura >= 100) {
      colores = "bg-green-50 border-green-500 text-green-800 dark:bg-green-900/40 dark:text-green-200";
    } else if (cobertura >= 70) {
      colores = "bg-amber-50 border-amber-500 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200";
    } else {
      colores = "bg-red-50 border-red-500 text-red-800 dark:bg-red-900/40 dark:text-red-200";
    }
    // estadoSemaforo viene de functional-utils.js (C06): reusamos, no repetimos
    textoSemaforo.textContent = `${cobertura.toFixed(1)} % de cobertura · ${estadoSemaforo(cobertura)}`;
  }

  // className reemplaza TODAS las clases: se escriben las fijas + las del color
  caja.className = `mt-4 p-3 rounded-lg border-l-4 transition hover:scale-105 ${colores}`;
}


// ---------------------------------------------------------
// HU-02 · Punto de equilibrio en inscripciones
// ---------------------------------------------------------
function pintarEquilibrio() {
  const precio = parseFloat(document.getElementById("precio").value);
  const faltan = presupuesto.inscripcionesFaltantes(precio);   // método nuevo de Presupuesto
  const texto = document.getElementById("equilibrio");

  if (faltan === null) {
    texto.textContent = "Ingresa un precio mayor a 0 para calcular el punto de equilibrio.";
  } else if (faltan === 0) {
    texto.textContent = "✅ Con las inscripciones actuales, el curso ya cubre sus costos.";
  } else {
    // Ternario para el singular / plural: "Falta 1 inscripción" · "Faltan 2 inscripciones"
    const frase = faltan === 1 ? "Falta 1 inscripción" : `Faltan ${faltan} inscripciones`;
    texto.textContent = `${frase} de ${formatearSoles(precio)} para cubrir los costos.`;
  }
}


// ---------------------------------------------------------
// render(): pinta la UI desde el estado. La UI es un reflejo del Presupuesto
// ---------------------------------------------------------
function render() {
  // 1. Encabezado: nombre del curso
  document.getElementById("curso").textContent = presupuesto.curso;

  // 2. Lista: cada movimiento → <li> con map, y join("") los une en un solo texto
  if (presupuesto.movimientos.length === 0) {
    lista.innerHTML = `<li class="text-gray-500 dark:text-gray-400">Todavía no hay movimientos.</li>`;
  } else {
    lista.innerHTML = presupuesto.movimientos.map(liHTML).join("");
  }

  // 3. Saldo y Reto P5: ingresos y gastos también se actualizan
  const resumen = presupuesto.resumen();
  document.getElementById("saldo").textContent = formatearSoles(resumen.saldo);
  document.getElementById("total-ingresos").textContent = formatearSoles(resumen.ingresos);
  document.getElementById("total-gastos").textContent = formatearSoles(resumen.gastos);

  // 4. Semáforo
  pintarSemaforo();

  // 5. HU-02 · Punto de equilibrio
  pintarEquilibrio();
}


// ---------------------------------------------------------
// Al enviar el formulario: crea el movimiento, lo agrega y vuelve a pintar
// ---------------------------------------------------------
form.addEventListener("submit", function (e) {
  e.preventDefault();   // no recargar la página

  const nombre = document.getElementById("nombre").value.trim();
  const tipo = document.getElementById("tipo").value;
  const valor = parseFloat(document.getElementById("monto").value);
  const categoria = document.getElementById("categoria").value;

  const movimiento = crearMovimiento(nombre, tipo, valor, categoria);

  // agregar() de C07 devuelve false si el movimiento no es válido o el nombre ya existe
  if (presupuesto.existeNombre(nombre)) {
    mensaje.textContent = `Ya registraste "${nombre}". Usa otro nombre.`;
    return;
  }
  if (!presupuesto.agregar(movimiento)) {
    mensaje.textContent = "Revisa los datos: el nombre no puede estar vacío y el monto debe ser mayor a 0.";
    return;
  }

  mensaje.textContent = "";
  render();
  e.target.reset();                              // limpiar el formulario
  document.getElementById("nombre").focus();     // listo para el siguiente movimiento
});


// ---------------------------------------------------------
// HU-01 · Eliminar un movimiento
// ⏩ Adelanto (C14): DELEGACIÓN DE EVENTOS. Un solo listener en la <ul>
// atiende los clics de todos los botones, incluso de los que render() crea después.
// ---------------------------------------------------------
lista.addEventListener("click", function (e) {
  // closest busca hacia arriba el elemento con data-indice (por si el clic cae dentro del botón)
  const boton = e.target.closest("[data-indice]");
  if (!boton) return;   // el clic no fue en un botón eliminar

  const movimiento = presupuesto.movimientos[Number(boton.dataset.indice)];
  // confirm: pedir confirmación porque eliminar no se puede deshacer
  if (!confirm(`¿Eliminar "${movimiento.nombre}"?`)) return;

  presupuesto.eliminar(movimiento.nombre);   // método de C07: filter por nombre
  render();
  form.querySelector("#nombre").focus();     // el foco vuelve al formulario
});


// HU-02 · al cambiar el precio, se recalcula en vivo (evento "input": cada tecla)
document.getElementById("precio").addEventListener("input", pintarEquilibrio);


render();   // pinta los ejemplos al cargar
