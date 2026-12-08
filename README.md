# Presupuesto del curso · Pulso Training

Gestor de presupuesto en consola para un curso de **CETEMIN Training**: registra los ingresos (inscripciones pagadas) y los gastos (docente, logística, plataforma) y calcula si el curso cubre sus costos.

Es la primera pieza de lógica del **Semáforo** de Pulso Training, la app web del Proyecto High Potential 2026.

Módulo 2 de Code 201 (EnterTechSchool).

## Cómo usarlo

1. Abre `index.html` en el navegador.
2. Escribe el nombre del curso y luego cada movimiento: nombre, tipo (`ingreso` / `gasto`) y monto en soles.
3. Responde `no` para terminar y abre la consola (F12 → Console) para ver el reporte.

Para probar sin escribir prompts, cambia `MODO_PRUEBA` a `true` en `app.js`: carga 4 movimientos de ejemplo.

## Estructura

```
personal-budget/
├── index.html           ← carga oop-objects.js → functional-utils.js → app.js
├── oop-objects.js       ← class Movimiento y class Presupuesto
├── functional-utils.js  ← funciones puras sobre arrays de movimientos + imprimirReporte
├── app.js               ← crea el Presupuesto, captura con prompt y muestra el reporte
└── README.md
```

## Evolución por laboratorio

| Lab | Paradigma | Modelo de datos |
|---|---|---|
| **05** | Imperativo | 2 arrays paralelos `nombres[]` + `valores[]`; el tipo va en el signo (+ ingreso, − gasto) |
| **06** | Funcional | Los mismos arrays, pero los `for` se reemplazan por `.map`, `.filter`, `.find` y `.reduce` en funciones puras |
| **07** | POO | Un objeto `Presupuesto` con un array de objetos `Movimiento { nombre, tipo, valor, fecha }`; el tipo es explícito y el valor siempre positivo |

## class Movimiento

| Miembro | Qué hace |
|---|---|
| `constructor(nombre, tipo, valor, fecha)` | Guarda las propiedades con `this`. `fecha` es opcional (por defecto, hoy) |
| `esIngreso()` / `esGasto()` | `true` según el tipo |
| `esValido()` | Nombre no vacío, tipo `ingreso`/`gasto` y valor numérico mayor a 0 (logro 2) |
| `formatear()` | `Honorario docente: -S/ 1500.00` |
| `datosMovimiento()` | `Honorario docente (gasto): -S/ 1500.00 · 7/12/2026` |
| `antiguedadEnDias()` | Días desde `fecha` hasta hoy (reto P2) |

## class Presupuesto

| Método | Qué hace |
|---|---|
| `constructor(curso)` | Guarda el nombre del curso y un array vacío de movimientos |
| `agregar(movimiento)` | Lo agrega solo si `esValido()` y su nombre no existe; devuelve `true`/`false` |
| `eliminar(nombre)` | Quita el movimiento con `.filter` |
| `obtenerIngresos()` / `obtenerGastos()` | Filtra por tipo |
| `totalIngresos()` / `totalGastos()` | Suma con `.reduce` |
| `saldo()` | `totalIngresos() - totalGastos()` |
| `buscarPorNombre(texto)` | Primer movimiento cuyo nombre contiene el texto |
| `resumen()` | `{ cantidad, ingresos, gastos, saldo }` |
| `topGastos(n)` | Los `n` gastos más grandes (reto P3) |
| `verificarLimites()` | Avisa si los gastos superan el 80 % de los ingresos (logro 1) |
| `cobertura()` | Ingresos ÷ gastos × 100, la base del Semáforo de Pulso Training |

## Ejemplo de reporte

```
--- Resumen Final · Train the Trainer ---
  1. Inscripción Minera Andina (ingreso): +S/ 1100.00 · 7/12/2026
  2. Inscripción Constructora Sur (ingreso): +S/ 1100.00 · 7/12/2026
  3. Honorario docente (gasto): -S/ 1500.00 · 7/12/2026
  4. Plataforma virtual (gasto): -S/ 300.00 · 7/12/2026
Total movimientos: 4
Total ingresos: S/ 2200.00
Total gastos: S/ 1800.00
Saldo: S/ 400.00
resumen(): {cantidad: 4, ingresos: 2200, gastos: 1800, saldo: 400}
Top 2 gastos: Honorario docente: -S/ 1500.00 · Plataforma virtual: -S/ 300.00
⚠️ Los gastos son el 81.8 % de los ingresos (límite: 80 %).
Cobertura de costos: 122.2 % → 🟢 VERDE: el curso cubre sus costos
--- Prueba del Checkpoint 3 (datos del lab) ---
{cantidad: 3, ingresos: 3500, gastos: 45.5, saldo: 3454.5}
3500
Freelance (ingreso): +S/ 500.00 · 7/12/2026
```
