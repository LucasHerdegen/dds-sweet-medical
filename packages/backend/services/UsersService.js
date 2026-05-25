import { compare } from 'bcrypt';
import { sign } from 'jsonwebtoken';
import { MedicoRepository } from '../repositories/MedicoRepository';
import { PacienteRepository } from '../repositories/PacienteRepository';
import { UsersRepository } from '../repositories/UsersRepository';

export class UsersService
{
	/** @type { UsersRepository } */
	usersRepository;

	/** @type { MedicoRepository } */
	medicoRepository;

	/** @type { PacienteRepository } */
	pacienteRepository;

	constructor(usersRepository)
	{
		this.usersRepository = usersRepository;
	}

	login = async (username, password) =>
	{
		const user = await this.usersRepository.getByUsername(username);

		if (!user)
			return { success: false, reason: 'NOT_FOUND', message: `The user ${username} was not found` };

		const valid = await compare(password, user.password);

		if (!valid)
			return { success: false, reason: 'UNAUTHORIZED', message: 'The user does not have authorization' };

		let rol = undefined;

		if (await this.medicoRepository.getByUser(user.id))
			rol = 'MEDICO';
		else if (await this.pacienteRepository.getByUser(user.id))
			rol = 'PACIENTE';

		const token = sign({ id: user.id, rol }, process.env.JWT_SECRET);

		return { success: true, token };
	};
}
