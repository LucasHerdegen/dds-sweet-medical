import { Plan } from '../../models/coberturas/Plan.js';

export class PlanMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
<<<<<<< HEAD
		{
			return null;
		}
=======
			return null;
>>>>>>> 6413cf1108f27628a33fef7de248572e7babb27c

		const plan = new Plan({
			nombre: documentoMongo.nombre
		});

<<<<<<< HEAD
		plan.id = documentoMongo.id;
		plan.coberturasEspecialidad = documentoMongo.coberturasEspecialidad;
		plan.coberturasPractica = documentoMongo.coberturasPractica;
		return plan;
	}
=======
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
>>>>>>> 6413cf1108f27628a33fef7de248572e7babb27c
}
