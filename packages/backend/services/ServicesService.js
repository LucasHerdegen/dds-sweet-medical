import { Especialidad } from '../models/prestaciones/Especialidad';
import { Practica } from '../models/prestaciones/Practica';

export class ServicesService
{
	repository;

	constructor(repository)
	{
		this.repository = repository;
	}

	createService = async (medicoId, postServiceSchema) =>
	{
		const medico = await this.repository.getMedico(medicoId);

		if (!medico)
			throw new Error('Medico was not found');

		postServiceSchema.tipo == 'especialidad'
			? medico.agregarEspecialidad(new Especialidad(postServiceSchema))
			: medico.agregarPractica(new Practica(postServiceSchema));

		return this.repository.updateMedico(medico);
	};
}
