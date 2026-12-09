# Presupuesto del curso · Pulso Training

Gestor de presupuesto en consola para un curso de **CETEMIN Training**: registra los ingresos (inscripciones pagadas) y los gastos (docente, logística, plataforma) y calcula si el curso cubre sus costos.

Es la primera pieza de lógica del **Semáforo** de Pulso Training, la app web del Proyecto High Potential 2026.

Módulo 2 de Code 201 (EnterTechSchool).

🌐 **Sitio publicado:** https://harley-p.github.io/personal-budget/

## Cómo usarlo

1. Abre el sitio (o `index.html`): carga 3 movimientos de ejemplo del curso *Train the Trainer*.
2. En **Agregar movimiento**, escribe el nombre, elige tipo (ingreso / gasto) y categoría, e ingresa el monto en soles.
3. Al presionar **Agregar**, el movimiento aparece en la lista con su color, y se actualizan al instante el saldo, los ingresos, los gastos y el **Semáforo**.

## Proyecto del Módulo 2 · Historias de usuario

**HU-01 · Eliminar un movimiento** · rama `feature/hu-01-eliminar-movimiento`
Como coordinador del curso, quiero eliminar un movimiento registrado por error, para que el saldo y el Semáforo reflejen solo datos reales.
- Cada movimiento de la lista tiene un botón ✕ que, tras confirmar, lo elimina con `presupuesto.eliminar()` (método de C07).
- Al eliminar, se actualizan al instante la lista, el saldo, los ingresos, los gastos y el Semáforo; si se cancela, no cambia nada.
- Accesibilidad: el botón es un `<button>` con `aria-label="Eliminar [nombre]"`, se usa con teclado y tiene anillo de foco rojo.

**HU-02 · Punto de equilibrio en inscripciones** · rama `feature/hu-02-punto-equilibrio`
Como jefatura de CETEMIN Training, quiero saber cuántas inscripciones faltan para cubrir los costos del curso, para decidir a tiempo si se dicta o se reprograma.
- En la tarjeta resumen hay un campo "Precio por inscripción (S/)" (1100 por defecto) y el texto "Faltan N inscripciones de S/ X para cubrir los costos".
- El cálculo es `Math.ceil((gastos − ingresos) / precio)`: se redondea hacia arriba porque no existen medias inscripciones. Si ya se cubren los costos, muestra ✅; si el precio no es válido, pide corregirlo.
- Se recalcula al escribir el precio y en cada `render()` (al agregar o eliminar). El texto usa `aria-live="polite"` para que el lector de pantalla anuncie el cambio.
- La lógica vive en un método nuevo de la clase: `presupuesto.inscripcionesFaltantes(precio)`.

## Decisiones técnicas clave

1. **Cada paradigma donde mejor encaja.** La captura del formulario es imperativa (evento → validar → agregar), los cálculos usan métodos funcionales (`.filter`, `.reduce`, `.map`) sin mutar datos, y el estado vive encapsulado en objetos (`class Presupuesto`).
2. **Un array de objetos en lugar de arrays paralelos.** En C05 y C06, `nombres[i]` y `valores[i]` podían desincronizarse sin error visible. `Movimiento { nombre, tipo, valor }` hace imposible ese problema, y el tipo explícito reemplaza el truco del signo.
3. **La lógica vive en las clases, la interfaz solo la usa.** `app.js` no calcula nada: llama a `agregar()`, `eliminar()`, `resumen()`, `cobertura()` e `inscripcionesFaltantes()`. Para agregar la interfaz no se reescribió ni una línea del modelo de C07.
4. **`render()` pinta todo desde el estado.** Nunca se modifica la lista a mano: se cambia el `Presupuesto` y se vuelve a pintar. Así la pantalla siempre coincide con los datos.
5. **Tailwind mobile-first y utility-first.** Las clases sin prefijo son el diseño del celular; `md:` agrega las 2 columnas en pantallas grandes. Los colores tienen significado: verde = ingreso, rojo = gasto, y el Semáforo usa verde/ámbar/rojo.
6. **Validación en el modelo.** `agregar()` usa `esValido()` y rechaza nombres repetidos; devuelve `true`/`false` para que la interfaz muestre el mensaje adecuado.

## Arquitectura

```
index.html (Tailwind) ──► app.js ──► class Presupuesto ──► [ Movimiento, Movimiento, ... ]
   formulario, lista        │         agregar · eliminar        nombre · tipo · valor · fecha
   resumen, Semáforo        │         resumen · cobertura        esIngreso() · esValido()
                            │         inscripcionesFaltantes
                            └──► functional-utils.js (formatearSoles, estadoSemaforo)

Flujo: evento (submit / clic ✕ / input precio) → cambia el Presupuesto → render() → pantalla actualizada
```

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
| **Proyecto M2** | Historias de usuario | HU-01 eliminar movimiento y HU-02 punto de equilibrio, cada una en su rama con Pull Request |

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
| `inscripcionesFaltantes(precio)` | Inscripciones que faltan para cubrir los costos, redondeado hacia arriba (HU-02) |
