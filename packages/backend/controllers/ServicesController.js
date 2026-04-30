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

	createService = async (req, res, next) =>
	{
		try
		{
			const serviceResponse = await this.service.createService(req.params.id, req.body);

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
			const serviceResponse = await this.service.deleteService(req.params.id, req.params.serviceId);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(204).end();
		} catch (error)
		{
			next(error);
		}
	};
}
