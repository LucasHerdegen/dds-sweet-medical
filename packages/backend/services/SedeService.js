import { Sede } from '../models/establecimientos/Sede.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';

export class SedeService
{
	/**@type { SedeRepository } */ sedeRepository;
	/**@type { MedicoRepository } */ medicoRepository;

	/**
	 * @param { SedeRepository } sedeRepository
	 * @param { MedicoRepository } medicoRepository
	 */

	constructor(medicoRepository, sedeRepository)
	{
		this.sedeRepository = sedeRepository;
		this.medicoRepository = medicoRepository;
	}

	/**
	 * @param { string } id
	 * @returns
	 */
	getSedes = async id =>
	{
		const medico = await this.medicoRepository.getById(id);
		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + id };

		return { success: true, sedes: medico.obtenerSedes() };
	};
}
