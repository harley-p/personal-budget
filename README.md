# Presupuesto del curso · Pulso Training

Gestor de presupuesto en consola para un curso de **CETEMIN Training**: registra los ingresos (inscripciones pagadas) y los gastos (docente, logística, plataforma) y calcula si el curso cubre sus costos.

Es la primera pieza de lógica del **Semáforo** de Pulso Training, la app web del Proyecto High Potential 2026.

Lab 05 de Code 201 (EnterTechSchool): programación imperativa + arrays.

## Cómo usarlo

1. Abre `index.html` en el navegador.
2. Responde las ventanas: nombre del movimiento, tipo (`ingreso` / `gasto`) y monto en soles.
3. Responde `no` para terminar y abre la consola (F12 → Console) para ver el resumen.

## Ejemplo

```
Presupuesto del curso · Pulso Training
Movimiento registrado: Inscripción Minera Andina (+S/ 870.00)
Movimiento registrado: Inscripción Constructora Sur (+S/ 870.00)
Movimiento registrado: Honorario docente (-S/ 1500.00)
Movimiento registrado: Plataforma virtual (-S/ 300.00)
--- Resumen Final ---
1. Inscripción Minera Andina: +S/ 870.00
2. Inscripción Constructora Sur: +S/ 870.00
3. Honorario docente: -S/ 1500.00
4. Plataforma virtual: -S/ 300.00
Total de movimientos: 4
Ingresos: +S/ 1740.00
Gastos: -S/ 1800.00
Saldo total: S/ -60.00
Ingreso más alto: Inscripción Minera Andina (+S/ 870.00)
Gasto más alto: Honorario docente (-S/ 1500.00)
Cobertura de costos: 96.7 % → 🟡 ÁMBAR: el curso está cerca de cubrir sus costos
```

## Qué incluye

| Parte del lab | Implementación |
|---|---|
| P1 | Arrays paralelos `nombres[]` y `valores[]`, captura con `prompt`, validación con `if` y valores falsy |
| P2 | `while` para registrar varios movimientos, `for` para calcular el saldo |
| P3 | Funciones imperativas `registrarMovimiento()`, `calcularSaldo()` y `mostrarResumen()` |
| Reto P2 | Acepta `si`, `sí`, `SI` y `Sí` con `.trim()` y `.toLowerCase()` |
| Reto P3 | Desglose de ingresos y gastos con dos acumuladores en el mismo `for` |
| Logro 1 | Ingreso más alto y gasto más alto (el valor más negativo) |
| Logro 2 | No permite repetir el nombre de un movimiento (sin importar mayúsculas) |
| Extra Pulso | Cobertura de costos = ingresos / gastos × 100, con las reglas del Semáforo: 🟢 ≥ 100 %, 🟡 70–99 %, 🔴 < 70 % |

## Convención de signos

- Positivo → ingreso (`870`)
- Negativo → gasto (`-1500`)

Sumar todo el array `valores` da el saldo del curso.
