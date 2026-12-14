/*
 * Sala 3 - Clases y módulos
 * Autor: Juan Fontiveros
 *
 * Requisitos:
 *  - Clases con herencia, propiedades/métodos privados y estáticos
 *  - Todas las clases en módulos que se importan aquí
 */
import Cerradura from "./clases/Cerradura.js";
import CerraduraNumerica from "./clases/CerraduraNumerica.js";
import CerraduraAcertijo from "./clases/CerraduraAcertijo.js";

if (sessionStorage.getItem("sala2") !== "superada") {
    window.location.href = "sala2.html";
}

// ---------- INSTANCIAS ----------
const cerraduras = [
    new CerraduraNumerica(
        "Candado de hierro",
        "Número de salas de la mansión multiplicado por 111.",
        "333", 3
    ),
    new CerraduraAcertijo(
        "Candado de bronce",
        "Tengo agujas pero no pincho, y doy la hora sin hablar. ¿Qué soy?",
        "reloj",
        "Mira la palabra que formaste en la sala anterior."
    ),
    new CerraduraNumerica(
        "Candado de plata",
        "Dígitos del código del cofre (sala 1) + letras de la palabra secreta (sala 2).",
        "8", 1
    )
];

// ---------- DOM ----------
const divCerraduras = document.getElementById("cerraduras");
const progreso      = document.getElementById("progreso");
const mensaje       = document.getElementById("mensaje");

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;
}

function actualizarProgreso() {
    // Uso de los getters ESTÁTICOS de la clase padre
    progreso.textContent = `${Cerradura.totalAbiertas} / ${Cerradura.totalCreadas}`;
}

function crearCerraduraHTML(cerradura) {
    const div = document.createElement("div");
    div.className = "pista";

    const tipo = CerraduraNumerica.esNumerica(cerradura)
        ? `numérica de ${cerradura.digitos} dígito(s)`
        : "de palabra";

    div.innerHTML = `
        <h3>${cerradura.nombre} <small>(${tipo})</small></h3>
        <p>${cerradura.enunciado}</p>
    `;

    const input = document.createElement("input");
    const btnAbrir = document.createElement("button");
    btnAbrir.textContent = "Probar";
    div.append(input, btnAbrir);

    // Solo las cerraduras de acertijo tienen pista
    if (cerradura instanceof CerraduraAcertijo) {
        const btnPista = document.createElement("button");
        btnPista.textContent = "Pista";
        btnPista.addEventListener("click", () => {
            try {
                mostrarMensaje(`Pista: ${cerradura.pedirPista()}`, "exito");
            } catch (error) {
                mostrarMensaje(error.message, "error");
            }
        });
        div.appendChild(btnPista);
    }

    btnAbrir.addEventListener("click", () => {
        try {
            if (cerradura.abrir(input.value)) {
                mostrarMensaje(`¡${cerradura.nombre} abierto!`, "exito");
                input.disabled = true;
                btnAbrir.disabled = true;
                actualizarProgreso();
                comprobarFinal();
            } else {
                mostrarMensaje("Respuesta incorrecta.", "error");
            }
        } catch (error) {
            mostrarMensaje(`${error.name}: ${error.message}`, "error");
        }
    });

    divCerraduras.appendChild(div);
}

function comprobarFinal() {
    // Método ESTÁTICO de la clase padre
    if (Cerradura.todasAbiertas()) {
        mostrarMensaje("¡Todas las cerraduras están abiertas! Has escapado...", "exito");
        sessionStorage.setItem("sala3", "superada");
        setTimeout(() => window.location.href = "final.html", 2000);
    }
}

cerraduras.forEach(crearCerraduraHTML);
actualizarProgreso();

document.getElementById("btnReiniciar").addEventListener("click", () => {
    window.location.reload();
});
