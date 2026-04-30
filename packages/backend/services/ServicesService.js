import { Especialidad } from '../models/prestaciones/Especialidad.js';
import { Practica } from '../models/prestaciones/Practica.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';

export class ServicesService
{
	/** @type {MedicoRepository} */
	repository;

	constructor(repository)
	{
		this.repository = repository;
	}

	createService = async (medicoId, postServiceSchema) =>
	{
		const medico = await this.repository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: `El medico con id ${medico} no fue encontrado` };

		if (medico.tieneServicio(postServiceSchema))
			return {
				success: false,
				reason: 'CONFLICT',
				message: `El medico ${medico.nombre} ya tiene el servicio ${postServiceSchema.nombre}`
			};

		postServiceSchema.tipo == 'especialidad'
			? medico.agregarEspecialidad(postServiceSchema)
			: medico.agregarPractica(postServiceSchema);

		const data = await this.repository.save(medico);

		return { success: true, data };
	};
}
