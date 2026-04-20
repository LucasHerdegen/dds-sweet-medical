// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!

export class Practica
{
    /** @type {string} */
    id;

    /** @type {string} */
    codigo;

    /** @type {string} */
    nombre;

    /** @type {number} */
    duracionEnMins;

    /** @type {number} */
    costo;

    /**
     * 
     * @param {string} id 
     * @param {string} codigo 
     * @param {string} nombre 
     * @param {number} duracionEnMins 
     * @param {number} costo 
     */
    constructor(id, codigo, nombre, duracionEnMins, costo)
    {
        this.id = id;
        this.codigo = codigo;
        this.nombre = nombre;
        this.duracionEnMins = duracionEnMins;
        this.costo = costo;
    }
}