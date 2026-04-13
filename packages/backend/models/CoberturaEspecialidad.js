// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!

import { Especialidad } from "./Especialidad";

export class CoberturaEspecialidad
{
    /**@type {Especialidad} */
    especialidad;

    /**@type {any} */
    nivel;

    /**
     * 
     * @param {Especialidad} especialidad 
     * @param {any} nivel 
     */
    constructor(especialidad, nivel)
    {
        this.especialidad = especialidad;
        this.nivel = nivel;
    }
}