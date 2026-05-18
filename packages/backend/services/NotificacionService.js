import { NotificacionRepository } from '../repositories/NotificacionRepository.js';

export class NotificacionService
{
	/** @type {NotificacionRepository} */ notificacionRepository;

	constructor(notificacionRepository)
	{
		this.notificacionRepository = notificacionRepository;
	}

	getUnreadNotifications = async (userId, page = 1, limit = 10, sort = 'desc') =>
	{
		const resultado = await this.notificacionRepository.getUnreadByUserId(userId, page, limit, sort);

		if (!resultado || resultado.notificaciones.length === 0)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: `No se encontraron notificaciones NO leidas del usuario con id ${userId}`
			};

		const totalPaginas = Math.ceil(resultado.totalNotificaciones / limit);

		return {
			success: true,
			data: resultado.notificaciones,
			paginacion: {
				totalItems: resultado.totalNotificaciones,
				totalPaginas: totalPaginas,
				paginaActual: page,
				limitePorPagina: limit
			}
		};
	};

	getReadNotifications = async (userId, page = 1, limit = 10, sort = 'desc') =>
	{
		const resultado = await this.notificacionRepository.getReadByUserId(userId, page, limit, sort);

		if (!resultado || resultado.notificaciones.length === 0)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: `No se encontraron notificaciones leidas del usuario con id ${userId}`
			};

		const totalPaginas = Math.ceil(resultado.totalNotificaciones / limit);

		return {
			success: true,
			data: resultado.notificaciones,
			paginacion: {
				totalItems: resultado.totalNotificaciones,
				totalPaginas: totalPaginas,
				paginaActual: page,
				limitePorPagina: limit
			}
		};
	};

	markNotificationAsRead = async notificationId =>
	{
		const notificacion = await this.notificacionRepository.markAsReadIt(notificationId);

		if (!notificacion)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: `No se encontro la notificacion con id ${notificationId}`
			};

		return { success: true, data: notificacion };
	};
}
