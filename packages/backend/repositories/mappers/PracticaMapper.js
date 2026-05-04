import { Practica } from '../../models/prestaciones/Practica.js';

export class PracticaMapper
{
	/**
	 * Transforma documento de MongoDB a Entidad de Dominio, una cagada
	 * @param {Object} documentoMongo
	 * @returns {Practica}
	 */
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;

		const practica = new Practica({
			...documentoMongo
		});

		return practica;
	}

	/**
	 * Transforma Entidad de Dominio a Documento para MongoDB, una cagada
	 * @param {Practica} practica
	 * @returns {Object}
	 */
	static toPersistence(practica)
	{
		return {
			...practica
		};
	}
}
