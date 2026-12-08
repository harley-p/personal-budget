// =========================================================
// Pulso Training · functional-utils.js
// Lab 07: adaptado al modelo de objetos
//
// Las funciones de cálculo de C06 (obtenerIngresos, totalIngresos,
// calcularSaldo, buscarPrimerGastoMayor...) ahora son MÉTODOS de la clase
// Presupuesto en oop-objects.js. Aquí quedan las funciones puras que no
// pertenecen a un presupuesto en particular, y el reporte (impuro).
//
// Ya no hay arrays paralelos: todas reciben un array de movimientos,
// donde cada movimiento tiene { nombre, tipo, valor } y valor es positivo.
// =========================================================


// ---------------------------------------------------------
// Reto P1 · Agrupar por tipo con .reduce → { ingresos: [...], gastos: [...] }
// ---------------------------------------------------------
const agruparPorTipo = movimientos =>
  movimientos.reduce((grupos, movimiento) => {
    if (movimiento.tipo === "ingreso") {
      grupos.ingresos.push(movimiento);
    } else {
      grupos.gastos.push(movimiento);
    }
    return grupos;
  }, { ingresos: [], gastos: [] });   // objeto inicial nuevo en cada llamada: no muta nada externo

// montosAbsolutos de C06 queda OBSOLETA: valor ya es positivo, basta con .map(m => m.valor)
const obtenerMontos = movimientos => movimientos.map(movimiento => movimiento.valor);


// ---------------------------------------------------------
// Logros de C06, adaptados a objetos
// ---------------------------------------------------------
const promedioMovimiento = movimientos => {
  if (movimientos.length === 0) return 0;
  return obtenerMontos(movimientos).reduce((acumulador, valor) => acumulador + valor, 0) / movimientos.length;
};

const mediana = movimientos => {
  if (movimientos.length === 0) return 0;
  const ordenados = obtenerMontos(movimientos).sort((valorA, valorB) => valorA - valorB);  // map ya creó una copia
  const medio = Math.floor(ordenados.length / 2);
  if (ordenados.length % 2 === 0) {
    return (ordenados[medio - 1] + ordenados[medio]) / 2;
  }
  return ordenados[medio];
};

const desviacionEstandar = movimientos => {
  if (movimientos.length === 0) return 0;
  const promedio = promedioMovimiento(movimientos);
  const sumaCuadrados = obtenerMontos(movimientos)
    .map(valor => (valor - promedio) ** 2)
    .reduce((acumulador, valor) => acumulador + valor, 0);
  return Math.sqrt(sumaCuadrados / movimientos.length);
};

// bajo < S/ 500 · medio S/ 500–1,999 · alto ≥ S/ 2,000 (guarda los nombres)
const categorizarPorMonto = movimientos =>
  movimientos.reduce((categorias, movimiento) => {
    if (movimiento.valor < 500) {
      categorias.bajo.push(movimiento.nombre);
    } else if (movimiento.valor < 2000) {
      categorias.medio.push(movimiento.nombre);
    } else {
      categorias.alto.push(movimiento.nombre);
    }
    return categorias;
  }, { bajo: [], medio: [], alto: [] });


// ---------------------------------------------------------
// Ayudantes puros
// ---------------------------------------------------------

// Reglas del Semáforo: verde ≥ 100 %, ámbar 70–99 %, rojo < 70 %
const estadoSemaforo = cobertura => {
  if (cobertura >= 100) return "🟢 VERDE: el curso cubre sus costos";
  if (cobertura >= 70) return "🟡 ÁMBAR: el curso está cerca de cubrir sus costos";
  return "🔴 ROJO: el curso está lejos de cubrir sus costos";
};

// 1740 → "S/ 1740.00" · -60 → "-S/ 60.00"
const formatearSoles = valor =>
  valor < 0 ? `-S/ ${Math.abs(valor).toFixed(2)}` : `S/ ${valor.toFixed(2)}`;

// Acepta "si", "sí", "SI", "Sí" (con espacios). null (Cancelar) → false
const quiereContinuar = respuesta => {
  const texto = (respuesta || "").trim().toLowerCase();
  return texto === "si" || texto === "sí";
};


// ---------------------------------------------------------
// IMPURA (console.log) · Antes: imprimirReporte(nombres, valores)
// Ahora recibe el presupuesto: cada movimiento trae su nombre y su tipo,
// y los totales salen de resumen() con nombres en vez de posiciones
// ---------------------------------------------------------
const imprimirReporte = presupuesto => {
  console.log(`--- Resumen Final · ${presupuesto.curso} ---`);

  presupuesto.movimientos.forEach((movimiento, indice) => {
    console.log(`  ${indice + 1}. ${movimiento.datosMovimiento()}`);
  });

  const resumen = presupuesto.resumen();
  console.log("Total movimientos:", resumen.cantidad);
  console.log(`Total ingresos: ${formatearSoles(resumen.ingresos)}`);
  console.log(`Total gastos: ${formatearSoles(resumen.gastos)}`);   // ya es positivo: sin Math.abs
  console.log(`Saldo: ${formatearSoles(resumen.saldo)}`);
};
