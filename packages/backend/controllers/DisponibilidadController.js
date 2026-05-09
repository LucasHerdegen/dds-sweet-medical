/**
 * @author LFC
 */
import { DisponibilidadService } from '../services/DisponibilidadService.js';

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

			const disponibilidades = await this.service.obtenerDisponibilidadHoraria(id);

			return res.status(200).json(disponibilidades);
		} catch (error)
		{
			next(error);
		}
	};
}
