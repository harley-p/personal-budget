# Presupuesto del curso · Pulso Training

Gestor de presupuesto en consola para un curso de **CETEMIN Training**: registra los ingresos (inscripciones pagadas) y los gastos (docente, logística, plataforma) y calcula si el curso cubre sus costos.

Es la primera pieza de lógica del **Semáforo** de Pulso Training, la app web del Proyecto High Potential 2026.

Módulo 2 de Code 201 (EnterTechSchool).

🌐 **Sitio publicado:** https://harley-p.github.io/personal-budget/

## Cómo usarlo

1. Abre el sitio (o `index.html`): carga 3 movimientos de ejemplo del curso *Train the Trainer*.
2. En **Agregar movimiento**, escribe el nombre, elige tipo (ingreso / gasto) y categoría, e ingresa el monto en soles.
3. Al presionar **Agregar**, el movimiento aparece en la lista con su color, y se actualizan al instante el saldo, los ingresos, los gastos y el **Semáforo**.

## Estructura

```
personal-budget/
├── index.html           ← interfaz con Tailwind CSS (Play CDN)
├── oop-objects.js       ← class Movimiento y class Presupuesto (Lab 07)
├── functional-utils.js  ← funciones puras (Lab 06-07): formatearSoles, estadoSemaforo...
├── app.js               ← conecta el formulario con el modelo: evento → estado → render()
└── README.md
```

## Evolución por laboratorio

| Lab | Paradigma / tema | Resultado |
|---|---|---|
| **05** | Imperativo | Arrays paralelos `nombres[]` + `valores[]`, `prompt`, `while` y `for`; todo en consola |
| **06** | Funcional | `.map`, `.filter`, `.find`, `.reduce` y funciones puras en lugar de `for` |
| **07** | POO | `class Movimiento` + `class Presupuesto`: datos y métodos encapsulados |
| **08** | Tailwind + DOM | Interfaz visual responsiva; el formulario crea instancias de `Movimiento` y `render()` actualiza la pantalla |

## Lab 08 · Interfaz con Tailwind, construida por capas

| Capa | Grupo de clases | Ejemplos usados |
|---|---|---|
| P1 | Layout | `grid`, `md:grid-cols-2`, `flex`, `flex-1`, `justify-between`, `items-center`, `gap-6` |
| P2 | Caja | `max-w-4xl`, `mx-auto`, `px-4`, `py-8`, `p-6`, `mt-4`, `space-y-3`, `w-full` |
| P3 | Estética | `text-4xl`, `font-bold`, `bg-white`, `rounded-xl`, `shadow`; verde = ingreso, rojo = gasto |
| P4 | Modificadores | `hover:bg-blue-800`, `focus:ring-2`, `md:grid-cols-2` (mobile-first), `dark:` |
| P5 | JavaScript | `submit` → `new Movimiento()` → `presupuesto.agregar()` → `render()` → `reset()` |

**Retos y logros:**
- **Reto P5:** las cajas de Ingresos y Gastos también se actualizan en cada `render()`.
- **Logro 1 · Modo oscuro:** prefijo `dark:`; se activa cuando el sistema operativo está en modo oscuro.
- **Logro 2 · Micro-animación:** `transition hover:scale-105` en las cajas del resumen y el Semáforo.
- **Logro 3 · Badge de categoría:** inscripción, docente, logística, plataforma, materiales u otro.
- **Extra Pulso Training · Semáforo:** cambia de color según la cobertura de costos (🟢 ≥ 100 %, 🟡 70–99 %, 🔴 < 70 %).
- **Accesibilidad:** cada campo tiene su `<label>` (oculto con `sr-only`), anillo de foco visible y mensajes de error con `role="alert"`.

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
