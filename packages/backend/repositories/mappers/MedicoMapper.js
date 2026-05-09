import { DisponibilidadHoraria } from '../../models/turnos/DisponibilidadHoraria.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { DisponibilidadHorariaMapper } from './disponibilidadHorariaMapper.js';
import { SedeMapper } from './SedeMapper.js';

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
			usuario: documentoMongo.usuario,
			matricula: documentoMongo.matricula,
			nombre: documentoMongo.nombre
		});

		medico.id = documentoMongo._id?.toString() || documentoMongo._id;
		medico.especialidades = documentoMongo.especialidades || [];
		medico.practicas = documentoMongo.practicas || [];
		medico.sedes = documentoMongo.sedes.map(sede => SedeMapper.toDomain(sede)) || [];
		medico.disponibilidades =
			documentoMongo.disponibilidades.map(disponibilidad => DisponibilidadHorariaMapper.toDomain(disponibilidad))
			|| [];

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
			usuario: medico.usuario,
			matricula: medico.matricula,
			nombre: medico.nombre,
			especialidades: medico.especialidades,
			practicas: medico.practicas,
			sedes: medico.sedes.map(sede => sede.id),
			disponibilidades: medico.disponibilidades.map(disponibilidad =>
				DisponibilidadHorariaMapper.toPersist(disponibilidad)
			)
		};
	}
}
