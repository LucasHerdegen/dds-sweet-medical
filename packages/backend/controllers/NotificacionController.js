import { NotificacionService } from '../services/NotificacionService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class NotificacionController
{
	/**@type {NotificacionService} */ service;
	constructor(service)
	{
		this.service = service;
	}

	extraerPaginacion(query)
	{
		const numeroPagina = query?.page === undefined ? 1 : Number(query.page);
		const limitePorPagina = query?.limit === undefined ? 10 : Number(query.limit);

		const sort = query?.sort === undefined ? 'desc' : query.sort.toLowerCase();

		if (numeroPagina <= 0 || !Number.isInteger(numeroPagina))
		{
			throw new Error('El campo page debe ser un entero positivo');
		}

		if (limitePorPagina <= 0 || !Number.isInteger(limitePorPagina))
		{
			throw new Error('El campo limit debe ser un entero positivo');
		}

		if (sort !== 'asc' && sort !== 'desc')
		{
			throw new Error('El campo sort debe ser asc o desc');
		}

		return {
			numeroPagina,
			limitePorPagina,
			sort
		};
	}

	getUnreadNotifications = async (req, res, next) =>
	{
		try
		{
			const { numeroPagina, limitePorPagina, sort } = this.extraerPaginacion(req.query);
			const notificationResponse = await this.service.getUnreadNotifications(
				req.params.id,
				numeroPagina,
				limitePorPagina,
				sort
			);

			if (!notificationResponse.success)
				return res.status(errorStatusCodes[notificationResponse.reason] || 400).json(notificationResponse);

			return res.status(200).json(notificationResponse);
		} catch (error)
		{
			next(error);
		}
	};

	getReadNotifications = async (req, res, next) =>
	{
		try
		{
			const { numeroPagina, limitePorPagina, sort } = this.extraerPaginacion(req.query);
			const notificationResponse = await this.service.getReadNotifications(
				req.params.id,
				numeroPagina,
				limitePorPagina,
				sort
			);

			if (!notificationResponse.success)
				return res.status(errorStatusCodes[notificationResponse.reason] || 400).json(notificationResponse);

			return res.status(200).json(notificationResponse);
		} catch (error)
		{
			next(error);
		}
	};

	markNotificationAsRead = async (req, res, next) =>
	{
		try
		{
			const notificationResponse = await this.service.markNotificationAsRead(req.params.id);

			if (!notificationResponse.success)
				return res.status(errorStatusCodes[notificationResponse.reason] || 400).json(notificationResponse);

			return res.status(200).json(notificationResponse);
		} catch (error)
		{
			next(error);
		}
	};
}
