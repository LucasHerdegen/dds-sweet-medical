import { Usuario } from "./Usuario.js";
export class Notificacion {

    /** @type {string} */ id;
    /** @type {Usuario} */ destinatario;
    /** @type {Usuario} */ remitente;
    /** @type {Date} */ fechaHoraCreacion;
    /** @type {Date} */ fechaHoraLeida;
    /** @type {string} */ mensaje;
    /** @type {boolean} */ leida;


    constructor({id , destinatario , remitente, mensaje, fechaHoraCreacion, fechaHoraLeida, leida})
    {
        if (!id || !destinatario || !remitente || !mensaje || !fechaHoraCreacion || !fechaHoraLeida || !leida)
            throw new Error("Parámetros faltantes a la hora de construir Notificación");

        this.id = id;
        this.destinatario = destinatario;
        this.remitente = remitente;
        this.fechaHoraCreacion = fechaHoraCreacion;
        this.fechaHoraLeida = fechaHoraLeida;
        this.mensaje = mensaje;
        this.leida = leida;
    }

    marcarComoLeida()
    {
        this.leida = true; 
        this.fechaHoraLeida = new Date(); 
    }
} 