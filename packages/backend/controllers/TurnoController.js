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
			const turnoId = req.params.turnoId;
			const serviceResponse = await this.service.crearCambioFecha(turnoId, req.body);

			return res.status(201).json({ stat: 'success', data: serviceResponse });
		} catch (error)
		{
			next(error);
		}
	};

	modificarCambioFecha = async (req, res, next) =>
	{
		try
		{
			const turnoId = req.params.turnoId;
			const cambioId = req.params.propuestaId;
			const serviceResponse = await this.service.modificarCambioFecha(turnoId, cambioId, req.body);

			return res.status(200).json({ stat: 'success', data: serviceResponse });
		} catch (error)
		{
			next(error);
		}
	};

	eliminarPropuestaFecha = async (req, res, next) =>
	{
		try
		{
			const turnoId = req.params.turnoId;
			const propuestaId = req.params.propuestaId;
			const serviceResponse = await this.service.eliminarPropuestaFecha(turnoId, propuestaId);

			return res.status(204).end();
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

	getTurnos = async (req, res, next) =>
	{
		const filtros = this.extraerFiltros(req.query);

		try
		{
			const resultado = await this.service.obtenerTodos(filtros);
			return res.status(200).json({ data: resultado });
		} catch (error)
		{
			next(error);
		}
	};

	extraerFiltros(query)
	{
		const filtros = {};

		if (query.medicoId !== undefined)
		{
			filtros.medicoId = query.medicoId;
		}

		if (query.nombreEspecialidad !== undefined)
		{
			filtros.nombreEspecialidad = query.nombreEspecialidad;
		}

		if (query.nombrePractica !== undefined)
		{
			filtros.nombrePractica = query.nombrePractica;
		}

		return filtros;
	}
}
