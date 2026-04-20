// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!

import { Especialidad } from "./Especialidad";

export class CoberturaEspecialidad
{
    /**@type {Especialidad} */
    especialidad;

    /**@type {string} */
    nivel;

    /**
     * 
     * @param {Especialidad} especialidad 
     * @param {string} nivel 
     */
    constructor(especialidad, nivel)
    {
        this.especialidad = especialidad;
        this.nivel = nivel;
    }

    validate(especialidad, nivel)
    {
        if (!(especialidad instanceof Especialidad) || !(nivel != 'total' || nivel != 'parcial' || nivel != 'no_cubierta'))
            throw new Error("Parametros invalidos a la hora de construir una instacia de CoberturaEspecialidad");
    }
}