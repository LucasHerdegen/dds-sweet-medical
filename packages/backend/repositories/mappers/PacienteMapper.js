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

		const usuarioInstanciado = documentoMongo.usuario
			? UsuarioMapper.toDomain(documentoMongo.usuario)
			: null;

		const obraSocialInstanciada = documentoMongo.obraSocial
			? ObraSocialMapper.toDomain(documentoMongo.obraSocial)
			: null;

		const planInstanciado = documentoMongo.plan
			? PlanMapper.toDomain(documentoMongo.plan)
			: null;

		const paciente = new Paciente({
			id: documentoMongo._id?.toString() || documentoMongo._id,
			usuario: usuarioInstanciado,
			nombre: documentoMongo.nombre,
			dni: documentoMongo.dni,
			obraSocial: obraSocialInstanciada,
			plan: planInstanciado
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
			usuario: paciente.usuario?.id,
			nombre: paciente.nombre,
			dni: paciente.dni,
			obraSocial: paciente.obraSocial?.id,
			plan: paciente.plan?.id
		};
	}
}
