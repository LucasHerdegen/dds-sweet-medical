/**
 * @author LH
 */

import { ServicesService } from '../services/ServicesService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class ServicesController
{
	/** @type { ServicesService } */
	service;

	constructor(service)
	{
		this.service = service;
	}

	obtenerServices = async (req, res, next) =>
	{
		try
		{
			const serviceResponse = await this.service.obtenerServices(req.user.rolId);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json(serviceResponse);
		} catch (error)
		{
			next(error);
		}
	};

	createService = async (req, res, next) =>
	{
		try
		{
			const serviceResponse = await this.service.createService(req.user.rolId, req.body);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(201).json(serviceResponse);
		} catch (error)
		{
			next(error);
		}
	};

	deleteService = async (req, res, next) =>
	{
		try
		{
			const tipo = req.query.tipo;

			if (!tipo)
				return res.status(400).json({
					success: false,
					reason: 'BAD_REQUEST',
					message: 'Tipo de servicio requerido (especialidad | practica)'
				});

			const serviceResponse = await this.service.deleteService(req.user.rolId, req.params.serviceId, tipo);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(204).end();
		} catch (error)
		{
			next(error);
		}
	};

	updateService = async (req, res, next) =>
	{
		try
		{
			const serviceResponse = await this.service.updateService(req.user.rolId, req.params.serviceId, req.body);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json(serviceResponse);
		} catch (error)
		{
			next(error);
		}
	};
}
