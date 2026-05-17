import { Usuario } from '../../models/usuarios/Usuario.js';

export class UsuarioMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
			return null;

		return new Usuario({
			id: documentoMongo._id?.toString() || documentoMongo._id,
			nombreUsuario: documentoMongo.nombreUsuario,
			password: documentoMongo.password
		});
	}

	static toPersistence(usuario)
	{
		return {
			nombreUsuario: usuario.nombreUsuario,
			password: usuario.password
		};
	}
}
