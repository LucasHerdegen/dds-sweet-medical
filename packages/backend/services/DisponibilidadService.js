/**
 * @author LFC
 */

import { DisponibilidadHoraria } from '../models/turnos/DisponibilidadHoraria.js';
import { EspecialidadRepository } from '../repositories/EspecialidadRepository.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PracticaRepository } from '../repositories/PracticaRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';

export class DisponibilidadService
{
	/** @type { MedicoRepository }*/ medicoRepository;
	/** @type { SedeRepository } */ sedeRepository;
	/** @type { EspecialidadRepository } */ especialidadRepository;
	/** @type { PracticaRepository} */ practicaRepository;
	constructor(medicoRepository, sedeRepository, especialidadRepository, practicaRepository)
	{
		this.medicoRepository = medicoRepository;
		this.sedeRepository = sedeRepository;
		this.especialidadRepository = especialidadRepository;
		this.practicaRepository = practicaRepository;
	}

	definirDisponibilidadHoraria = async (id, disponibilidades) =>
	{
		const medico = await this.medicoRepository.getById(id);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + id };

		for (const disponibilidad of disponibilidades)
		{
			const sede = await this.sedeRepository.findOrCreate(disponibilidad.sede);

			const disponibilidadHoraria = new DisponibilidadHoraria(
				{
					diaSemana: disponibilidad.dia,
					horaDesde: disponibilidad.desde,
					horaHasta: disponibilidad.hasta,
					sede
				}
			);

			if (disponibilidad.especialidad !== undefined)
			{
				const especialidad = medico.obtenerEspecialidadPorNombre(disponibilidad.especialidad);

				if (especialidad === undefined)
					return {
						success: false,
						reason: 'NOT_FOUND',
						message: 'No se encontró la disponibilidad con nombre' + disponibilidad.especialidad
					};

				disponibilidadHoraria.especialidad = especialidad;
			}
			if (disponibilidad.practica !== undefined)
			{
				const practica = medico.obtenerPracticaPorNombre(disponibilidad.practica);

				if (practica === undefined)
					return {
						success: false,
						reason: 'NOT_FOUND',
						message: 'No se encontró la practia con nombre' + disponibilidad.practica
					};

				disponibilidadHoraria.practica = practica;
			}

			const disponibilidadAntigua = medico.seSuperponeAlgunaDisponiblidad(disponibilidadHoraria);
			if (disponibilidadAntigua !== undefined)
			{
				return {
					success: false,
					reason: 'CONFLICT',
					message: {
						message: 'La disponibilidad nueva se superpone con una disponibilidad ya guardada',
						disponibilidadNueva: disponibilidadHoraria,
						disponibilidadAntigua: disponibilidadAntigua
					}
				};
			}
			medico.agregarDisponibilidad(disponibilidadHoraria);
		}

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades };
	};

	obtenerDisponibilidadHoraria = async id =>
	{
		const medico = await this.medicoRepository.getById(id);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + id };

		return { success: true, disponibilidades: medico.disponibilidades };
	};

	modificarDisponibilidadHoraria = async (medicoId, disponibilidadId, nuevaDisponibilidad) =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + medicoId };

		const sede = await this.sedeRepository.findOrCreate(nuevaDisponibilidad.sede);

		const disponibilidadHoraria = new DisponibilidadHoraria(
			{
				diaSemana: nuevaDisponibilidad.dia,
				horaDesde: nuevaDisponibilidad.desde,
				horaHasta: nuevaDisponibilidad.hasta,
				sede
			}
		);
		disponibilidadHoraria.id = disponibilidadId;

		if (!medico.tieneDisponiblidadHoraria(disponibilidadId))
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encotró la disponibilidad horaria con ID' + disponibilidadId
			};

		if (disponibilidad.especialidad !== undefined)
		{
			const especialidad = medico.obtenerEspecialidadPorNombre(disponibilidad.especialidad);

			if (especialidad === undefined)
				return {
					success: false,
					reason: 'NOT_FOUND',
					message: 'No se encontró la disponibilidad con nombre' + disponibilidad.especialidad
				};

			disponibilidadHoraria.especialidad = especialidad;
		}
		if (disponibilidad.practica !== undefined)
		{
			const practica = medico.obtenerPracticaPorNombre(disponibilidad.practica);

			if (practica === undefined)
				return {
					success: false,
					reason: 'NOT_FOUND',
					message: 'No se encontró la practia con nombre' + disponibilidad.practica
				};

			disponibilidadHoraria.practica = practica;
		}

		const disponibilidadSuperpuesta = medico.seSuperponeAlgunaDisponiblidad(disponibilidadHoraria);

		if (disponibilidadSuperpuesta !== undefined)
			return {
				success: false,
				reason: 'CONFLICT',
				message: {
					message: 'La disponibilidad modificada se superpone con una disponibilidad ya guardada',
					disponibilidadModificada: disponibilidadHoraria,
					disponibilidadSuperpuesta: disponibilidadSuperpuesta
				}
			};

		medico.modificarDisponibilidad(disponibilidadHoraria);

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades };
	};

	eliminarDisponibilidadHoraria = async (medicoId, disponibilidadId) =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + medicoId };

		if (!medico.tieneDisponiblidadHoraria(disponibilidadId))
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encotró la disponibilidad horaria con ID' + disponibilidadId
			};

		medico.removerDisponibilidadHoraria(disponibilidadId);

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades };
	};
}
