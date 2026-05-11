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

	reservarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		const pacienteId = req.body.pacienteId;
		try
		{
			const turno = await this.service.reservar(turnoId, pacienteId);
		} catch (error)
		{
			next(error);
		}
	};

	cancelarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		const pacienteId = req.body.pacienteId;
		const motivo = req.body.motivo;
		try
		{
			const turnoCancelado = await this.service.cancelar(turnoId, pacienteId, motivo);
		} catch (error)
		{
			next(error);
		}
	};

	consultarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		try
		{
			const listaObtenida = await this.service.consultar(turnoId);
		} catch (error)
		{
			next(error);
		}
	};
}
