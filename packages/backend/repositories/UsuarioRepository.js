import { Usuario } from '../mongoose-schemas/usuarios/usuarioSchema.js';
import { UsuarioMapper } from './mappers/UsuarioMapper.js';

export class UsuarioRepository
{
	constructor()
	{
		this.model = Usuario;
	}

	getUser = async id =>
	{
		return UsuarioMapper.toDomain(await this.model.findById(id)); 
	};
}
