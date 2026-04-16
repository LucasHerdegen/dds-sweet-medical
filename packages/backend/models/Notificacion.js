export class Notificacion {

    constructor(id , destinatario , remitente, mensaje, fechaHoraCreacion, fechaHoraLeida, leida){
        this.id = id;
        this.destinatario = destinatario;
        this.remitente = remitente;
        this.fechaHoraCreacion = fechaHoraCreacion;
        this.fechaHoraLeida = fechaHoraLeida;
        this.mensaje = mensaje;
        this.leida = leida;
    }

    marcarComoLeida(){
        this.leida = true; 
        this.fechaHoraLeida = new Date(); 
    }
} 