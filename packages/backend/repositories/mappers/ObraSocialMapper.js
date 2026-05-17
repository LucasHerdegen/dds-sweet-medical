import { ObraSocial } from '../../models/coberturas/ObraSocial.js';

export class ObraSocialMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;

		const obraSocial = new ObraSocial({
			nombre: documentoMongo.nombre
		});

		obraSocial.id = documentoMongo._id?.toString() || documentoMongo._id;
		obraSocial.planes = documentoMongo.planes || [];

		return obraSocial;
	}

	static toPersistence(obraSocial)
	{
		return {
			nombre: obraSocial.nombre,
			planes: obraSocial.planes
		};
	}
}
