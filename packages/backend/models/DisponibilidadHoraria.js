import {DiaSemana} from "./DiaSemana.js"

export class DisponibilidadHoraria{
    /** @type {DiaSemana} */ diaSemana;
    /** @type {string} */ horaDesde;
    /** @type {string} */ horaHasta;
    
    /**
     * @param {DiaSemana} diaSemana
     * @param {string} horaDesde
     * @param {string} horaHasta
     */
    // agregar validacion de horaHasta y horaDesde
    constructor(diaSemana,horaDesde,horaHasta){

        if(!diaSemana || !horaDesde || !horaHasta)
            throw new Error("Parametros faltantes a la hora de construir la clase 'DisponibilidadHoraria'");

        this.diaSemana = diaSemana;
        this.horaDesde = horaDesde;
        this.horaHasta = horaHasta;
    }
}