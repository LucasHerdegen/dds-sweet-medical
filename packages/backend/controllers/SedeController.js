import { SedeService } from '../services/SedeService.js';

export class SedeController
{
	/** @type { SedeService } */ sedeService;
	constructor(sedeService)
	{
		this.sedeService = sedeService;
	}

	createSedes = async (req, res, next) =>
	{
		try
		{
			const id = req.params.id;
			const sedes = req.body;

			const resSedes = await this.sedeService.createSedes(id, sedes);

			return res.status(201).json(resSedes);
		} catch (error)
		{
			next(error);
		}
	};

	getSedes = async (req, res, next) =>
	{
		try
		{
			const id = req.params.id;

			const resSedes = await this.sedeService.getSedes(id);

			return res.status(200).json(resSedes);
		} catch (error)
		{
			next(error);
		}
	};
}
