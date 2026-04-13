// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!

import { Practica } from "./Practica";

export class CoberturaPractica
{
    /**@type {Practica} */
    practica;

    /**@type {NivelCobertura} */
    nivel;

    /**
     * 
     * @param {Practica} practica 
     * @param {NivelCobertura} nivel 
     */
    constructor(practica, nivel)
    {
        this.practica = practica;
        this.nivel = nivel;
    }
}