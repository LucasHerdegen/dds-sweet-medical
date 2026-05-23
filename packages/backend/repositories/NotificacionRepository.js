import mongoose from 'mongoose';
import { Notificacion } from '../models/notificaciones/Notificacion.js';
import { NotificacionMapper } from './mappers/NotificacionMapper.js';
import '../mongoose-schemas/usuarios/usuarioSchema.js';

export class NotificacionRepository
{
	/** @type {import('mongoose').Model} */ notificacionModel;
	constructor(model)
	{
		this.notificacionModel = model;
	}

	save = async notificacion =>
	{
		const nuevoDoc = await this.notificacionModel.create(NotificacionMapper.toPersistence(notificacion));
		return NotificacionMapper.toDomain(nuevoDoc.toObject());
	};

	/**
	 * Obtiene una notifiacion no leida por id
	 * @param {string} id
	 * @returns {Promise<Notificacion[] | null>}
	 */

	getUnreadByUserId = async (id, page, limit, sort = 'desc') =>
	{
		const skip = (page - 1) * limit;

		const order = sort === 'asc' ? 1 : -1;

		const notificacionesMongo = await this.notificacionModel.find({
			destinatario: id,
			leida: false
		})
			.populate('remitente', 'nombreUsuario')
			.skip(skip)
			.limit(limit)
			.sort({ fechaHoraCreacion: order })
			.lean();

		// if (!notificacionesMongo || notificacionesMongo.length === 0) return null;

		const totalNotificaciones = await this.notificacionModel.countDocuments({ destinatario: id, leida: false });

		return { notificaciones: notificacionesMongo.map(docu => NotificacionMapper.toDomain(docu)), totalNotificaciones };
	};

	/**
	 * Obtiene una notifiacion leida por id
	 * @param {string} id
	 * @returns {Promise<Notificacion[] | null>}
	 */

	getReadByUserId = async (id, page, limit, sort = 'desc') =>
	{
		const skip = (page - 1) * limit;

		const order = sort === 'asc' ? 1 : -1;

		const notificacionesMongo = await this.notificacionModel.find({
			destinatario: id,
			leida: true
		})
			.populate('remitente', 'nombreUsuario')
			.skip(skip)
			.limit(limit)
			.sort({ fechaHoraCreacion: order })
			.lean();

		// if (!notificacionesMongo || notificacionesMongo.length === 0) return null;

		const totalNotificaciones = await this.notificacionModel.countDocuments({ destinatario: id, leida: true });

		return { notificaciones: notificacionesMongo.map(docu => NotificacionMapper.toDomain(docu)), totalNotificaciones };
	};

	/**
	 * Actualiza una notificacion como leida
	 * @param {string} id
	 * @returns {Promise<Notificacion | null>}
	 */

	markAsReadIt = async id =>
	{
		const notificacionActualizada = await this.notificacionModel.findByIdAndUpdate(id, {
			leida: true,
			fechaHoraLeida: new Date()
		}, { returnDocument: 'after' })
			.populate('remitente', 'nombreUsuario')
			.lean();

		if (!notificacionActualizada) return null;

		return NotificacionMapper.toDomain(notificacionActualizada);
	};
}
