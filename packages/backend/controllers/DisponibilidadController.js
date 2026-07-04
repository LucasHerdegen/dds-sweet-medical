/**
 * @author LFC
 */
import { DisponibilidadService } from '../services/DisponibilidadService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

export class DisponibilidadController
{
	/** @type { DisponibilidadService } */ service;

	constructor(service)
	{
		this.service = service;
	}

	definirDisponibilidadesHoraria = async (req, res, next) =>
	{
		try
		{
			const id = req.user.rolId;
			const disponibilidad = req.body;

			const respuestaDisponibilidad = await this.service.definirDisponibilidadHoraria(id, disponibilidad);

			if (!respuestaDisponibilidad.success)
				return res.status(errorStatusCodes[respuestaDisponibilidad.reason]).json(respuestaDisponibilidad.message);

			return res.status(201).json(respuestaDisponibilidad);
		} catch (error)
		{
			next(error);
		}
	};

	modificarDisponibilidadHoraria = async (req, res, next) =>
	{
		try
		{
			const medicoId = req.user.rolId;

			const disponibilidadId = req.params.idDisponibilidad;

			const nuevaDisponibilidad = req.body;

			const respuestaModificacion = await this.service.modificarDisponibilidadHoraria(
				medicoId,
				disponibilidadId,
				nuevaDisponibilidad
			);

			if (!respuestaModificacion.success)
				return res.status(errorStatusCodes[respuestaModificacion.reason]).json(respuestaModificacion.message);

			return res.status(200).json(respuestaModificacion);
		} catch (error)
		{
			next(error);
		}
	};

	obtenerDisponibilidadesHoraria = async (req, res, next) =>
	{
		try
		{
			const id = req.user.rolId;

			const filtros = this.extraerFiltros(req.query);

			const respuestaDisponibilidad = await this.service.obtenerDisponibilidadHoraria(id, filtros);

			if (!respuestaDisponibilidad.success)
				return res.status(errorStatusCodes[respuestaDisponibilidad.reason]).json(respuestaDisponibilidad.message);

			return res.status(200).json(respuestaDisponibilidad);
		} catch (error)
		{
			next(error);
		}
	};

	eliminarDisponibilidadHoraria = async (req, res, next) =>
	{
		try
		{
			const medicoId = req.user.rolId;

			const disponibilidadId = req.params.idDisponibilidad;

			const respuestaEliminarDisponibilidad = await this.service.eliminarDisponibilidadHoraria(
				medicoId,
				disponibilidadId
			);

			if (!respuestaEliminarDisponibilidad.success)
				return res.status(errorStatusCodes[respuestaEliminarDisponibilidad.reason]).json(
					respuestaEliminarDisponibilidad.message
				);

			return res.status(200).json(respuestaEliminarDisponibilidad);
		} catch (error)
		{
			next(error);
		}
	};

	extraerFiltros(query)
	{
		const filtros = {};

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
