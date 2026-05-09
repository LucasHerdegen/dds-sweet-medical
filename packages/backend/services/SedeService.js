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
	 * @param { object } sede
	 */
	createSedes = async (id, sedes) =>
	{
		const medico = await this.medicoRepository.getById(id);
		for (const sedeObj of sedes)
		{
			const sede = new Sede(sedeObj);

			sede.id = await this.sedeRepository.findOrCreate(sede);
			medico.agregarSede(sede);
		}
		await this.medicoRepository.save(medico);

		return { 'status': 'ok', sedes: medico.sedes };
	};

	getSedes = async id =>
	{
		const medico = await this.medicoRepository.getById(id);
		return medico.sedes;
	};
}
