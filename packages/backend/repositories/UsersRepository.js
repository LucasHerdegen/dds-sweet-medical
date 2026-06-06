import { UsuarioMapper } from './mappers/UsuarioMapper.js';

export class UsersRepository
{
	/** @type {import('mongoose').Model} */
	usuarioModel;

	constructor(model)
	{
		this.usuarioModel = model;
	}

	getByUsername = async username =>
	{
		const usuarioDoc = await this.usuarioModel.findOne({ nombreUsuario: username });

		return UsuarioMapper.toDomain(usuarioDoc);
	};
}
