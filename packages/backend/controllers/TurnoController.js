import { TurnoService } from '../services/TurnoService.js';

export class TurnoController
{
	constructor()
	{
		this.service = new TurnoService();
	}

	crearCambioFecha = async (req, res, next) =>
	{
		try
		{
			const turnoId = req.params.id;
			const serviceResponse = await this.service.crearCambioFecha(turnoId, req.body);
		} catch (error)
		{
			next(error);
		}
	};
}
