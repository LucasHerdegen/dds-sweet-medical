import { Medico } from '../../models/usuarios/Medico.js';
import { EspecialidadMapper } from './EspecialidadMapper.js';
import { PracticaMapper } from './PracticaMapper.js';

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
		medico.especialidades = (documentoMongo.especialidades || []).map(EspecialidadMapper.toDomain);
		medico.practicas = (documentoMongo.practicas || []).map(PracticaMapper.toDomain);
		medico.sedes = documentoMongo.sedes || [];
		medico.disponibilidades = documentoMongo.disponibilidades || [];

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
			sedes: medico.sedes,
			disponibilidades: medico.disponibilidades
		};
	}
}
