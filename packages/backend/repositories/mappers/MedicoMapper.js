import { Agenda } from '../../models/turnos/Agenda.js';
import { DisponibilidadHoraria } from '../../models/turnos/DisponibilidadHoraria.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { DisponibilidadHorariaMapper } from './disponibilidadHorariaMapper.js';
import { EspecialidadMapper } from './EspecialidadMapper.js';
import { PracticaMapper } from './PracticaMapper.js';
import { SedeMapper } from './SedeMapper.js';
import { UsuarioMapper } from './UsuarioMapper.js';

export class MedicoMapper
{
	/**
	 * Transforma documento de MongoDB a Entidad de Dominio, una cagada
	 * @param {Object} documentoMongo
	 * @returns {Medico}
	 */
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;
		const medico = new Medico({
			usuario: UsuarioMapper.toDomain(documentoMongo.usuario),
			matricula: documentoMongo.matricula,
			nombre: documentoMongo.nombre
		});

		medico.id = documentoMongo._id?.toString() || documentoMongo._id;
		medico.sedes = documentoMongo.sedes.map(sede => SedeMapper.toDomain(sede));
		medico.disponibilidades = documentoMongo.disponibilidades.map(DisponibilidadHorariaMapper.toDomain);
		medico.especialidades = (documentoMongo.especialidades || []).map(EspecialidadMapper.toDomain);
		medico.practicas = (documentoMongo.practicas || []).map(PracticaMapper.toDomain);
		medico.agenda = new Agenda(documentoMongo.agenda);

		return medico;
	}

	/**
	 * Transforma Entidad de Dominio a Documento para MongoDB, una cagada
	 * @param {Medico} medico
	 * @returns {Object}
	 */
	static toPersistence(medico)
	{
		return {
			usuario: medico.usuario.id,
			matricula: medico.matricula,
			nombre: medico.nombre,
			especialidades: medico.especialidades.map(e => e.id),
			practicas: medico.practicas.map(p => p.id),
			sedes: medico.sedes.map(sede => sede.id),
			disponibilidades: medico.disponibilidades.map(disponibilidad =>
				DisponibilidadHorariaMapper.toPersist(disponibilidad)
			),
			agenda: {
				proximaFecha: medico.agenda.proximaFecha,
				ultimaFecha: medico.agenda.ultimaFecha
			}
		};
	}
}
