import { PracticaMapper } from './mappers/PracticaMapper.js';

export class PracticaRepository
{
	/** @type {import('mongoose').Model} */
	practicaModel;

	constructor(model)
	{
		this.practicaModel = model;
	}

	save = async (practica, session = null) =>
	{
		if (!practica.id)
		{
			const [nuevoDoc] = await this.practicaModel.create(
				[PracticaMapper.toPersistence(practica)],
				{ session }
			);
			return PracticaMapper.toDomain(nuevoDoc.toObject());
		}

		const actualizado = await this.practicaModel.findByIdAndUpdate(
			practica.id,
			PracticaMapper.toPersistence(practica),
			{ new: true, session }
		).lean();

		return PracticaMapper.toDomain(actualizado);
	};

	getById = async id => {
		const documentoMongo = await this.practicaModel.findById(id).lean();

		if(documentoMongo == null) 
			return null; 

		return PracticaMapper.toDomain(documentoMongo);
	}

	delete = async id => this.practicaModel.findByIdAndDelete(id);
}
