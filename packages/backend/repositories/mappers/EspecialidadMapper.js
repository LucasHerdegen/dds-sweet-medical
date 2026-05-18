import { Especialidad } from '../../models/prestaciones/Especialidad.js';

export class EspecialidadMapper
{
	/**
	 * Transforma documento de MongoDB a Entidad de Dominio, una cagada
	 * @param {Object} documentoMongo
	 * @returns {Especialidad}
	 */
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;

		const especialidad = new Especialidad({
			id: documentoMongo.id,
			nombre: documentoMongo.nombre,
			duracionEnMins: documentoMongo.duracionEnMins,
			costoConsulta: documentoMongo.costoConsulta
		});

		especialidad.id = documentoMongo._id;

		return especialidad;
	}

	/**
	 * Transforma Entidad de Dominio a Documento para MongoDB, una cagada
	 * @param {Especialidad} especialidad
	 * @returns {Object}
	 */
	static toPersistence(especialidad)
	{
		return {
			...especialidad
		};
	}
}
