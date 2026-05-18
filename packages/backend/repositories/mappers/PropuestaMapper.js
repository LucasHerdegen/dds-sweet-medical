import { PropuestaFechaTurno } from '../../models/turnos/PropuestaFechaTurno.js';

export class PropuestaMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
		{
			return null;
		}

		const propuesta = new PropuestaFechaTurno(
			documentoMongo.fechaPropuesta,
			documentoMongo.propuestoPor,
			documentoMongo.confirmador
		);

		propuesta.aceptado = documentoMongo.aceptado;
		propuesta.pendiente = documentoMongo.pendiente;
		propuesta.id = documentoMongo.id;

		return propuesta;
	}
}
