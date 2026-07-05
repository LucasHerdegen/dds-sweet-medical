import { TurnoService } from '../services/TurnoService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class TurnoController
{
	constructor({ turnosService = new TurnoService() } = {})
	{
		this.service = turnosService;
	}

	crearCambioFecha = async (req, res, next) =>
	{
		try
		{
			const turnoId = req.params.turnoId;
			const pacienteId = req.user.rolId;
			const serviceResponse = await this.service.crearCambioFecha(pacienteId, turnoId, req.body, req.user);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(201).json({ stat: 'success', data: serviceResponse.data });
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
			const pacienteId = req.user.rolId;
			const serviceResponse = await this.service.modificarCambioFecha(
				pacienteId,
				turnoId,
				cambioId,
				req.body,
				req.user
			);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json({ stat: 'success', data: serviceResponse.data });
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
			const pacienteId = req.user.rolId;
			const serviceResponse = await this.service.eliminarPropuestaFecha(pacienteId, turnoId, propuestaId, req.user);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(204).end();
		} catch (error)
		{
			next(error);
		}
	};

	updateTurnoMedico = async (req, res, next) =>
	{
		try
		{
			const turnoId = req.params.idTurno;
			const medicoId = req.user.rolId;

			const serviceResponse = await this.service.updateTurno(turnoId, medicoId, req.body, req.user.id);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json({ stat: 'success', data: serviceResponse });
		} catch (error)
		{
			next(error);
		}
	};

	marcarRealizadoTurno = async (req, res, next) =>
	{
		try
		{
			const turnoId = req.params.idTurno;
			const medicoId = req.user.rolId;

			const serviceResponse = await this.service.marcarRealizadoTurno(turnoId, medicoId);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json({ stat: 'success', data: serviceResponse });
		} catch (error)
		{
			next(error);
		}
	};

	crearTurno = async (req, res, next) =>
	{
		try
		{
			const datosTurno = this.extraerBodyTurno(req.body);
			if (datosTurno === null)
			{
				return res.status(400).json({
					success: false,
					reason: 'BAD_REQUEST',
					message: 'El cuerpo del turno es invalido'
				});
			}
			const turnoCreado = this.service.crearTurno(datosTurno);

			return res.status(201).json({ status: 'success', data: turnoCreado });
		} catch (error)
		{
			return next(error);
		}
	};

	reservarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		const pacienteId = req.user.rolId;
		try
		{
			const turnoServiceResponse = await this.service.reservarElTurno(turnoId, pacienteId);
			return this.retornarStatusCode(201, res, turnoServiceResponse);
		} catch (error)
		{
			next(error);
		}
	};

	cancelarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		const pacienteId = req.user.rolId;
		const motivo = req.body.motivo;
		try
		{
			const turnoServiceResponse = await this.service.cancelarElTurno(turnoId, pacienteId, motivo);
			return this.retornarStatusCode(204, res, turnoServiceResponse);
		} catch (error)
		{
			next(error);
		}
	};

	consultarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		const pacienteId = req.user.rolId;
		try
		{
			const turnoServiceResponse = await this.service.consultarElTurno(pacienteId, turnoId);
			return this.retornarStatusCode(200, res, turnoServiceResponse);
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

	getCriterios = async (req, res, next) =>
	{
		try
		{
			const criterios = await this.service.obtenerCriterios();
			return res.status(200).json({ data: criterios });
		} catch (error)
		{
			next(error);
		}
	};

	buscarTurnosPorCriterio = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const pacienteId = req.user.rolId;
			const { medico, sede, especialidad, practica, inicio, fin, sortBy } = req.query;
			if (!medico && !sede && !especialidad && !practica && !inicio && !fin)
				return res.status(400).json({
					success: false,
					reason: 'BAD_REQUEST',
					message: 'Se requiere al menos un criterio de búsqueda o un rango de fechas'
				});

			const resultado = await this.service.obtenerPorCriterio({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.limitePorPagina,
				criterios: { medico, sede, especialidad, practica, inicio, fin },
				pacienteId: pacienteId,
				sortBy: sortBy
			});

			return res.status(200).json(resultado);
		} catch (error)
		{
			next(error);
		}
	};

	buscarTurnosPorPeriodo = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const pacienteId = req.user.rolId;
			const inicio = req.query.inicio;
			const fin = req.query.fin;
			const resultado = await this.service.obtenerPorRangoDeFechas({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.limitePorPagina,
				inicio: inicio,
				fin: fin,
				pacienteId: pacienteId
			});
			return res.status(200).json(resultado);
		} catch (error)
		{
			return next(error);
		}
	};

	cancelarTurnoMedico = async (req, res, next) =>
	{
		const idMedico = req.user.rolId;
		const idTurno = req.params.idTurno;
		const motivo = req.body.motivo;
		try
		{
			const turnoServiceResponse = await this.service.cancelarTurnoMedico(idMedico, idTurno, motivo);
			return this.retornarStatusCode(200, res, turnoServiceResponse);
		} catch (error)
		{
			return next(error);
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

	extraerPaginacion(query)
	{
		const numeroPagina = query?.page === undefined ? 1 : Number(query.page);
		const limitePorPagina = query?.limit === undefined ? 10 : Number(query.limit);

		this.validarEnteroPositivo(numeroPagina, 'page');
		this.validarEnteroPositivo(limitePorPagina, 'limit');

		return { numeroPagina, limitePorPagina };
	}

	validarEnteroPositivo(numero, campo)
	{
		if (numero <= 0 || !Number.isInteger(numero))
		{
			const error = new Error(`El campo ${campo} debe ser un entero positivo`);
			error.status = 400;
			throw error;
		}
	}

	extraerBodyTurno(body)
	{
		return {
			medico: body.medico,
			paciente: body.paciente,
			sede: body.sede,
			practica: body.practica,
			especialidad: body.especialidad,
			fechaHora: body.fechaHora
		};
	}

	retornarStatusCode(code, res, turnoServiceResponse)
	{
		if (!turnoServiceResponse.success)
		{
			return res.status(errorStatusCodes[turnoServiceResponse.reason] || 400).json(turnoServiceResponse);
		}
		return res.status(code).json({ stat: 'success', data: turnoServiceResponse.data });
	}

	getTurnosPaciente = async (req, res, next) =>
	{
		try
		{
			const serviceResponse = await this.service.getTurnosPaciente(req.user.rolId);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json(serviceResponse);
		} catch (exception)
		{
			next(exception);
		}
	};

	getTurnosMedico = async (req, res, next) =>
	{
		try
		{
			const serviceResponse = await this.service.getTurnosMedico(req.user.rolId);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json(serviceResponse);
		} catch (exception)
		{
			next(exception);
		}
	};

	getTurnoMedico = async (req, res, next) =>
	{
		try
		{
			const medicoId = req.user.rolId;
			const turnoId = req.params.idTurno;
			const serviceResponse = await this.service.consultarTurnoMedico(medicoId, turnoId);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(200).json(serviceResponse);
		} catch (error)
		{
			next(error);
		}
	};
}
