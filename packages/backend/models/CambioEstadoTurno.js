import {EstadoTurno} from "./EstadoTurno.js";
import {Turno} from "./Turno.js";
import {Usuario} from "./Usuario.js";

export class CambioEstadoTurno{
    
    /**@type {Date} */ fechaHoraIngreso;
    /**@type {EstadoTurno} */ estado;
    /**@type {Turno} */ turno;
    /**@type {Usuario} */ usuario;
    /**@type {string} */ motivo;

    /**
     * 
     * @param {Date} fechaHoraIngreso 
     * @param {EstadoTurno} estado
     * @param {Turno} turno 
     * @param {Usuario} usuario
     * @param {string} motivo  
     */

    // realmente es necesario recibir el motivo y el usuario? 
    constructor(fechaHoraIngreso,estado,turno,usuario,motivo){

        if(!fechaHoraIngreso || !estado || !turno || !usuario || !motivo) throw new Error("Parametros faltantes a la hora de construir la clase 'CambioEstadoTurno'");

        this.fechaHoraIngreso = fechaHoraIngreso;
        this.estado = estado;
        this.turno = turno;
        this.usuario = usuario;
        this.motivo = motivo;
    }
};