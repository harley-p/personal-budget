// =========================================================
// Pulso Training · Presupuesto del curso
// Lab 05 (Code 201): programación imperativa + arrays
//
// Ingresos = inscripciones pagadas (positivo)
// Gastos   = costos del curso (negativo)
// Saldo    = ingresos - gastos → ¿el curso cubre sus costos?
// =========================================================


// ---------------------------------------------------------
// 1) GLOBALES (P1.2): dos arrays paralelos
//    nombres[i] y valores[i] describen el MISMO movimiento
// ---------------------------------------------------------
let nombres = [];   // qué fue: "Inscripción Minera Andina", "Honorario docente"
let valores = [];   // cuánto fue, con signo: +870 ingreso, -1500 gasto


// ---------------------------------------------------------
// 2) FUNCIONES IMPERATIVAS (P3): no reciben parámetros
//    y leen o modifican las variables globales
// ---------------------------------------------------------

// P3.2 · Captura un movimiento, lo valida y lo guarda en AMBOS arrays
function registrarMovimiento() {
  // prompt devuelve un string, o null si el usuario presiona "Cancelar".
  // (texto || "") convierte null en "" para que .trim() no falle.
  const nombre = (prompt("Nombre del movimiento (ej.: Inscripción Minera Andina):") || "").trim();
  const tipo = (prompt("Tipo (ingreso / gasto):") || "").trim().toLowerCase();
  const monto = parseFloat(prompt("Monto en soles:"));

  // Validación temprana: si algo está mal, avisa y sale sin guardar
  if (!nombre || (tipo !== "ingreso" && tipo !== "gasto") || isNaN(monto) || monto <= 0) {
    alert("Datos inválidos. Intenta de nuevo.");
    return;   // return sin valor: sale de la función antes de llegar al final
  }

  // Logro 2 · El nombre no puede repetirse (se compara sin importar mayúsculas)
  for (let i = 0; i < nombres.length; i++) {
    if (nombres[i].toLowerCase() === nombre.toLowerCase()) {
      alert('Ya registraste "' + nombres[i] + '". Usa otro nombre.');
      return;
    }
  }

  // Calcular el valor con signo: ingreso positivo, gasto negativo
  let valor;
  if (tipo === "ingreso") {
    valor = monto;
  } else {
    valor = -monto;
  }

  // Guardar en AMBOS arrays, siempre juntos
  nombres.push(nombre);
  valores.push(valor);

  console.log("Movimiento registrado: " + nombre + " (" + formatearSoles(valor) + ")");
}


// P3.3 · Recorre valores con for y suma con signo
function calcularSaldo() {
  let saldo = 0;
  for (let i = 0; i < valores.length; i++) {
    saldo = saldo + valores[i];
  }
  return saldo;
}


// P3.4 · Imprime el reporte final en consola
function mostrarResumen() {
  console.log("--- Resumen Final ---");

  // Detalle: cada movimiento con su número
  for (let i = 0; i < nombres.length; i++) {
    console.log((i + 1) + ". " + nombres[i] + ": " + formatearSoles(valores[i]));
  }

  console.log("Total de movimientos:", nombres.length);

  // Reto P3 · Desglose por tipo: dos acumuladores en el MISMO for
  let totalIngresos = 0;
  let totalGastos = 0;
  for (let i = 0; i < valores.length; i++) {
    if (valores[i] > 0) {
      totalIngresos = totalIngresos + valores[i];
    } else {
      totalGastos = totalGastos + valores[i];   // queda negativo
    }
  }
  console.log("Ingresos: " + formatearSoles(totalIngresos));
  console.log("Gastos: " + formatearSoles(totalGastos));

  console.log("Saldo total: S/ " + calcularSaldo().toFixed(2));

  // Logro 1 · Ingreso más alto y gasto más bajo (el más negativo)
  // Se empieza en 0: cualquier ingreso real es mayor y cualquier gasto real es menor
  let ingresoMayor = 0;
  let nombreIngresoMayor = "";
  let gastoMenor = 0;
  let nombreGastoMenor = "";
  for (let i = 0; i < valores.length; i++) {
    if (valores[i] > ingresoMayor) {
      ingresoMayor = valores[i];
      nombreIngresoMayor = nombres[i];
    }
    if (valores[i] < gastoMenor) {
      gastoMenor = valores[i];
      nombreGastoMenor = nombres[i];
    }
  }
  if (nombreIngresoMayor) {
    console.log("Ingreso más alto: " + nombreIngresoMayor + " (" + formatearSoles(ingresoMayor) + ")");
  }
  if (nombreGastoMenor) {
    console.log("Gasto más alto: " + nombreGastoMenor + " (" + formatearSoles(gastoMenor) + ")");
  }

  // Extra Pulso Training · Semáforo de cobertura de costos
  // Cobertura = ingresos / costos × 100. Reglas del Semáforo del proyecto:
  // verde ≥ 100 %, ámbar 70–99 %, rojo < 70 %
  if (totalGastos < 0) {
    const cobertura = (totalIngresos / -totalGastos) * 100;
    let estado;
    if (cobertura >= 100) {
      estado = "🟢 VERDE: el curso cubre sus costos";
    } else if (cobertura >= 70) {
      estado = "🟡 ÁMBAR: el curso está cerca de cubrir sus costos";
    } else {
      estado = "🔴 ROJO: el curso está lejos de cubrir sus costos";
    }
    console.log("Cobertura de costos: " + cobertura.toFixed(1) + " % → " + estado);
  }
}


// Ayudante: muestra un valor con signo y en soles. Ej.: 870 → "+S/ 870.00"
function formatearSoles(valor) {
  if (valor < 0) {
    return "-S/ " + (-valor).toFixed(2);
  }
  if (valor > 0) {
    return "+S/ " + valor.toFixed(2);
  }
  return "S/ 0.00";
}


// Reto P2 · Acepta "si", "sí", "SI", "Sí" (con o sin tilde, con espacios)
function quiereContinuar(respuesta) {
  const texto = (respuesta || "").trim().toLowerCase();
  return texto === "si" || texto === "sí";
}


// ---------------------------------------------------------
// 3) FLUJO DE EJECUCIÓN (P3.5)
// ---------------------------------------------------------
console.log("Presupuesto del curso · Pulso Training");

let continuar = "si";
while (quiereContinuar(continuar)) {
  registrarMovimiento();
  continuar = prompt("¿Registrar otro movimiento? (si/no):");
}
mostrarResumen();
