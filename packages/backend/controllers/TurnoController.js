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
			const pacienteId = req.params.id;
			const serviceResponse = await this.service.crearCambioFecha(pacienteId, turnoId, req.body);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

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
			const pacienteId = req.params.propuestaId;
			const serviceResponse = await this.service.modificarCambioFecha(pacienteId, turnoId, cambioId, req.body);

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
			const pacienteId = req.params.id;
			const serviceResponse = await this.service.eliminarPropuestaFecha(pacienteId, turnoId, propuestaId);

			if (!serviceResponse.success)
				return res.status(errorStatusCodes[serviceResponse.reason] || 400).json(serviceResponse);

			return res.status(204).end();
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
		const pacienteId = req.params.pacienteId;
		try
		{
			const turnoServiceResponse = await this.service.reservarElTurno(turnoId, pacienteId);
			return this.retornarStatusCode(res, turnoServiceResponse);
		} catch (error)
		{
			next(error);
		}
	};

	cancelarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		const pacienteId = req.params.idPaciente;
		const motivo = req.body.motivo;
		try
		{
			const turnoServiceResponse = await this.service.cancelarElTurno(turnoId, pacienteId, motivo);
			return this.retornarStatusCode(res, turnoServiceResponse);
		} catch (error)
		{
			next(error);
		}
	};

	consultarTurno = async (req, res, next) =>
	{
		const turnoId = req.params.turnoId;
		const pacienteId = req.params.pacienteId;
		try
		{
			const turnoServiceResponse = await this.service.consultarElTurno(pacienteId, turnoId);
			return this.retornarStatusCode(res, turnoServiceResponse);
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

	buscarTurnosPorMedico = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const medico = req.params.medicoId;
			const resultado = await this.service.obtenerPorCriterio({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				criterio: { medico: medico }
			});
			return res.status(200).json(resultado);
		} catch (error)
		{
			return next(error);
		}
	};

	buscarTurnosPorEspecialidad = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const especialidad = req.params.especialidadId;
			const resultado = await this.service.obtenerPorCriterio({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				criterio: { especialidad: especialidad }
			});
			return res.status(200).json(resultado);
		} catch (error)
		{
			return next(error);
		}
	};

	buscarTurnosPorPractica = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const practica = req.params.practicaId;
			const resultado = await this.service.obtenerPorCriterio({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				criterio: { practica: practica }
			});
			return res.status(200).json(resultado);
		} catch (error)
		{
			return next(error);
		}
	};

	buscarTurnosPorSede = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const sede = req.params.sedeId;
			const resultado = await this.service.obtenerPorCriterio({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				criterio: { sede: sede }
			});
			return res.status(200).json(resultado);
		} catch (error)
		{
			return next(error);
		}
	};

	buscarTurnosPorPeriodo = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const inicio = req.params.inicio;
			const fin = req.params.fin;
			const resultado = await this.service.obtenerPorRangoDeFechas({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				inicio: inicio,
				fin: fin
			});
			return res.status(200).json(resultado);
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
			throw new Error(`El campo ${campo} debe ser un entero positivo`);
		}
	}

	extraerBodyTurno(body)
	{
		return {
			medico: body.medico,
			paciente: body.paciente,
			sede: body.sede,
			practica: body.practica,
			fechaHora: body.fechaHora
		};
	}

	retornarStatusCode(res, turnoServiceResponse)
	{
		if (!turnoServiceResponse.success)
		{
			return res.status(errorStatusCodes[turnoServiceResponse.reason] || 400).json(turnoServiceResponse);
		}
		return res.status(200).json({ stat: 'success', data: turnoServiceResponse.data });
	}
}
