import { Medico } from '../models/usuarios/Medico.js';
import { MedicoMapper } from './mappers/MedicoMapper.js';

export class MedicoRepository
{
	/** @type {import('mongoose').Model} */
	medicoModel;

	constructor(model)
	{
		this.medicoModel = model;
	}

	/**
	 * Obtiene un Medico por id
	 * @param {string} id
	 * @returns {Promise<Medico | null>}
	 */
	getById = async id =>
	{
		const documentoMongo = await this.medicoModel.findById(id).populate(
			'especialidades practicas sedes disponibilidades.sede'
		).lean();

		if (!documentoMongo)
			return null;

		return MedicoMapper.toDomain(documentoMongo);
	};

	/**
	 * Guarda un Medico (nuevo o actualiza)
	 * @param {Medico} medico
	 * @returns {Promise<Medico>}
	 */
	save = async medico =>
	{
		if (!medico.id)
		{
			const nuevoDoc = await this.medicoModel.create(
				MedicoMapper.toPersistence(medico)
			);

			return MedicoMapper.toDomain(nuevoDoc.toObject());
		}

		const actualizado = await this.medicoModel.findByIdAndUpdate(
			medico.id,
			MedicoMapper.toPersistence(medico),
			{ returnDocument: 'after' } // El new estaba deprecado!
		).lean();

		return MedicoMapper.toDomain(actualizado);
	};
}
