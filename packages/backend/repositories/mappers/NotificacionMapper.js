import { Notificacion } from '../../models/notificaciones/Notificacion.js';

export class NotificacionMapper
{
	/**
	 * @param {Object} documentoMongo
	 * @returns {Notificacion}
	 */
	static toDomain(documentoMongo)
	{
		if (!documentoMongo) return null;

		const notificacion = new Notificacion({
			destinatario: documentoMongo.destinatario,
			remitente: documentoMongo.remitente,
			mensaje: documentoMongo.mensaje,
			fechaHoraLeida: documentoMongo.fechaHoraLeida
		});

		notificacion.id = documentoMongo._id?.toString() || documentoMongo._id;
		notificacion.fechaHoraCreacion = documentoMongo.fechaHoraCreacion;
		notificacion.leida = documentoMongo.leida;

		return notificacion;
	}

	/**
	 * @param {Notificacion} notificacion
	 * @returns {Object}
	 */
	static toPersistence(notificacion)
	{
		return {
			destinatario: notificacion.destinatario.id,
			remitente: notificacion.remitente.id,
			fechaHoraCreacion: notificacion.fechaHoraCreacion,
			fechaHoraLeida: notificacion.fechaHoraLeida,
			mensaje: notificacion.mensaje,
			leida: notificacion.leida
		};
	}
}
