/*
 * Clase base Cerradura
 * Autor: Juan Fontiveros
 *
 * - Propiedades privadas: #solucion, #abierta
 * - Método privado: #normalizar()
 * - Propiedades estáticas privadas: #totalCreadas, #totalAbiertas
 * - Métodos estáticos: totalCreadas, totalAbiertas, todasAbiertas()
 */
export default class Cerradura {
    // Propiedades privadas de instancia
    #solucion;
    #abierta = false;

    // Propiedades estáticas privadas (compartidas por TODAS las cerraduras)
    static #totalCreadas = 0;
    static #totalAbiertas = 0;

    constructor(nombre, enunciado, solucion) {
        if (new.target === Cerradura) {
            throw new Error("Cerradura es una clase base: usa una de sus hijas.");
        }
        this.nombre = nombre;
        this.enunciado = enunciado;
        this.#solucion = this.#normalizar(solucion);
        Cerradura.#totalCreadas++;
    }

    // Método privado: pasa la respuesta a minúsculas y sin espacios
    #normalizar(texto) {
        return String(texto).trim().toLowerCase();
    }

    // Getter público para saber si está abierta (sin poder modificarla desde fuera)
    get abierta() {
        return this.#abierta;
    }

    // Intenta abrir la cerradura. Devuelve true si la respuesta es correcta.
    abrir(respuesta) {
        if (this.#abierta) {
            throw new Error(`La cerradura "${this.nombre}" ya está abierta.`);
        }
        if (this.#normalizar(respuesta) === this.#solucion) {
            this.#abierta = true;
            Cerradura.#totalAbiertas++;
            return true;
        }
        return false;
    }

    // Métodos estáticos: se llaman sobre la clase, no sobre una instancia
    static get totalCreadas() {
        return Cerradura.#totalCreadas;
    }

    static get totalAbiertas() {
        return Cerradura.#totalAbiertas;
    }

    static todasAbiertas() {
        return Cerradura.#totalCreadas > 0 &&
               Cerradura.#totalAbiertas === Cerradura.#totalCreadas;
    }
}
