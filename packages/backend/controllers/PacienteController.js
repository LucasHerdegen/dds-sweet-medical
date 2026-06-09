import { PacienteServices } from '../services/PacienteServices.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class PacienteController
{
	/** @type { PacienteServices } */
	service;

	constructor(service)
	{
		this.service = service;
	}

	register = async (req, res, next) =>
	{
		try
		{
			const result = await this.service.registrarPaciente(req.body);

			if (!result.success)
				return res.status(errorStatusCodes[result.reason] || 400).json(result);

			return res.status(201).json(result);
		} catch (error)
		{
			next(error);
		}
	};
}
