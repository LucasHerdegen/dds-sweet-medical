import { Turno } from '../../models/turnos/Turno.js';
import { CambioEstadoTurnoMapper } from './CambioEstadoTurnoMapper.js';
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
			fechaHora: documentoMongo.fechaHora,
			sede: documentoMongo.sede,
			disponibilidadHoraria: documentoMongo.disponibilidadHoraria
		});
		turno.id = documentoMongo._id?.toString() || documentoMongo._id;
		turno.medico = medicoInstanciado || null;
		turno.paciente = pacienteInstanciado || null;
		turno.sede = SedeMapper.toDomain(documentoMongo.sede);
		turno.practica = practicaInstanciada || null;
		turno.especialidad = especialidadInstanciada || null;
		turno.costoBase = (turno.practica ?? turno.especialidad)?.costoConsulta ?? null;
		turno.estado = documentoMongo.estado || null;
		turno.historialEstados = (documentoMongo.historialEstados || []).map(CambioEstadoTurnoMapper.toDomain(turno));
		turno.costo = documentoMongo.costo ?? null;
		turno.fechaHora = documentoMongo.fechaHora || null;
		turno.propuestasFecha = documentoMongo.propuestasFecha.map(PropuestaMapper.toDomain) || null;
		turno.disponibilidadHoraria = documentoMongo.disponibilidadHoraria || null;

		return turno;
	}

	/**
	 * @param {Turno} turno
	 * @returns {Object}
	 */
	static toPersistence(turno)
	{
		return {
			medico: turno.medico.id,
			paciente: turno.paciente?.id,
			fechaHora: turno.fechaHora,
			sede: turno.sede.id,
			practica: turno.practica?.id,
			especialidad: turno.especialidad?.id,
			estado: turno.estado,
			historialEstados: turno.historialEstados.map(CambioEstadoTurnoMapper.toPersist),
			costo: turno.costo,
			propuestasFecha: turno.propuestasFecha.map(PropuestaMapper.toPersist),
			disponibilidadHoraria: turno.disponibilidadHoraria || null
		};
	}
}
