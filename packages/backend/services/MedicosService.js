import { hash } from 'bcrypt';

export class MedicosService
{
	/** @type { MedicoRepository } */
	medicoRepository;

	constructor(medicoRepository)
	{
		this.medicoRepository = medicoRepository;
	}

	registrarMedico = async datos =>
	{
		const existeUsername = await this.medicoRepository.existeUsername(datos.username);

		if (existeUsername)
			return { success: false, reason: 'CONFLICT', message: 'El nombre de usuario ya está en uso' };

		const hashedPassword = await hash(datos.password, 10);

		const datosUsuario = {
			nombreUsuario: datos.username,
			password: hashedPassword
		};

		const datosMedico = {
			nombre: datos.nombre,
			matricula: datos.matricula,
			sedes: datos.sedes
		};

		const servicios = {
			especialidades: datos.especialidades,
			practicas: datos.practicas
		};

		const nuevoMedico = await this.medicoRepository.crearMedicoConUsuarioYServicios(
			datosUsuario,
			datosMedico,
			servicios
		);

		return { success: true, data: nuevoMedico };
	};
}
