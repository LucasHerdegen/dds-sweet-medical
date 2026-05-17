import { Usuario } from '../../models/usuarios/Usuario.js';

export class UsuarioMapper
{
	static toDomain(documentoMongo)
	{
		if (!documentoMongo)
<<<<<<< HEAD
		{
			return null;
		}

		const usuario = new Usuario({
			id: documentoMongo._id.toString(),
			nombreUsuario: documentoMongo.nombreUsuario,
			password: documentoMongo.password
		});

		return usuario;
=======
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
>>>>>>> 6413cf1108f27628a33fef7de248572e7babb27c
	}
}
