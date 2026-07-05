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
	getSedes = async () =>
	{
		const sedes = await this.sedeRepository.getSedes();

		return { success: true, sedes };
	};
}
