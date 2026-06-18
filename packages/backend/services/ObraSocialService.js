import { ObraSocialRepository } from '../repositories/ObraSocialRepository.js';

export class ObraSocialService
{
	/** @type { ObraSocialRepository } */
	obraSocialRepository;

	constructor(obraSocialRepository)
	{
		this.obraSocialRepository = obraSocialRepository;
	}

	obtenerTodas = async () =>
	{
		const obrasSociales = await this.obraSocialRepository.getAll();
		return { success: true, data: obrasSociales };
	};
}