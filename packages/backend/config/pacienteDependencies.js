import { PacienteController } from '../controllers/PacienteController.js';
import { Paciente } from '../mongoose-schemas/usuarios/pacienteSchema.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';
import { PacienteServices } from '../services/PacienteServices.js';

const pacienteRepository = new PacienteRepository(Paciente);

const pacienteService = new PacienteServices(pacienteRepository);

export const pacienteController = new PacienteController(pacienteService);
