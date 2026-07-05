import { ObraSocialService } from '../services/ObraSocialService.js';

export class ObraSocialController
{
	/** @type { ObraSocialService } */
	service;

	constructor(service)
	{
		this.service = service;
	}

	getAll = async (req, res, next) =>
	{
		try
		{
			const resultado = await this.service.obtenerTodas();
			return res.status(200).json(resultado);
		} catch (error)
		{
			next(error);
		}
	};
}