import { Usuario } from '../mongoose-schemas/usuarios/usuarioSchema.js';

export class UsuarioRepository
{
	constructor()
	{
		this.model = Usuario;
	}

	getUser = async id =>
	{
		return await this.model.findById(id);
	};
}
