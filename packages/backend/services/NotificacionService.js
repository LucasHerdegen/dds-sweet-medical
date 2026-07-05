import { NotificacionRepository } from '../repositories/NotificacionRepository.js';

export class NotificacionService
{
	/** @type {NotificacionRepository} */ notificacionRepository;

	constructor(notificacionRepository)
	{
		this.notificacionRepository = notificacionRepository;
	}

	getNotifications = async (userId, leida, page = 1, limit = 10, sort = 'desc', search = '') =>
	{
		const resultado = await this.notificacionRepository.getByUserId(userId, leida, page, limit, sort, search);

		if (!resultado)
			return {
				success: true,
				data: [],
				paginacion: {
					totalItems: 0,
					totalPaginas: 0,
					paginaActual: page,
					limitePorPagina: limit,
					totalNoLeidas: 0
				}
			};

		const totalPaginas = Math.ceil(resultado.totalNotificaciones / limit);

		return {
			success: true,
			data: resultado.notificaciones,
			paginacion: {
				totalItems: resultado.totalNotificaciones,
				totalPaginas: totalPaginas,
				paginaActual: page,
				limitePorPagina: limit,
				totalNoLeidas: resultado.totalNoLeidas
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

	markAllNotificationsAsRead = async userId =>
	{
		await this.notificacionRepository.markAllNotificationsAsRead(userId);
		return { success: true };
	};
}
