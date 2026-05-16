import { PacienteMapper } from './mappers/PacienteMapper.js';

export class PacienteRepository
{
	/** @type {import('mongoose').Model} */
	pacienteModel;

	constructor(pacienteModel)
	{
		this.pacienteModel = pacienteModel;
	}

	getById = async id =>
	{
		const documentoMongo = await this.pacienteModel.findById(id)
			.populate('plan obraSocial')
			.lean();

		return PacienteMapper.toDomain(documentoMongo);
	};
}
