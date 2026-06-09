import { hash } from 'bcrypt';
import { PacienteRepository } from '../repositories/PacienteRepository.js';

export class PacienteServices
{
	/** @type { PacienteRepository } */
	pacienteRepository;

	constructor(pacienteRepository = new PacienteRepository())
	{
		this.pacienteRepository = pacienteRepository;
	}

	registrarPaciente = async datos =>
	{
		const existeUsername = await this.pacienteRepository.existeUsername(datos.username);

		if (existeUsername)
			return { success: false, reason: 'CONFLICT', message: 'El nombre de usuario ya está en uso' };

		const existeDNI = await this.pacienteRepository.existeDNI(datos.dni);

		if (existeDNI)
			return { success: false, reason: 'CONFLICT', message: 'El DNI ya está registrado' };

		const hashedPassword = await hash(datos.password, 10);

		const datosUsuario = {
			nombreUsuario: datos.username,
			password: hashedPassword
		};

		const datosPaciente = {
			nombre: datos.nombre,
			dni: datos.dni,
			obraSocial: datos.obraSocial,
			plan: datos.plan
		};

		const nuevoPaciente = await this.pacienteRepository.crearPacienteConUsuario(
			datosUsuario,
			datosPaciente
		);

		return { success: true, data: nuevoPaciente };
	};
}
