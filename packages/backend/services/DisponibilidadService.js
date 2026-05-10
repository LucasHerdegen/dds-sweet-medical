/**
 * @author LFC
 */

import { DisponibilidadHoraria } from '../models/turnos/DisponibilidadHoraria.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';

export class DisponibilidadService
{
	/** @type { MedicoRepository }*/ medicoRepository;
	/** @type { SedeRepository } */ sedeRepository;

	constructor(medicoRepository, sedeRepository)
	{
		this.medicoRepository = medicoRepository;
		this.sedeRepository = sedeRepository;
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
				disponibilidad.dia,
				disponibilidad.desde,
				disponibilidad.hasta,
				sede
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

	modificarDisponibilidadHoraria = async (id, nuevaDisponibilidades) =>
	{
		const medico = await this.medicoRepository.getById(id);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + id };

		for (const disponibilidad of nuevaDisponibilidades)
		{
			const sede = await this.sedeRepository.findOrCreate(disponibilidad.sede);

			const disponibilidadHoraria = new DisponibilidadHoraria(
				disponibilidad.dia,
				disponibilidad.desde,
				disponibilidad.hasta,
				sede
			);
			disponibilidadHoraria.id = disponibilidad.id;

			if (!medico.tieneDisponiblidadHoraria(disponibilidadHoraria))
				return {
					success: false,
					reason: 'NOT_FOUND',
					message: 'No se encotró la disponibilidad horaria con ID' + id
				};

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
		}

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades };
	};
}
