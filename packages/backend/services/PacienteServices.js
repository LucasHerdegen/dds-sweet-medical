import { Paciente } from '../models/usuarios/Paciente.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';

export class PacienteServices
{
	constructor({ pacienteRepository = new PacienteRepository() } = {})
	{
		this.pacienteRepository = pacienteRepository;
	}

	obtenerPaciente(idPaciente)
	{
		return this.pacienteRepository.obtenerPaciente(idPaciente);
	}
}
