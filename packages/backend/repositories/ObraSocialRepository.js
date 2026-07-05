import { ObraSocial } from '../mongoose-schemas/coberturas/obraSocialSchema.js';

export class ObraSocialRepository
{
	/** @type {import('mongoose').Model} */
	obraSocialModel;

	constructor(obraSocialModel)
	{
		this.obraSocialModel = obraSocialModel;
	}

	getAll = async () =>
	{
		const documentos = await this.obraSocialModel
			.find()
			.populate('planes', 'nombre')
			.lean();

		return documentos.map(doc => ({
			id: doc._id.toString(),
			nombre: doc.nombre,
			planes: (doc.planes || []).map(plan => ({
				id: plan._id.toString(),
				nombre: plan.nombre
			}))
		}));
	};
}