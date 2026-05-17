import { Turno } from '../../models/turnos/Turno.js';
import { EspecialidadMapper } from './EspecialidadMapper.js';
import { MedicoMapper } from './MedicoMapper.js';
import { PacienteMapper } from './PacienteMapper.js';
import { PracticaMapper } from './PracticaMapper.js';
import { PropuestaMapper } from './PropuestaMapper.js';
import { SedeMapper } from './SedeMapper.js';

export class TurnoMapper
{
	/**
	 * @param {Object} documentoMongo
	 * @returns {Turno}
	 */

	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
		{
			return null;
		}
		const medicoInstanciado = documentoMongo.medico
			? MedicoMapper.toDomain(documentoMongo.medico)
			: null;
		const pacienteInstanciado = documentoMongo.paciente
			? PacienteMapper.toDomain(documentoMongo.paciente)
			: null;
		const practicaInstanciada = documentoMongo.practica
			? PracticaMapper.toDomain(documentoMongo.practica)
			: null;
		const especialidadInstanciada = documentoMongo.especialidad
			? EspecialidadMapper.toDomain(documentoMongo.especialidad)
			: null;

		const turno = new Turno({
			medico: medicoInstanciado,
			paciente: pacienteInstanciado,
			fechaHora: documentoMongo.fechaHora,
			sede: documentoMongo.sede,
			practica: practicaInstanciada,
			especialidad: especialidadInstanciada
		});
		turno.id = documentoMongo._id?.toString() || documentoMongo._id;
		turno.medico = medicoInstanciado || null;
		turno.paciente = pacienteInstanciado || null;
		turno.sede = documentoMongo.sede || null;
		turno.practica = practicaInstanciada || null;
		turno.especialidad = especialidadInstanciada || null;
		turno.estado = documentoMongo.estado || null;
		turno.historialEstados = documentoMongo.historialEstados || [];
		turno.costo = documentoMongo.costo || null;
		turno.fechaHora = documentoMongo.fechaHora || null;
		turno.propuestasFecha = documentoMongo.propuestasFecha.map(PropuestaMapper.toDomain) || null;

		return turno;
	}

	/**
	 * @param {Turno} turno
	 * @returns {Object}
	 */
	static toPersistence(turno)
	{
		return {
			medico: turno.medico?.id,
			paciente: turno.paciente?.id,
			fechaHora: turno.fechaHora,
			sede: turno.sede.id,
			practica: turno.practica.id,
			especialidad: turno.especialidad.id,
			estado: turno.estado,
			historialEstados: turno.historialEstados,
			costo: turno.costo,
			propuestasFecha: turno.propuestasFecha
		};
	}
}
