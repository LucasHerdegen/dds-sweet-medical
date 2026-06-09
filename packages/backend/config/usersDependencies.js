import { UsersController } from '../controllers/UsersController.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { Paciente } from '../mongoose-schemas/usuarios/pacienteSchema.js';
import { Usuario } from '../mongoose-schemas/usuarios/usuarioSchema.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';
import { UsersRepository } from '../repositories/UsersRepository.js';
import { UsersService } from '../services/UsersService.js';

const usersRepository = new UsersRepository(Usuario);
const medicoRepository = new MedicoRepository(Medico);
const pacienteRepository = new PacienteRepository(Paciente);

const usersService = new UsersService(usersRepository, medicoRepository, pacienteRepository);

export const usersController = new UsersController(usersService);
