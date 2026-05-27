import { EspecialidadMapper } from './mappers/EspecialidadMapper.js';

export class EspecialidadRepository
{
	/** @type {import('mongoose').Model} */
	especialidadModel;

	constructor(model)
	{
		this.especialidadModel = model;
	}

	save = async especialidad =>
	{
		if (!especialidad.id)
		{
			const nuevoDoc = await this.especialidadModel.create(
				EspecialidadMapper.toPersistence(especialidad)
			);

			return EspecialidadMapper.toDomain(nuevoDoc.toObject());
		}

		const actualizado = await this.especialidadModel.findByIdAndUpdate(
			especialidad.id,
			EspecialidadMapper.toPersistence(especialidad),
			{ new: true }
		).lean();

		return EspecialidadMapper.toDomain(actualizado);
	};

	getById = async id => {
		const documentoMongo = await this.especialidadModel.findById(id).lean();

		if(documentoMongo == null) 
			return null;

		return EspecialidadMapper.toDomain(documentoMongo);
	}

	delete = async id => this.especialidadModel.findByIdAndDelete(id);
}
