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

	definirDisponibilidadHoraria = async (req, res, next) =>
	{
		try
		{
			const id = req.params.id;
			const disponibilidades = req.body;

			const respuestaDisponibilidad = await this.service.definirDisponibilidadHoraria(id, disponibilidades);

			if (!respuestaDisponibilidad.success)
				return res.status(errorStatusCodes[respuestaDisponibilidad.reason]).json(respuestaDisponibilidad.message);

			return res.status(201).json(respuestaDisponibilidad);
		} catch (error)
		{
			next(error);
		}
	};

	modificarDisponibilidad = async (req, res, next) =>
	{
		try
		{
			const id = req.params.id;

			const disponibilidades = req.body;

			const respuestaModificacion = await this.service.modificarDisponibilidadHoraria(id, disponibilidades);

			if (!respuestaModificacion.success)
				return res.status(errorStatusCodes[respuestaModificacion.reason]).json(respuestaModificacion.message);

			return res.status(200).json(respuestaModificacion);
		} catch (error)
		{
			next(error);
		}
	};

	obtenerDisponibilidadHoraria = async (req, res, next) =>
	{
		try
		{
			const id = req.params.id;

			const respuestaDisponibilidad = await this.service.obtenerDisponibilidadHoraria(id);

			if (!respuestaDisponibilidad.success)
				return res.status(errorStatusCodes[respuestaDisponibilidad.reason]).json(respuestaDisponibilidad.message);

			return res.status(200).json(respuestaDisponibilidad);
		} catch (error)
		{
			next(error);
		}
	};
}
