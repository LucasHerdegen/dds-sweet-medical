import { TurnosService } from '../services/TurnosService.js';

export class TurnosController
{
	constructor({
		turnosService = new TurnosService()
	} = {})
	{
		this.turnosService = turnosService;
	}

	buscarTurnosPorMedico = async (req, res, next) =>
	{
		try
		{
			const paginacion = this.extraerPaginacion(req.query);
			const medico = req.params.medicoId;
			const resultado = await this.turnosService.obtenerPorCriterio({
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
			const resultado = await this.turnosService.obtenerPorCriterio({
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
			const resultado = await this.turnosService.obtenerPorCriterio({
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
			const resultado = await this.turnosService.obtenerPorCriterio({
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
			const resultado = await this.turnosService.obtenerPorRangoDeFechas({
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

	crearTurno = async (req, res, next) =>
	{
		try
		{
			const datosTurno = this.extraerYValidarBodyTurno(req.body);
			if (datosTurno === null)
			{
				return res.status(400).json({
					success: false,
					reason: 'BAD_REQUEST',
					message: 'El cuerpo del turno es invalido'
				});
			}
			const turnoCreado = this.turnosService.crearTurno(datosTurno);

			return res.status(201).json({ status: 'success', data: turnoCreado });
		} catch (error)
		{
			return next(error);
		}
	};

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

	extraerYValidarBodyTurno(body)
	{
		if (!body || typeof body !== 'object' || Array.isArray(body))
		{
			return null;
		}
		const camposPermitidos = ['medico', 'paciente', 'sede', 'practica', 'fechaHora'];
		const camposBody = Object.keys(body);
		const camposNoPermitidos = camposBody.filter(campo => !camposPermitidos.includes(campo));

		if (camposNoPermitidos.length > 0)
		{
			return null;
		}

		const camposFaltantes = camposPermitidos.filter(campo => body[campo] === undefined);

		if (camposFaltantes.length > 0)
		{
			return null;
		}

		return {
			medico: body.medico,
			paciente: body.paciente,
			sede: body.sede,
			practica: body.practica,
			fechaHora: body.fechaHora
		};
	}
}
