// =========================================================
// Pulso Training · oop-objects.js
// Lab 07 (Code 201): objetos + POO con class
//
// Movimiento  → un ingreso o un gasto del curso (molde de cada movimiento)
// Presupuesto → el curso completo: guarda sus movimientos y sabe calcular
//               su saldo, su cobertura y su estado en el Semáforo
// =========================================================


// ---------------------------------------------------------
// class Movimiento, construida por capas:
// propiedades → constructor → métodos
// ---------------------------------------------------------
class Movimiento {
  // Capa 2 · El constructor corre al hacer `new` y guarda las propiedades con `this`.
  // `fecha` es opcional: si no se envía, se usa el momento actual
  // (⏩ "parámetro por defecto": sintaxis de JS moderno que no está en el lab).
  constructor(nombre, tipo, valor, fecha = new Date()) {
    this.nombre = nombre;   // "Inscripción Minera Andina"
    this.tipo = tipo;       // "ingreso" o "gasto": tipo EXPLÍCITO, ya no va en el signo
    this.valor = valor;     // SIEMPRE positivo
    // Se guarda como Date (no como texto) para poder calcular con ella en antiguedadEnDias()
    this.fecha = fecha;
  }

  // Capa 3 · Métodos: comportamiento que usa las propiedades (this.x)
  esIngreso() {
    return this.tipo === "ingreso";
  }

  esGasto() {
    return this.tipo === "gasto";
  }

  // Logro 2 · Valida nombre, tipo y valor antes de aceptar el movimiento
  esValido() {
    const nombreValido = typeof this.nombre === "string" && this.nombre.trim() !== "";
    const tipoValido = this.esIngreso() || this.esGasto();
    const valorValido = typeof this.valor === "number" && !isNaN(this.valor) && this.valor > 0;
    return nombreValido && tipoValido && valorValido;
  }

  // Versión corta (diapositiva de la clase): "Honorario docente: -S/ 1500.00"
  formatear() {
    const signo = this.esIngreso() ? "+" : "-";
    return `${this.nombre}: ${signo}S/ ${this.valor.toFixed(2)}`;
  }

  // Versión completa (lab 2.4): "Honorario docente (gasto): -S/ 1500.00 · 07/12/2026"
  datosMovimiento() {
    let signo;
    if (this.esIngreso()) {
      signo = "+";
    } else {
      signo = "-";
    }
    return `${this.nombre} (${this.tipo}): ${signo}S/ ${this.valor.toFixed(2)} · ${this.fecha.toLocaleDateString("es-PE")}`;
  }

  // Reto P2 · Días transcurridos desde this.fecha hasta hoy
  antiguedadEnDias() {
    const milisegundosPorDia = 1000 * 60 * 60 * 24;
    const diferencia = new Date() - this.fecha;   // restar dos Date da milisegundos
    return Math.floor(diferencia / milisegundosPorDia);
  }
}


// ---------------------------------------------------------
// class Presupuesto: encapsulación
// Los datos (movimientos) y los métodos que los usan viven JUNTOS
// ---------------------------------------------------------
class Presupuesto {
  constructor(curso) {
    this.curso = curso;        // nombre del curso: "Train the Trainer"
    this.movimientos = [];     // propiedad: el array de objetos Movimiento
  }

  // true si ya hay un movimiento con ese nombre (sin importar mayúsculas)
  existeNombre(nombre) {
    return this.movimientos.find(movimiento =>
      movimiento.nombre.toLowerCase() === nombre.toLowerCase()) !== undefined;
  }

  // Logro 2 · Solo acepta movimientos válidos y con nombre nuevo.
  // Devuelve true o false para que quien llama sepa si se agregó.
  agregar(movimiento) {
    if (!movimiento.esValido() || this.existeNombre(movimiento.nombre)) {
      return false;
    }
    this.movimientos.push(movimiento);
    return true;
  }

  // filter crea un array NUEVO sin el movimiento; el original no se recorre a mano
  eliminar(nombre) {
    this.movimientos = this.movimientos.filter(movimiento => movimiento.nombre !== nombre);
  }

  obtenerIngresos() {
    return this.movimientos.filter(movimiento => movimiento.esIngreso());
  }

  obtenerGastos() {
    return this.movimientos.filter(movimiento => movimiento.esGasto());
  }

  // Llama a obtenerIngresos() y acumula el valor de cada movimiento
  totalIngresos() {
    return this.obtenerIngresos()
      .reduce((acumulador, movimiento) => acumulador + movimiento.valor, 0);
  }

  totalGastos() {
    return this.obtenerGastos()
      .reduce((acumulador, movimiento) => acumulador + movimiento.valor, 0);
  }

  // ⚠️ Cambio de lógica frente a C05/C06: ya no se suman signos, se restan totales
  saldo() {
    return this.totalIngresos() - this.totalGastos();
  }

  // Busca por parte del nombre: "docente" encuentra "Honorario docente"
  buscarPorNombre(texto) {
    return this.movimientos.find(movimiento =>
      movimiento.nombre.toLowerCase().includes(texto.toLowerCase()));
  }

  // Objeto con NOMBRES (.cantidad, .saldo) en vez del array posicional reporte[0], reporte[1]
  resumen() {
    return {
      cantidad: this.movimientos.length,
      ingresos: this.totalIngresos(),
      gastos: this.totalGastos(),
      saldo: this.saldo()
    };
  }

  // Reto P3 · Los n gastos más grandes: filtrar → ordenar desc → cortar.
  // .slice() copia antes de .sort() porque sort modifica el array que ordena.
  topGastos(n) {
    return this.obtenerGastos()
      .slice()
      .sort((movimientoA, movimientoB) => movimientoB.valor - movimientoA.valor)
      .slice(0, n);
  }

  // Logro 1 · Avisa cuando los gastos superan el 80 % de los ingresos
  verificarLimites() {
    const ingresos = this.totalIngresos();
    const gastos = this.totalGastos();
    if (ingresos === 0) {
      return gastos > 0 ? "⚠️ Hay gastos pero todavía no hay ingresos." : "Sin movimientos todavía.";
    }
    const porcentaje = (gastos / ingresos) * 100;
    if (porcentaje > 80) {
      return `⚠️ Los gastos son el ${porcentaje.toFixed(1)} % de los ingresos (límite: 80 %).`;
    }
    return `✅ Los gastos son el ${porcentaje.toFixed(1)} % de los ingresos (dentro del 80 %).`;
  }

  // HU-02 · ¿Cuántas inscripciones faltan para cubrir los costos?
  // faltante = gastos - ingresos; se divide entre el precio y se redondea HACIA ARRIBA
  // (no existen medias inscripciones). Devuelve null si el precio no es válido.
  inscripcionesFaltantes(precio) {
    if (isNaN(precio) || precio <= 0) return null;
    const faltante = this.totalGastos() - this.totalIngresos();
    if (faltante <= 0) return 0;   // ya se cubren los costos
    return Math.ceil(faltante / precio);
  }

  // Extra Pulso Training · Cobertura de costos = ingresos / gastos × 100 (null si no hay gastos)
  cobertura() {
    const gastos = this.totalGastos();
    if (gastos === 0) return null;
    return (this.totalIngresos() / gastos) * 100;
  }
}
