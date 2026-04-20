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
        this.validate(id, codigo, nombre, duracionEnMins, costo);

        this.id = id;
        this.codigo = codigo;
        this.nombre = nombre;
        this.duracionEnMins = duracionEnMins;
        this.costo = costo;
    }

    validate(id, codigo, nombre, duracionEnMins, costo)
    {
        if (typeof(id) != 'string' || typeof(codigo) != 'string' || typeof(nombre) != 'string' || typeof(duracionEnMins) != 'number' || typeof(costo) != 'number')
            throw new Error("Parametros invalidos a la hora de construir una instacia de Practica");
    }
}