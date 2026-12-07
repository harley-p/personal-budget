// =========================================================
// Pulso Training · Presupuesto del curso
// Lab 06 (Code 201): app.js versión funcional
//
// La CAPTURA sigue siendo imperativa (prompt, push, while):
// la programación funcional no reemplaza a la imperativa, la complementa.
// Todos los CÁLCULOS vienen de functional-utils.js
// =========================================================


// Datos de prueba: con true carga los 4 movimientos de ejemplo y no pide prompts.
// Para la entrega final debe quedar en false.
const MODO_PRUEBA = false;

// Límite de gastos del curso para validarPresupuesto (reto P3)
const LIMITE_GASTOS = 2000;


// ---------------------------------------------------------
// Estado global: arrays paralelos (de C05)
// ---------------------------------------------------------
let nombres = [];
let valores = [];


// ---------------------------------------------------------
// Captura imperativa (de C05)
// ---------------------------------------------------------
function registrarMovimiento() {
  const nombre = (prompt("Nombre del movimiento (ej.: Inscripción Minera Andina):") || "").trim();
  const tipo = (prompt("Tipo (ingreso / gasto):") || "").trim().toLowerCase();
  const monto = parseFloat(prompt("Monto en soles:"));

  if (!nombre || (tipo !== "ingreso" && tipo !== "gasto") || isNaN(monto) || monto <= 0) {
    alert("Datos inválidos. Intenta de nuevo.");
    return;
  }

  // Ahora con una función pura (.find) en lugar del for de C05
  if (nombreRepetido(nombres, nombre)) {
    alert(`Ya registraste "${nombre}". Usa otro nombre.`);
    return;
  }

  // Ternario: la forma corta del if/else de C05
  const valor = tipo === "ingreso" ? monto : -monto;
  nombres.push(nombre);
  valores.push(valor);

  console.log(`Movimiento registrado: ${nombre} (${formatearSoles(valor)})`);
}


// ---------------------------------------------------------
// Flujo de ejecución
// ---------------------------------------------------------
console.log("Presupuesto del curso · Pulso Training");

if (MODO_PRUEBA) {
  nombres = ["Inscripción Minera Andina", "Inscripción Constructora Sur", "Honorario docente", "Plataforma virtual"];
  valores = [870, 870, -1500, -300];
} else {
  let continuar = "si";
  while (quiereContinuar(continuar)) {
    registrarMovimiento();
    continuar = prompt("¿Registrar otro movimiento? (si/no):");
  }
}


// ---------------------------------------------------------
// Reporte funcional (C06): todo sale de functional-utils.js
// ---------------------------------------------------------
imprimirReporte(nombres, valores);
console.log(`Promedio de ingresos: S/ ${promedioIngresos(valores).toFixed(2)}`);

// Retos
console.log("Cantidad de gastos:", contarGastos(valores));
console.log(`Promedio por movimiento: S/ ${promedioMovimiento(valores).toFixed(2)}`);
const gastoGrande = buscarPrimerGastoMayor(valores, 1000);
console.log("Primer gasto mayor a S/ 1000:", gastoGrande === undefined ? "ninguno" : formatearSoles(gastoGrande));
console.log(
  `Gastos dentro del límite de S/ ${LIMITE_GASTOS}:`,
  validarPresupuesto(valores, LIMITE_GASTOS) ? "sí ✅" : "no ❌"
);

// Logros
console.log(`Mediana de los montos: S/ ${mediana(valores).toFixed(2)}`);
console.log(`Desviación estándar: S/ ${desviacionEstandar(valores).toFixed(2)}`);
console.log("Montos por categoría:", categorizarPorMonto(valores));

// Extra Pulso Training · Semáforo
const cobertura = calcularCobertura(valores);
if (cobertura !== null) {
  console.log(`Cobertura de costos: ${cobertura.toFixed(1)} % → ${estadoSemaforo(cobertura)}`);
}

// Checkpoint 1: el array original NO cambió después de .map y .filter
console.log("Valores originales (sin mutar):", valores);
