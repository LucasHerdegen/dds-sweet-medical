// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!

export class Especialidad
{
    /** @type {string} */
    id;

    /** @type {string} */
    nombre;

    /** @type {number} */
    duracionTurnoEnMins;

    /** @type {number} */
    costoConsulta;

    /**
     * 
     * @param {string} id 
     * @param {string} nombre 
     * @param {number} duracionTurnoEnMins 
     * @param {number} costoConsulta 
     */
    constructor(id, nombre, duracionTurnoEnMins, costoConsulta)
    {
        this.validate(id, nombre, duracionTurnoEnMins, costoConsulta);

        this.id = id;
        this.nombre = nombre;
        this.duracionTurnoEnMins = duracionTurnoEnMins;
        this.costoConsulta = costoConsulta;
    }

    validate(id, nombre, duracionTurnoEnMins, costoConsulta)
    {
        if (typeof(id) != 'string' || typeof(nombre) != 'string' || typeof(duracionTurnoEnMins) != 'number' || typeof(costoConsulta) != 'number')
            throw new Error("Parametros invalidos a la hora de construir una instacia de Especialidad");
    }
}