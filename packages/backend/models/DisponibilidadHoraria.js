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

    constructor(diaSemana,horaDesde,horaHasta){
        this.diaSemana = diaSemana;
        this.horaDesde = horaDesde;
        this.horaHasta = horaHasta;
    }
}