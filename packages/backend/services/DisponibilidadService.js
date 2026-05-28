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
			const disponibilidadHoraria = await this.construirDisponibilidad(disponibilidad, medico);

			if (disponibilidadHoraria.success === false)
				return disponibilidadHoraria;

			medico.agregarDisponibilidad(disponibilidadHoraria);
		}

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades };
	};

	obtenerDisponibilidadHoraria = async (id, filtros = {}) =>
	{
		const medico = await this.medicoRepository.getById(id, filtros);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + id };

		return { success: true, disponibilidades: medico.disponibilidades };
	};

	modificarDisponibilidadHoraria = async (medicoId, disponibilidadId, nuevaDisponibilidad) =>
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

		const disponibilidadHoraria = await this.construirDisponibilidad(nuevaDisponibilidad, medico);

		if (disponibilidadHoraria.success === false)
			return disponibilidadHoraria;

		disponibilidadHoraria.id = disponibilidadId;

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

	/**
	 * @param { any } disponibilidad
	 * @param { Medico } medico
	 * @returns DisponibilidadHoraria
	 */
	construirDisponibilidad = async (disponibilidad, medico) =>
	{
		const sede = await this.sedeRepository.getById(disponibilidad.sede);

		if (!sede)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encontro la sede con ID ' + disponibilidad.sede
			};

		let servicio;
		if (disponibilidad.servicio.tipo === 'practica')
			servicio = medico.obtenerPracticaPorNombre(disponibilidad.servicio.nombre);

		if (disponibilidad.servicio.tipo === 'especialidad')
			servicio = medico.obtenerEspecialidadPorNombre(disponibilidad.servicio.nombre);

		if (servicio == undefined)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encontró el servicio ' + disponibilidad.servicio
			};

		const disponibilidadHoraria = new DisponibilidadHoraria(
			{
				diaSemana: disponibilidad.dia,
				horaDesde: disponibilidad.desde,
				horaHasta: disponibilidad.hasta,
				sede,
				servicio
			}
		);

		const disponibilidadAntigua = medico.seSuperponeAlgunaDisponiblidad(disponibilidadHoraria);
		if (disponibilidadAntigua !== undefined)
		{
			return {
				success: false,
				reason: 'CONFLICT',
				message: {
					message: 'La disponibilidad nueva se superpone con una disponibilidad ya guardada',
					disponibilidadNueva: disponibilidadHoraria,
					disponibilidadSuperpuesta: disponibilidadAntigua
				}
			};
		}

		return disponibilidadHoraria;
	};
}
