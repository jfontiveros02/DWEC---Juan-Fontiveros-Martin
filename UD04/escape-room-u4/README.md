# Escape Room – Unidad 4

**Autor:** Juan Fontiveros
**Módulo:** Desarrollo Web en Entorno Cliente (2º DAW)

Juego de escape con tres salas cerradas que se abren resolviendo retos con las
estructuras de datos de la unidad.

## Cómo ejecutarlo

La sala 3 usa módulos (`import`/`export`), así que **no funciona abriendo el HTML
con doble clic** (el navegador bloquea los módulos con `file://`).
Ábrelo con **Live Server** de VS Code (clic derecho en `index.html` → *Open with Live Server*).

## Estructura

```
index.html          Pantalla de inicio
sala1.html          Sala 1 – Objetos y clonación
sala2.html          Sala 2 – Arrays, Map y Set
sala3.html          Sala 3 – Clases y módulos
final.html          Pantalla final
css/estilos.css
js/sala1.js
js/sala2.js
js/sala3.js
js/clases/Cerradura.js            Clase base
js/clases/CerraduraNumerica.js    Hereda de Cerradura
js/clases/CerraduraAcertijo.js    Hereda de Cerradura
```

## Requisitos del enunciado y dónde se cumplen

### Sala 1 (`js/sala1.js`)
| Requisito | Dónde |
|---|---|
| Propiedades de tipos simples | `nombre` (string), `cerrado` (boolean), `intentosMaximos`, `intentosUsados` (number) |
| Propiedad con funciones | `calcularCodigo()`, `comprobar()`, `intentosRestantes()` |
| Objetos anidados | `habitacion.libros`, `habitacion.velas`, `habitacion.cuadros`, `cerradura` |
| Clonación | `{ ...cofre }` (copia superficial) y `structuredClone(cofre.habitacion)` (copia profunda) |
| Excepciones | `comprobar()` lanza `Error`, `TypeError` y `RangeError`; se capturan con `try/catch/finally` |

### Sala 2 (`js/sala2.js`)
| Requisito | Dónde |
|---|---|
| 3+ métodos de Arrays | `forEach`, `map`, `filter`, `sort`, `join` |
| Map | `pistas` (objeto → pista) |
| Set | `examinados` (objetos ya revisados, sin duplicados) |
| Spread | `[...examinados]` y `{ nombre, ...pistas.get(nombre) }` |
| Desestructuración | `const { texto, letra, orden } = pistas.get(nombre)` y `({ letra }) => letra` |
| Array.from | `Array.from(pistas.keys())` y `Array.from(pistas.values())` |

### Sala 3 (`js/sala3.js` + `js/clases/`)
| Requisito | Dónde |
|---|---|
| Herencia | `CerraduraNumerica extends Cerradura`, `CerraduraAcertijo extends Cerradura` (con `super`) |
| Propiedades privadas | `#solucion`, `#abierta`, `#digitos`, `#pista`, `#pistaUsada` |
| Métodos privados | `#normalizar()` |
| Estáticos | `static #totalCreadas`, `static #totalAbiertas`, `static get totalAbiertas`, `static todasAbiertas()`, `static esNumerica()` |
| Módulos | Cada clase en su archivo con `export default`, importadas en `sala3.js` |

### Cambio de pantalla
`window.location.href` para pasar de sala y `window.location.reload()` para reiniciar.

## Soluciones
- **Sala 1:** `214` → 7 libros × 3 velas = 21, seguido de 4 cuadros.
- **Sala 2:** `RELOJ` → letras ordenadas por su posición.
- **Sala 3:** `333`, `reloj`, `8` (3 dígitos + 5 letras).
