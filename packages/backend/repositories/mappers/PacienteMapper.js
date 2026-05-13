import { Paciente } from '../../models/usuarios/Paciente.js';

export class PacienteMapper
{
	/**
	 * Transforma documento de MongoDB a Entidad de Dominio, una cagada
	 * @param {Object} documentoMongo
	 * @returns {Paciente}
	 */
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;

		const paciente = new Paciente({
			usuario: documentoMongo.usuario,
			nombre: documentoMongo.nombre,
			dni: documentoMongo.dni,
			obraSocial: documentoMongo.obraSocial,
			plan: documentoMongo.plan
		});

		paciente.id = documentoMongo._id?.toString() || documentoMongo._id;
		paciente.dni = documentoMongo.dni || null;
		paciente.obraSocial = documentoMongo.obraSocial || null;
		paciente.plan = documentoMongo.plan || null;
		paciente.usuario = documentoMongo.usuario || null;
		paciente.plan = documentoMongo.plan || null;

		return paciente;
	}

	/**
	 * @param {Paciente} paciente
	 * @returns {Object}
	 */
	static toPersistence(paciente)
	{
		return {
			usuario: paciente.usuario,
			nombre: paciente.nombre,
			dni: paciente.dni,
			obraSocial: paciente.obraSocial,
			plan: paciente.plan
		};
	}
}