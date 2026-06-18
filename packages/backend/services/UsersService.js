import { compare } from 'bcrypt';
import jwt from 'jsonwebtoken';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';
import { UsersRepository } from '../repositories/UsersRepository.js';

export class UsersService
{
	/** @type { UsersRepository } */
	usersRepository;

	/** @type { MedicoRepository } */
	medicoRepository;

	/** @type { PacienteRepository } */
	pacienteRepository;

	constructor(usersRepository, medicoRepository, pacienteRepository)
	{
		this.usersRepository = usersRepository;
		this.medicoRepository = medicoRepository;
		this.pacienteRepository = pacienteRepository;
	}

	login = async (username, password) =>
	{
		const user = await this.usersRepository.getByUsername(username);

		if (!user)
			return { success: false, reason: 'UNAUTHORIZED', message: 'Usuario o contraseña incorrectos' };

		const valid = await compare(password, user.password);

		if (!valid)
			return { success: false, reason: 'UNAUTHORIZED', message: 'Usuario o contraseña incorrectos' };

		let rol = undefined;
		let rolId = undefined;

		const medico = await this.medicoRepository.getByUser(user.id);
		if (medico)
		{
			rol = 'MEDICO';
			rolId = medico.id;
		}
		else
		{
			const paciente = await this.pacienteRepository.getByUser(user.id);
			if (paciente)
			{
				rol = 'PACIENTE';
				rolId = paciente.id;
			}
		}

		const token = jwt.sign({ id: user.id, rol, rolId }, process.env.JWT_SECRET);

		return { success: true, token };
	};
}
