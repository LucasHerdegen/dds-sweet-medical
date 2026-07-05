/**
 * @author LFC
 */
import { DisponibilidadHoraria } from '../models/turnos/DisponibilidadHoraria.js';
import { EspecialidadRepository } from '../repositories/EspecialidadRepository.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PracticaRepository } from '../repositories/PracticaRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';

export class DisponibilidadService
{
	/** @type { MedicoRepository }*/ medicoRepository;
	/** @type { SedeRepository } */ sedeRepository;
	/** @type { EspecialidadRepository } */ especialidadRepository;
	/** @type { PracticaRepository} */ practicaRepository;
	constructor(medicoRepository, sedeRepository, especialidadRepository, practicaRepository)
	{
		this.medicoRepository = medicoRepository;
		this.sedeRepository = sedeRepository;
		this.especialidadRepository = especialidadRepository;
		this.practicaRepository = practicaRepository;
	}

	definirDisponibilidadHoraria = async (id, disponibilidad) =>
	{
		const medico = await this.medicoRepository.getById(id);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + id };

		const disponibilidadHoraria = await this.construirDisponibilidad(disponibilidad, medico);

		if (disponibilidadHoraria.success === false)
			return disponibilidadHoraria;

		medico.agregarDisponibilidad(disponibilidadHoraria);

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades.map(this.toDisponibilidadHorariaDto) };
	};

	obtenerDisponibilidadHoraria = async (id, filtros = {}) =>
	{
		const medico = await this.medicoRepository.getById(id, filtros);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + id };

		return { success: true, disponibilidades: medico.disponibilidades.map(this.toDisponibilidadHorariaDto) };
	};

	modificarDisponibilidadHoraria = async (medicoId, disponibilidadId, nuevaDisponibilidad) =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + medicoId };

		if (!medico.tieneDisponiblidadHoraria(disponibilidadId))
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encotró la disponibilidad horaria con ID' + disponibilidadId
			};

		const disponibilidadHoraria = await this.construirDisponibilidad(nuevaDisponibilidad, medico, disponibilidadId);

		if (disponibilidadHoraria.success === false)
			return disponibilidadHoraria;

		medico.modificarDisponibilidad(disponibilidadHoraria);

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades.map(this.toDisponibilidadHorariaDto) };
	};

	eliminarDisponibilidadHoraria = async (medicoId, disponibilidadId) =>
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: 'No se encontró el medico con ID ' + medicoId };

		if (!medico.tieneDisponiblidadHoraria(disponibilidadId))
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encotró la disponibilidad horaria con ID' + disponibilidadId
			};

		medico.removerDisponibilidadHoraria(disponibilidadId);

		const nuevoMedico = await this.medicoRepository.save(medico);

		return { success: true, disponibilidades: nuevoMedico.disponibilidades.map(this.toDisponibilidadHorariaDto) };
	};

	construirDisponibilidad = async (disponibilidad, medico, disponibilidadId = undefined) =>
	{
		const sede = await this.sedeRepository.getById(disponibilidad.sede);

		if (!sede)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encontro la sede con ID ' + disponibilidad.sede
			};

		let servicio;
		if (disponibilidad.servicio.tipo === 'practica')
			servicio = medico.obtenerPracticaPorNombre(disponibilidad.servicio.nombre);

		if (disponibilidad.servicio.tipo === 'especialidad')
			servicio = medico.obtenerEspecialidadPorNombre(disponibilidad.servicio.nombre);

		if (servicio == undefined)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: 'No se encontró el servicio ' + disponibilidad.servicio
			};

		const disponibilidadHoraria = new DisponibilidadHoraria(
			{
				diaSemana: disponibilidad.dia,
				horaDesde: disponibilidad.desde,
				horaHasta: disponibilidad.hasta,
				sede,
				servicio
			}
		);
		
		if (disponibilidadId) {
			disponibilidadHoraria.id = disponibilidadId;
		}

		const disponibilidadAntigua = medico.seSuperponeAlgunaDisponiblidad(disponibilidadHoraria);
		if (disponibilidadAntigua !== undefined)
		{
			return {
				success: false,
				reason: 'CONFLICT',
				message: {
					message: 'La disponibilidad nueva se superpone con una disponibilidad ya guardada',
					disponibilidadNueva: disponibilidadHoraria,
					disponibilidadSuperpuesta: disponibilidadAntigua
				}
			};
		}

		return disponibilidadHoraria;
	};
	/**
	 * @param {DisponibilidadHoraria} disponibilidad
	 */
	toDisponibilidadHorariaDto = disponibilidad =>
	{
		return {
			id: disponibilidad.id,
			dia: disponibilidad.diaSemana,
			horaDesde: disponibilidad.horaDesde,
			horaHasta: disponibilidad.horaHasta,
			sede: disponibilidad.sede,
			servicio: disponibilidad.especialidad
				? {
					id: disponibilidad.especialidad.id,
					nombre: disponibilidad.especialidad.nombre,
					tipo: 'especialidad'
				}
				: {
					id: disponibilidad.practica.id,
					nombre: disponibilidad.practica.nombre,
					tipo: 'practica'
				}
		};
	};
}
