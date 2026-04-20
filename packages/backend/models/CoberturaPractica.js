// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!

import { Practica } from "./Practica";
import { NivelCobertura } from "./NivelCobertura";

export class CoberturaPractica
{
    /**@type { Practica } */
    practica;

    /**@type { NivelCobertura } */
    nivel;

    /**
     * 
     * @param { Practica } practica 
     * @param { NivelCobertura } nivel 
     */
    constructor(practica, nivel)
    {
        this.validate(practica, nivel);

        this.practica = practica;
        this.nivel = nivel;
    }

    validate(practica, nivel)
    {
        if (!(practica instanceof Practica) || !(NivelCobertura.NO_CUBIERTA == nivel || NivelCobertura.PARCIAL == nivel || NivelCobertura.TOTAL == nivel))
            throw new Error("Parametros invalidos a la hora de construir una instacia de CoberturaPractica");
    }
}