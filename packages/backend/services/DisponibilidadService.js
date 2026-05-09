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

		for (const disponibilidad of disponibilidades)
		{
			const sede = await this.sedeRepository.findOrCreate(disponibilidad.sede);
			if (sede)
			{
				const disponibilidadHoraria = new DisponibilidadHoraria(
					disponibilidad.dia,
					disponibilidad.desde,
					disponibilidad.hasta,
					sede
				);
				medico.agregarDisponibilidad(disponibilidadHoraria);
			}
		}
		const nuevoMedico = await this.medicoRepository.save(medico);

		return { status: 'ok', disponibilidades: nuevoMedico.disponibilidades };
	};

	obtenerDisponibilidadHoraria = async id =>
	{
		const medico = await this.medicoRepository.getById(id);

		return medico.disponibilidades;
	};

	modificarDisponibilidadHoraria = async (id, nuevaDisponibilidades) =>
	{
		const medico = await this.medicoRepository.getById(id);

		for (const disponibilidad of nuevaDisponibilidades)
		{
			const sede = await this.sedeRepository.findOrCreate(disponibilidad.sede);
			if (sede)
			{
				const disponibilidadHoraria = new DisponibilidadHoraria(
					disponibilidad.dia,
					disponibilidad.desde,
					disponibilidad.hasta,
					sede
				);
				disponibilidadHoraria.id = disponibilidad.id;

				medico.modificarDisponibilidad(disponibilidadHoraria);
			}
		}

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { status: 'ok', disponibilidades: nuevoMedico.disponibilidades };
	};
}
