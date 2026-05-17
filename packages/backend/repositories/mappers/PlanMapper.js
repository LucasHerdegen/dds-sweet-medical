import { Plan } from '../../models/coberturas/Plan.js';

export class PlanMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
		{
			return null;
		}

		const plan = new Plan({
			nombre: documentoMongo.nombre
		});

		plan.id = documentoMongo.id;
		plan.coberturasEspecialidad = documentoMongo.coberturasEspecialidad;
		plan.coberturasPractica = documentoMongo.coberturasPractica;
		return plan;
	}
}
