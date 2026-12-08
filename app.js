// =========================================================
// Pulso Training · Presupuesto del curso
// Lab 07 (Code 201): app.js con objetos y clases
//
// Ya no hay arrays paralelos ni variables globales sueltas:
// todo el estado vive dentro de UN objeto Presupuesto.
// =========================================================


// Datos de prueba: con true carga 4 movimientos de ejemplo y no pide prompts.
// Para la entrega final debe quedar en false.
const MODO_PRUEBA = false;


// ---------------------------------------------------------
// Estado: una instancia de Presupuesto (encapsula sus movimientos)
// ---------------------------------------------------------
console.log("Presupuesto del curso · Pulso Training");

const nombreCurso = MODO_PRUEBA
  ? "Train the Trainer"
  : (prompt("Nombre del curso:") || "").trim() || "Curso sin nombre";

const presupuesto = new Presupuesto(nombreCurso);


// ---------------------------------------------------------
// Captura (P1.2 + P2.5): 1 solo push de un objeto Movimiento
// ---------------------------------------------------------
function registrarMovimiento() {
  const nombre = (prompt("Nombre del movimiento (ej.: Inscripción Minera Andina):") || "").trim();
  const tipo = (prompt("Tipo (ingreso / gasto):") || "").trim().toLowerCase();
  const valor = parseFloat(prompt("Monto en soles:"));   // SIEMPRE positivo: el tipo dice qué es

  // `new` crea la instancia; la clase se encarga de validarla (esValido) al agregarla
  const movimiento = new Movimiento(nombre, tipo, valor);

  if (presupuesto.existeNombre(nombre)) {
    alert(`Ya registraste "${nombre}". Usa otro nombre.`);
    return;
  }
  if (!presupuesto.agregar(movimiento)) {
    alert("Datos inválidos. Intenta de nuevo.");
    return;
  }

  console.log(`Movimiento registrado: ${movimiento.formatear()}`);
}


// ---------------------------------------------------------
// Flujo de ejecución
// ---------------------------------------------------------
if (MODO_PRUEBA) {
  presupuesto.agregar(new Movimiento("Inscripción Minera Andina", "ingreso", 1100));
  presupuesto.agregar(new Movimiento("Inscripción Constructora Sur", "ingreso", 1100));
  presupuesto.agregar(new Movimiento("Honorario docente", "gasto", 1500));
  presupuesto.agregar(new Movimiento("Plataforma virtual", "gasto", 300));
} else {
  let continuar = "si";
  while (quiereContinuar(continuar)) {
    registrarMovimiento();
    continuar = prompt("¿Registrar otro movimiento? (si/no):");
  }
}


// ---------------------------------------------------------
// Reporte
// ---------------------------------------------------------
imprimirReporte(presupuesto);
console.log("resumen():", presupuesto.resumen());   // el entregable del lab

// Reto P1 · agrupar por tipo
console.log("Agrupados por tipo:", agruparPorTipo(presupuesto.movimientos));

// Reto P3 · los 2 gastos más grandes
const mayores = presupuesto.topGastos(2).map(movimiento => movimiento.formatear());
console.log("Top 2 gastos:", mayores.length > 0 ? mayores.join(" · ") : "ninguno");

// Logro 1 · límite del 80 %
console.log(presupuesto.verificarLimites());

// Estadística (logros de C06, ahora sobre objetos)
const movimientos = presupuesto.movimientos;
console.log(`Promedio por movimiento: ${formatearSoles(promedioMovimiento(movimientos))}`);
console.log(`Mediana: ${formatearSoles(mediana(movimientos))} · Desviación estándar: ${formatearSoles(desviacionEstandar(movimientos))}`);
console.log("Montos por categoría:", categorizarPorMonto(movimientos));

// Extra Pulso Training · Semáforo
const cobertura = presupuesto.cobertura();
if (cobertura !== null) {
  console.log(`Cobertura de costos: ${cobertura.toFixed(1)} % → ${estadoSemaforo(cobertura)}`);
}


// ---------------------------------------------------------
// Checkpoint 3 · Prueba del modelo con los datos del lab (3.2)
// Usa una instancia SEPARADA: no toca el presupuesto del curso
// ---------------------------------------------------------
console.log("--- Prueba del Checkpoint 3 (datos del lab) ---");
const miPresupuesto = new Presupuesto("Prueba del lab");
miPresupuesto.agregar(new Movimiento("Salario", "ingreso", 3000));
miPresupuesto.agregar(new Movimiento("Cena", "gasto", 45.50));
miPresupuesto.agregar(new Movimiento("Freelance", "ingreso", 500));

console.log(miPresupuesto.resumen());        // { cantidad: 3, ingresos: 3500, gastos: 45.5, saldo: 3454.5 }
miPresupuesto.eliminar("Cena");
console.log(miPresupuesto.saldo());          // 3500
console.log(miPresupuesto.buscarPorNombre("free").datosMovimiento());

// Reto P2 · antigüedad: un pago registrado hace 10 días
const pagoAnterior = new Movimiento("Pago adelantado", "ingreso", 500, new Date(Date.now() - 10 * 24 * 60 * 60 * 1000));
console.log(`"${pagoAnterior.nombre}" tiene ${pagoAnterior.antiguedadEnDias()} días de antigüedad`);
