import { SedeService } from '../services/SedeService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class SedeController
{
	/** @type { SedeService } */ sedeService;
	constructor(sedeService)
	{
		this.sedeService = sedeService;
	}

	getSedes = async (req, res, next) =>
	{
		try
		{
			const id = req.params.id;

			const respuestaSedes = await this.sedeService.getSedes(id);

			if (!respuestaSedes.success)
				return res.status(errorStatusCodes[respuestaSedes.reason]).json(respuestaSedes.message);

			return res.status(200).json(respuestaSedes);
		} catch (error)
		{
			next(error);
		}
	};
}
