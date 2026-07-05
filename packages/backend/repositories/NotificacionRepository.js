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

	getByUserId = async (id, leida, page, limit, sort = 'desc', search = '') =>
	{
		const skip = (page - 1) * limit;
		const order = sort === 'asc' ? 1 : -1;
		const queryObj = { destinatario: id };
		if (leida !== undefined) queryObj.leida = leida;

		if (search && search.trim() !== '')
		{
			const regexSearch = { $regex: search.trim(), $options: 'i' };

			try
			{
				const UsuarioModel = mongoose.model('Usuario');
				const usuariosCoincidentes = await UsuarioModel.find({ nombreUsuario: regexSearch }).select('_id').lean();
				const usuariosIds = usuariosCoincidentes.map(u => u._id);

				queryObj.$or = [
					{ mensaje: regexSearch },
					{ remitente: { $in: usuariosIds } }
				];
			} catch (error)
			{
				console.error('Error al buscar usuarios para el filtro:', error);
				queryObj.mensaje = regexSearch;
			}
		}

		const notificacionesMongo = await this.notificacionModel.find(queryObj)
			.populate('remitente', 'nombreUsuario')
			.skip(skip)
			.limit(limit)
			.sort({ fechaHoraCreacion: order })
			.lean();

		const totalNotificaciones = await this.notificacionModel.countDocuments(queryObj);

		const totalNoLeidas = await this.notificacionModel.countDocuments({ destinatario: id, leida: false });

		return {
			notificaciones: notificacionesMongo.map(docu => NotificacionMapper.toDomain(docu)),
			totalNotificaciones,
			totalNoLeidas
		};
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

	/**
	 * Actualizar todas las notificaciones como leidas
	 * @param {string} id
	 * @returns {Promise<Object>}
	 */
	markAllNotificationsAsRead = async id =>
	{
		return await this.notificacionModel.updateMany({ destinatario: id, leida: false }, {
			$set: {
				leida: true,
				fechaHoraLeida: new Date()
			}
		});
	};
}
