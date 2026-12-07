# Presupuesto del curso · Pulso Training

Gestor de presupuesto en consola para un curso de **CETEMIN Training**: registra los ingresos (inscripciones pagadas) y los gastos (docente, logística, plataforma) y calcula si el curso cubre sus costos.

Es la primera pieza de lógica del **Semáforo** de Pulso Training, la app web del Proyecto High Potential 2026.

Módulo 2 de Code 201 (EnterTechSchool).

## Cómo usarlo

1. Abre `index.html` en el navegador.
2. Responde las ventanas: nombre del movimiento, tipo (`ingreso` / `gasto`) y monto en soles.
3. Responde `no` para terminar y abre la consola (F12 → Console) para ver el reporte.

Para probar sin escribir prompts, cambia `MODO_PRUEBA` a `true` en `app.js`: carga 4 movimientos de ejemplo.

## Estructura

```
personal-budget/
├── index.html           ← carga functional-utils.js y luego app.js
├── functional-utils.js  ← 20 funciones puras + imprimirReporte (impura)
├── app.js               ← estado global, captura con prompt y reporte
└── README.md
```

## Evolución por laboratorio

| Lab | Paradigma | Qué cambió |
|---|---|---|
| **05** | Imperativo | Arrays paralelos `nombres[]` y `valores[]`, `prompt`, `while`, `for` y funciones que modifican el estado global |
| **06** | Funcional | Los `for` desaparecen: `.map`, `.filter`, `.find`, `.reduce` y `.forEach` con arrow functions. Los cálculos viven en funciones puras en `functional-utils.js`; la captura sigue siendo imperativa |

## Funciones de `functional-utils.js`

| Función | Método | Qué devuelve |
|---|---|---|
| `obtenerIngresos(valores)` | `.filter` | Solo los positivos |
| `obtenerGastos(valores)` | `.filter` | Solo los negativos |
| `montosAbsolutos(valores)` | `.map` | Los montos sin signo |
| `buscarPrimerGastoMayor(valores, monto)` | `.find` | El primer gasto mayor al monto, o `undefined` |
| `contarGastos(valores)` | `.filter` + `.length` | Cuántos gastos hay (reto P1) |
| `calcularSaldo(valores)` | `.reduce` | La suma con signo |
| `totalIngresos(valores)` / `totalGastos(valores)` | `.filter` + `.reduce` | Total de cada tipo (composición) |
| `promedioMovimiento(valores)` | `.map` + `.reduce` | Promedio de los montos sin signo (reto P2) |
| `generarValoresReporte(valores)` | composición | `[cantidad, ingresos, gastos, saldo]` |
| `promedioIngresos(valores)` | composición (DRY) | Promedio de los ingresos |
| `validarPresupuesto(valores, limite)` | composición | `true` si los gastos no superan el límite (reto P3) |
| `mediana(valores)` / `desviacionEstandar(valores)` | `.map` + `.sort` + `.reduce` | Estadística de los montos (logro 1) |
| `categorizarPorMonto(valores)` | `.reduce` | `{ bajo, medio, alto }`: menos de S/ 500, de S/ 500 a 1,999, S/ 2,000 o más (logro 2) |
| `calcularCobertura(valores)` | composición | Ingresos ÷ gastos × 100, o `null` si no hay gastos |
| `estadoSemaforo(cobertura)` | — | 🟢 ≥ 100 %, 🟡 70–99 %, 🔴 < 70 % |
| `formatearSoles(valor)` | — | `+S/ 870.00`, `-S/ 1500.00` o `S/ 0.00` |
| `quiereContinuar(respuesta)` | — | `true` con `si`, `sí`, `SI` o `Sí` |
| `nombreRepetido(nombres, nombre)` | `.find` | `true` si el nombre ya existe |
| `imprimirReporte(nombres, valores)` | `.forEach` | **Impura**: imprime el reporte en consola |

## Ejemplo de reporte

```
--- Resumen Final ---
  1. Inscripción Minera Andina (ingreso): S/ 870.00
  2. Inscripción Constructora Sur (ingreso): S/ 870.00
  3. Honorario docente (gasto): S/ 1500.00
  4. Plataforma virtual (gasto): S/ 300.00
Total movimientos: 4
Total ingresos: S/ 1740.00
Total gastos: S/ 1800.00
Saldo: S/ -60.00
Promedio de ingresos: S/ 870.00
Cantidad de gastos: 2
Promedio por movimiento: S/ 885.00
Primer gasto mayor a S/ 1000: -S/ 1500.00
Gastos dentro del límite de S/ 2000: sí ✅
Mediana de los montos: S/ 870.00
Desviación estándar: S/ 424.53
Montos por categoría: {bajo: Array(1), medio: Array(3), alto: Array(0)}
Cobertura de costos: 96.7 % → 🟡 ÁMBAR: el curso está cerca de cubrir sus costos
Valores originales (sin mutar): [870, 870, -1500, -300]
```

## Convención de signos

- Positivo → ingreso (`870`)
- Negativo → gasto (`-1500`)
