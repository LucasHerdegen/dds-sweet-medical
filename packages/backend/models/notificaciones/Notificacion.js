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

	constructor({ destinatario, remitente, mensaje, fechaHoraLeida })
	{
		if (!destinatario || !remitente || !mensaje || !fechaHoraLeida)
			throw new Error('Parámetros faltantes a la hora de construir Notificación');

		this.destinatario = destinatario;
		this.remitente = remitente;
		this.fechaHoraCreacion = new Date();
		this.mensaje = mensaje;
		this.leida = false;
	}

	marcarComoLeida()
	{
		this.leida = true;
		this.fechaHoraLeida = new Date();
	}
}
