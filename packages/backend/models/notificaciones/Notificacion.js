/**
 * @author TGI
 */

export class Notificacion
{
	/** @type {string} */ id;
	/** @type {Usuario} */ destinatario;
	/** @type {Usuario} */ remitente;
	/** @type {Date} */ fechaHoraCreacion;
	/** @type {Date} */ fechaHoraLeida;
	/** @type {string} */ mensaje;
	/** @type {boolean} */ leida;

	constructor({ destinatario, remitente, mensaje, fechaHoraLeida = null })
	{
		if (!destinatario || !remitente || !mensaje)
			throw new Error('Parametros faltantes a la hora de construir Notificacion');

		this.destinatario = destinatario;
		this.remitente = remitente;
		this.fechaHoraCreacion = new Date();
		this.fechaHoraLeida = fechaHoraLeida;
		this.mensaje = mensaje;
		this.leida = fechaHoraLeida ? true : false;
	}

	marcarComoLeida()
	{
		this.leida = true;
		this.fechaHoraLeida = new Date();
	}
}
