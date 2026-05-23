import { PropuestaFechaTurno } from '../../models/turnos/PropuestaFechaTurno.js';
import { UsuarioMapper } from './UsuarioMapper.js';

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
			UsuarioMapper.toDomain(documentoMongo.propuestoPor),
			UsuarioMapper.toDomain(documentoMongo.confirmador)
		);

		propuesta.aceptado = documentoMongo.aceptado;
		propuesta.pendiente = documentoMongo.pendiente;
		propuesta.id = documentoMongo.id;

		return propuesta;
	}

	static toPersist(propuesta)
	{
		return {
			propuestoPor: propuesta.propuestoPor.id,
			confirmador: propuesta.confirmador.id,
			fechaPropuesta: propuesta.fechaPropuesta,
			aceptado: propuesta.aceptado,
			pendiente: propuesta.pendiente
		};
	}
}
