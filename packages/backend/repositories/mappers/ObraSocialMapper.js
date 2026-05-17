import { ObraSocial } from '../../models/coberturas/ObraSocial.js';

export class ObraSocialMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
		{
			return null;
		}

		const obraSocial = new ObraSocial({
			nombre: documentoMongo.nombre,
			id: documentoMongo.id
		});

		return obraSocial;
	}

	static toPersistence(obraSocial)
	{
		return {
			...obraSocial
		};
	}
}
