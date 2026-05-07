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
			const turno = await this.turnoServices.reservar(turnoId, pacienteId);

			return res.status(200).json({ stat: 'success', data: turno }); // checkear los status si son correctos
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
			const turnoCancelado = await this.turnoServices.cancelar(turnoId, pacienteId, motivo);

			return res.status(200).json({ stat: 'success', data: turnoCancelado });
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
			const listaObtenida = await this.turnoServices.consultar(turnoId);
			return res.status(200).json({ stat: 'success', data: listaObtenida });
		} catch (error)
		{
			next(error);
		}
	};
}
