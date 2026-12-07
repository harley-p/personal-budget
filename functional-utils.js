// =========================================================
// Pulso Training · functional-utils.js
// Lab 06 (Code 201): programación funcional + arrow functions
//
// Aquí SOLO viven funciones. Nunca se declaran nombres ni valores:
// cada función recibe los datos como parámetro y devuelve un resultado.
// Todas son PURAS (misma entrada → misma salida, sin efectos),
// salvo imprimirReporte, marcada como IMPURA porque usa console.log.
// =========================================================


// ---------------------------------------------------------
// P1 · .filter() · .map() · .find()
// ---------------------------------------------------------

// Solo los ingresos (positivos) → nuevo array, el original no cambia
const obtenerIngresos = valores => valores.filter(valor => valor > 0);

// Solo los gastos (negativos)
const obtenerGastos = valores => valores.filter(valor => valor < 0);

// Montos sin signo: [870, -1500] → [870, 1500]
const montosAbsolutos = valores => valores.map(valor => Math.abs(valor));

// Primer gasto mayor a un monto (devuelve el valor, o undefined si no hay)
const buscarPrimerGastoMayor = (valores, monto) =>
  valores.find(valor => valor < -monto);

// Reto P1 · ¿Cuántos gastos hay? filter + length
const contarGastos = valores => obtenerGastos(valores).length;


// ---------------------------------------------------------
// P2 · .reduce()
// ---------------------------------------------------------

// Reemplaza el for de C05: suma todo con su signo
const calcularSaldo = valores =>
  valores.reduce((acumulador, valor) => acumulador + valor, 0);

// Composición: filtrar primero y luego sumar
const totalIngresos = valores =>
  obtenerIngresos(valores).reduce((acumulador, valor) => acumulador + valor, 0);

const totalGastos = valores =>
  obtenerGastos(valores).reduce((acumulador, valor) => acumulador + valor, 0);

// Reto P2 · Promedio de los montos sin signo
const promedioMovimiento = valores => {
  if (valores.length === 0) return 0;
  return montosAbsolutos(valores).reduce((acumulador, valor) => acumulador + valor, 0) / valores.length;
};

// Retorna: [cantidad, totalIngresos, totalGastos, saldo]
const generarValoresReporte = valores => [
  valores.length,
  totalIngresos(valores),
  totalGastos(valores),
  calcularSaldo(valores)
];


// ---------------------------------------------------------
// P3 · Composición + DRY
// ---------------------------------------------------------

// DRY: reusa totalIngresos en vez de escribir otro .reduce
const promedioIngresos = valores => {
  const ingresos = obtenerIngresos(valores);
  if (ingresos.length === 0) return 0;
  return totalIngresos(valores) / ingresos.length;
};

// Reto P3 · true si los gastos NO superan el límite del presupuesto
const validarPresupuesto = (valores, limite) =>
  Math.abs(totalGastos(valores)) <= limite;


// ---------------------------------------------------------
// Logro 1 · Estadística (sobre los montos sin signo)
// ---------------------------------------------------------

// Mediana: el valor del medio cuando los montos están ordenados.
// .slice() hace una COPIA: .sort() modifica el array, y una función pura no puede mutar el original.
const mediana = valores => {
  if (valores.length === 0) return 0;
  const ordenados = montosAbsolutos(valores).slice().sort((valorA, valorB) => valorA - valorB);
  const medio = Math.floor(ordenados.length / 2);
  if (ordenados.length % 2 === 0) {
    return (ordenados[medio - 1] + ordenados[medio]) / 2;   // cantidad par: promedio de los 2 del medio
  }
  return ordenados[medio];
};

// Desviación estándar: cuánto se alejan los montos de su promedio
const desviacionEstandar = valores => {
  if (valores.length === 0) return 0;
  const promedio = promedioMovimiento(valores);
  const sumaCuadrados = montosAbsolutos(valores)
    .map(monto => (monto - promedio) ** 2)
    .reduce((acumulador, valor) => acumulador + valor, 0);
  return Math.sqrt(sumaCuadrados / valores.length);
};


// ---------------------------------------------------------
// Logro 2 · Categorización con reduce
// Montos de un curso: bajo < S/ 500 · medio S/ 500–1,999 · alto ≥ S/ 2,000
// ---------------------------------------------------------
const categorizarPorMonto = valores =>
  valores.reduce((categorias, valor) => {
    const monto = Math.abs(valor);
    if (monto < 500) {
      categorias.bajo.push(valor);
    } else if (monto < 2000) {
      categorias.medio.push(valor);
    } else {
      categorias.alto.push(valor);
    }
    return categorias;
  }, { bajo: [], medio: [], alto: [] });   // el objeto inicial se crea en cada llamada: no se muta nada externo


// ---------------------------------------------------------
// Extra Pulso Training · Semáforo de cobertura de costos
// ---------------------------------------------------------

// Cobertura = ingresos / costos × 100. Si no hay costos, devuelve null.
const calcularCobertura = valores => {
  const costos = Math.abs(totalGastos(valores));
  if (costos === 0) return null;
  return (totalIngresos(valores) / costos) * 100;
};

// Reglas del Semáforo: verde ≥ 100 %, ámbar 70–99 %, rojo < 70 %
const estadoSemaforo = cobertura => {
  if (cobertura >= 100) return "🟢 VERDE: el curso cubre sus costos";
  if (cobertura >= 70) return "🟡 ÁMBAR: el curso está cerca de cubrir sus costos";
  return "🔴 ROJO: el curso está lejos de cubrir sus costos";
};


// ---------------------------------------------------------
// Ayudantes puros para la captura (usados en app.js)
// ---------------------------------------------------------

// 870 → "+S/ 870.00" · -1500 → "-S/ 1500.00" · 0 → "S/ 0.00"
const formatearSoles = valor => {
  if (valor > 0) return `+S/ ${valor.toFixed(2)}`;
  if (valor < 0) return `-S/ ${Math.abs(valor).toFixed(2)}`;
  return "S/ 0.00";
};

// Acepta "si", "sí", "SI", "Sí" (con espacios). null (Cancelar) → false
const quiereContinuar = respuesta => {
  const texto = (respuesta || "").trim().toLowerCase();
  return texto === "si" || texto === "sí";
};

// Logro 2 de C05 con .find: true si el nombre ya existe (sin importar mayúsculas)
const nombreRepetido = (nombres, nombre) =>
  nombres.find(existente => existente.toLowerCase() === nombre.toLowerCase()) !== undefined;


// ---------------------------------------------------------
// IMPURA (efecto: console.log) · separa el cálculo (puro) del output
// ---------------------------------------------------------
const imprimirReporte = (nombres, valores) => {
  console.log("--- Resumen Final ---");

  // forEach: solo efecto, no retorna nada. El índice cruza nombres con valores (arrays paralelos)
  valores.forEach((valor, indice) => {
    const tipo = valor > 0 ? "ingreso" : "gasto";
    console.log(`  ${indice + 1}. ${nombres[indice]} (${tipo}): S/ ${Math.abs(valor).toFixed(2)}`);
  });

  const reporte = generarValoresReporte(valores);
  console.log("Total movimientos:", reporte[0]);
  console.log(`Total ingresos: S/ ${reporte[1].toFixed(2)}`);
  console.log(`Total gastos: S/ ${Math.abs(reporte[2]).toFixed(2)}`);
  console.log(`Saldo: S/ ${reporte[3].toFixed(2)}`);
};
