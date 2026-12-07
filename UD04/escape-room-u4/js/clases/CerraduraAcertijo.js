/*
 * Clase CerraduraAcertijo (hereda de Cerradura)
 * Autor: Juan Fontiveros
 *
 * Se abre con una palabra y tiene una pista que solo se puede pedir una vez.
 */
import Cerradura from "./Cerradura.js";

export default class CerraduraAcertijo extends Cerradura {
    #pista;
    #pistaUsada = false;

    constructor(nombre, enunciado, solucion, pista) {
        super(nombre, enunciado, solucion);
        this.#pista = pista;
    }

    pedirPista() {
        if (this.#pistaUsada) {
            throw new Error("Ya has usado la pista de esta cerradura.");
        }
        this.#pistaUsada = true;
        return this.#pista;
    }

    abrir(respuesta) {
        if (respuesta.trim() === "") {
            throw new Error("Escribe una palabra.");
        }
        return super.abrir(respuesta);
    }
}
