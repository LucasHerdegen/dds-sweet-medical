import { Usuario } from '../../models/usuarios/Usuario.js';

export class UsuarioMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
		{
			return null;
		}

		const usuario = new Usuario({
			id: documentoMongo._id.toString(),
			nombreUsuario: documentoMongo.nombreUsuario,
			password: documentoMongo.password
		});

		return usuario;
	}
}
