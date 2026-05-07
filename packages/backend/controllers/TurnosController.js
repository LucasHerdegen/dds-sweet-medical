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
			const filtros = this.extraerFiltros(req.query);
			const resultado = this.turnosService.obtenerPorMedico({ ...paginacion, filtros });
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
			const filtros = this.extraerFiltros(req.query);
			const resultado = this.turnosService.obtenerPorEspecialidad({ ...paginacion, filtros });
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

	extraerFiltros(query)
	{
		const filtros = {};

		if (query.medico !== undefined)
		{
			filtros.medico = query.medico;
		}

		if (query.especialidad !== undefined)
		{
			filtros.especialidad = query.especialidad;
		}

		return filtros;
	}

	extraerYValidarBodyTurno(body)
	{
		if (!body || typeof body !== 'object' || Array.isArray(body))
		{
			return null;
		}
		const camposPermitidos = ['medico', 'paciente', 'sede', 'practica'];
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
			practica: body.practica
		};
	}
}
