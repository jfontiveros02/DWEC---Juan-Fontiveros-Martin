/*
 * Sala 2 - Arrays, Map y Set
 * Autor: Juan Fontiveros
 *
 * Requisitos:
 *  - Al menos tres métodos de Arrays (filter, map, sort, join, find, every, forEach)
 *  - Un Map y un Set para almacenar pistas
 *  - Operador spread
 *  - Desestructuración
 *  - Array.from para convertir claves o valores de un Map/Set a Array
 */

// Si no se ha superado la sala 1, volvemos a ella
if (sessionStorage.getItem("sala1") !== "superada") {
    window.location.href = "sala1.html";
}

// ---------- MAP: objeto del salón -> pista ----------
// Las pistas con letra = null son "señuelos" (no dan letra).
const pistas = new Map([
    ["Espejo",    { texto: "En el marco hay grabada una letra.",        letra: "E", orden: 2 }],
    ["Piano",     { texto: "Una tecla está marcada con una letra.",     letra: "R", orden: 1 }],
    ["Alfombra",  { texto: "Debajo solo hay polvo.",                    letra: null, orden: null }],
    ["Chimenea",  { texto: "Entre las cenizas aparece una letra.",      letra: "J", orden: 5 }],
    ["Jarrón",    { texto: "Está vacío... qué decepción.",              letra: null, orden: null }],
    ["Sofá",      { texto: "Entre los cojines hay un papel con una letra.", letra: "O", orden: 4 }],
    ["Lámpara",   { texto: "En la pantalla hay una letra dibujada.",    letra: "L", orden: 3 }]
]);

// ---------- SET: objetos ya examinados (no admite duplicados) ----------
const examinados = new Set();

// ---------- DOM ----------
const divObjetos   = document.getElementById("objetos");
const listaPistas  = document.getElementById("listaPistas");
const contador     = document.getElementById("contador");
const pOrdenada    = document.getElementById("palabraOrdenada");
const inputPalabra = document.getElementById("palabra");
const mensaje      = document.getElementById("mensaje");

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;
}

// Array.from: convertimos las CLAVES del Map en un Array para crear los botones
const nombresObjetos = Array.from(pistas.keys());

nombresObjetos.forEach(nombre => {                 // método de array: forEach
    const boton = document.createElement("button");
    boton.textContent = nombre;
    boton.addEventListener("click", () => examinar(nombre, boton));
    divObjetos.appendChild(boton);
});

function examinar(nombre, boton) {
    // El Set ignora duplicados, pero avisamos al jugador
    if (examinados.has(nombre)) {
        mostrarMensaje(`Ya has examinado: ${nombre}.`, "error");
        return;
    }
    examinados.add(nombre);
    boton.disabled = true;

    // Desestructuración del objeto pista
    const { texto, letra, orden } = pistas.get(nombre);

    const p = document.createElement("p");
    p.className = "pista";
    p.textContent = letra
        ? `${nombre}: ${texto} Letra "${letra}" (posición ${orden}).`
        : `${nombre}: ${texto}`;
    listaPistas.appendChild(p);

    contador.textContent = examinados.size;
    mostrarMensaje("", "");
}

// Devuelve las pistas útiles que el jugador ha encontrado, ordenadas
function obtenerLetrasOrdenadas() {
    // Spread: convertimos el Set en Array
    const encontrados = [...examinados];

    return encontrados
        .map(nombre => ({ nombre, ...pistas.get(nombre) }))   // map + spread de objeto
        .filter(pista => pista.letra !== null)                // filter: quitamos señuelos
        .sort((a, b) => a.orden - b.orden);                   // sort: por posición
}

document.getElementById("btnOrdenar").addEventListener("click", () => {
    const letras = obtenerLetrasOrdenadas();

    // Array.from con los VALORES del Map: cuántas letras hay en total
    const totalLetras = Array.from(pistas.values()).filter(p => p.letra).length;

    if (letras.length < totalLetras) {
        pOrdenada.textContent = `Te faltan letras: tienes ${letras.length} de ${totalLetras}.`;
        return;
    }

    // Desestructuración en los parámetros del map
    pOrdenada.textContent = "Letras ordenadas: " + letras.map(({ letra }) => letra).join(" - ");
});

document.getElementById("btnAbrir").addEventListener("click", () => {
    const solucion = Array.from(pistas.values())
        .filter(p => p.letra)
        .sort((a, b) => a.orden - b.orden)
        .map(p => p.letra)
        .join("");

    if (inputPalabra.value.trim().toUpperCase() === solucion) {
        mostrarMensaje("¡La puerta se abre! Pasando a la sala 3...", "exito");
        sessionStorage.setItem("sala2", "superada");
        setTimeout(() => window.location.href = "sala3.html", 2000);
    } else {
        mostrarMensaje("Esa no es la palabra.", "error");
    }
});

document.getElementById("btnReiniciar").addEventListener("click", () => {
    window.location.reload();
});

// Permitir abrir la puerta pulsando Enter en el campo de la palabra
inputPalabra.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") document.getElementById("btnAbrir").click();
});
