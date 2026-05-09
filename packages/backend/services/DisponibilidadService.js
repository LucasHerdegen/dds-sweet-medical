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

		medico.disponibilidades = [];

		for (const disponibilidad of disponibilidades)
		{
			const sede = await this.sedeRepository.getById(disponibilidad.sedeId);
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
		await this.medicoRepository.save(medico);

		return { status: 'ok', disponibilidades: medico.disponibilidades };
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
			const sede = await this.sedeRepository.getById(disponibilidad.sedeId);
			if (sede)
			{
				const disponibilidadHoraria = new DisponibilidadHoraria(
					disponibilidad.dia,
					disponibilidad.desde,
					disponibilidad.hasta,
					sede
				);
				medico.modificarDisponibilidad(disponibilidadHoraria);
			}
		}

		await this.medicoRepository.save(medico);

		return { status: 'ok', disponibilidades: medico.disponibilidades };
	};
}
