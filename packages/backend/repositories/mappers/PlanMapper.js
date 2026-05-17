import { Plan } from '../../models/coberturas/Plan.js';

export class PlanMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;

		const plan = new Plan({
			nombre: documentoMongo.nombre
		});

		plan.id = documentoMongo._id?.toString() || documentoMongo._id;
		plan.coberturasEspecialidad = documentoMongo.coberturasEspecialidad || [];
		plan.coberturasPractica = documentoMongo.coberturasPractica || [];

		return plan;
	}

	static toPersistence(plan)
	{
		return {
			nombre: plan.nombre,
			coberturasEspecialidad: plan.coberturasEspecialidad,
			coberturasPractica: plan.coberturasPractica
		};
	}
}
