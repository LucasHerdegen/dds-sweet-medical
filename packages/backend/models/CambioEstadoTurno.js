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

    constructor(fechaHoraIngreso,estado,turno,usuario,motivo){
        this.fechaHoraIngreso = fechaHoraIngreso;
        this.estado = estado;
        this.turno = turno;
        this.usuario = usuario;
        this.motivo = motivo;
    }
};