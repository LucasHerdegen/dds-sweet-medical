import { Notificacion } from "./Notificacion.js";

export class FactoryNotificacion {

    /**
     * 
     * @param {string} id
     * @param {Paciente} destinatario 
     * @param {Medico} remitente 
     * @param {string} mensaje
     * @param {Date} fechaHoraCreacion
     * @param {Date} fechaHoraLeida
     * @param {boolean} leida
     */
    // poder cambiar el mensaje segun el estado 
    // que pasaria si despues quiero cambiar el idioma de la notificacion? 
    
    crearSegunEstadoTurno(turno)
    {
        return new Notificacion({id: turno.id, destinatario: turno.paciente, remitente: turno.medico, mensaje: "Turno en sede: " + turno.sede.nombre + ", para la fecha " + turno.fechaHora.toLocaleString() + " ha sido " + turno.estado, fechaHoraCreacion: new Date(), fechaHoraLeida: null, leida: false}); 
    }

}