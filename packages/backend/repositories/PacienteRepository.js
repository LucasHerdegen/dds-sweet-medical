import { Paciente } from '../mongoose-schemas/usuarios/pacienteSchema.js';
import { PacienteMapper } from './mappers/PacienteMapper.js';

export class PacienteRepository
{
	/** @type {import('mongoose').Model} */
	pacienteModel;

	constructor(pacienteModel)
	{
		this.pacienteModel = Paciente;
	}

	getById = async id =>
	{
		const documentoMongo = await this.pacienteModel.findById(id)
			.populate('usuario plan obraSocial')
			.lean();

		return PacienteMapper.toDomain(documentoMongo);
	};

	getByUser = async userId =>
	{
		const documentoMonto = await this.pacienteModel.findOne({ usuario: userId }).lean();

		return PacienteMapper.toDomain(documentoMonto);
	};
}
