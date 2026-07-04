import { Especialidad } from '../models/prestaciones/Especialidad.js';
import { Practica } from '../models/prestaciones/Practica.js';
import { EspecialidadRepository } from '../repositories/EspecialidadRepository.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PracticaRepository } from '../repositories/PracticaRepository.js';

export class ServicesService
{
	/** @type {MedicoRepository} */
	medicoRepository;

	/** @type {PracticaRepository} */
	practicaRepository;

	/** @type {EspecialidadRepository} */
	especialidadRepository;

	constructor(medicoRepository, practicaRepository, especialidadRepository)
	{
		this.medicoRepository = medicoRepository;
		this.practicaRepository = practicaRepository;
		this.especialidadRepository = especialidadRepository;
	}

	obtenerServices = async medicoId =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: `El medico con id ${medicoId} no fue encontrado` };

		const data = medico.obtenerServicios();

		return { success: true, data };
	};

	createService = async (medicoId, postServiceSchema) =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: `El medico con id ${medicoId} no fue encontrado` };

		if (medico.tieneServicio(postServiceSchema))
			return {
				success: false,
				reason: 'CONFLICT',
				message: `El medico ${medico.nombre} ya tiene el servicio ${postServiceSchema.nombre}`
			};

		postServiceSchema.tipo == 'especialidad'
			? medico.agregarEspecialidad(await this.especialidadRepository.save(postServiceSchema))
			: medico.agregarPractica(await this.practicaRepository.save(postServiceSchema));

		const data = await this.medicoRepository.save(medico);

		return { success: true, data };
	};

	deleteService = async (medicoId, serviceId, tipo) =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: `El medico con id ${medicoId} no fue encontrado` };

		const result = tipo == 'especialidad'
			? medico.eliminarEspecialidad(serviceId)
			: medico.eliminarPractica(serviceId);

		if (!result)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: `El servicio con id ${serviceId} no existe en medico con id ${medicoId}`
			};

		if (tipo == 'especialidad')
			await this.especialidadRepository.delete(serviceId);
		else
			await this.practicaRepository.delete(serviceId);

		const data = await this.medicoRepository.save(medico);

		return { success: true, data };
	};

	updateService = async (medicoId, serviceId, putServiceSchema) =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: `El medico con id ${medicoId} no fue encontrado` };

		let updatedService;

		if (putServiceSchema.tipo == 'especialidad')
		{
			updatedService = medico.actualizarEspecialidad(serviceId, putServiceSchema);

			if (!updatedService)
				return {
					success: false,
					reason: 'NOT_FOUND',
					message: `El servicio con id ${serviceId} no existe en medico con id ${medicoId}`
				};

			await this.especialidadRepository.save(updatedService);
		} else
		{
			updatedService = medico.actualizarPractica(serviceId, putServiceSchema);

			if (!updatedService)
				return {
					success: false,
					reason: 'NOT_FOUND',
					message: `El servicio con id ${serviceId} no existe en medico con id ${medicoId}`
				};

			await this.practicaRepository.save(updatedService);
		}

		const data = await this.medicoRepository.save(medico);

		return { success: true, data };
	};
}
