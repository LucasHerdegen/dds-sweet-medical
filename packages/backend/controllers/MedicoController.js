// backend/controllers/MedicoController.js
import { MedicosService } from '../services/MedicosService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class MedicosController
{
	/** @type { MedicosService } */
	service;

	constructor(service)
	{
		this.service = service;
	}

	register = async (req, res, next) =>
	{
		try
		{
			const result = await this.service.registrarMedico(req.body);

			if (!result.success)
				return res.status(errorStatusCodes[result.reason] || 400).json(result);

			return res.status(201).json(result);
		} catch (error)
		{
			next(error);
		}
	};

	get = async (req, res, next) =>
	{
		try
		{
			const result = await this.service.getMedico(req.params.id);

			if (!result.success)
				return res.status(errorStatusCodes[result.reason] || 400).json(result);

			return res.status(200).json(result);
		} catch (error)
		{
			next(error);
		}
	};
}
