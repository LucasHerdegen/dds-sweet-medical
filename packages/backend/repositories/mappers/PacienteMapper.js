import { Paciente } from '../../models/usuarios/Paciente.js';
import { ObraSocialMapper } from './ObraSocialMapper.js';
import { PlanMapper } from './PlanMapper.js';
import { UsuarioMapper } from './UsuarioMapper.js';

export class PacienteMapper
{
	/**
	 * @param {Object} documentoMongo
	 * @returns {Paciente}
	 */
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;

		const paciente = new Paciente({
			id: documentoMongo._id.toString() || documentoMongo.id,
			usuario: UsuarioMapper.toDomain(documentoMongo.usuario),
			nombre: documentoMongo.nombre,
			dni: documentoMongo.dni,
			obraSocial: ObraSocialMapper.toDomain(documentoMongo.obraSocial),
			plan: PlanMapper.toDomain(documentoMongo.plan)
		});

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
