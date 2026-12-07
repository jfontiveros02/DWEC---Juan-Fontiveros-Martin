/*
 * Clase CerraduraNumerica (hereda de Cerradura)
 * Autor: Juan Fontiveros
 *
 * Solo acepta números con una cantidad concreta de dígitos.
 */
import Cerradura from "./Cerradura.js";

export default class CerraduraNumerica extends Cerradura {
    #digitos; // propiedad privada propia de la clase hija

    constructor(nombre, enunciado, solucion, digitos) {
        super(nombre, enunciado, solucion); // llamada al constructor del padre
        this.#digitos = digitos;
    }

    get digitos() {
        return this.#digitos;
    }

    // Sobrescribimos abrir() para validar antes de llamar al método del padre
    abrir(respuesta) {
        if (!/^\d+$/.test(respuesta)) {
            throw new TypeError("Esta cerradura solo acepta números.");
        }
        if (respuesta.length !== this.#digitos) {
            throw new RangeError(`La respuesta debe tener ${this.#digitos} dígito(s).`);
        }
        return super.abrir(respuesta);
    }

    // Método estático de la clase hija
    static esNumerica(cerradura) {
        return cerradura instanceof CerraduraNumerica;
    }
}
