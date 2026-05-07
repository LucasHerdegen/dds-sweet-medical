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
			const resultado = await this.turnosService.obtenerPorMedico({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				medico: medico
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
			const resultado = await this.turnosService.obtenerPorEspecialidad({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				especialidad: especialidad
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
			const resultado = await this.turnosService.obtenerPorPractica({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				practica: practica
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
			const resultado = await this.turnosService.obtenerPorSede({
				numeroDePagina: paginacion.numeroPagina,
				cantidadPorPagina: paginacion.cantidadPorPagina,
				sede: sede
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
