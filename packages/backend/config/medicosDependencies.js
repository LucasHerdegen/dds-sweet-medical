import { MedicosController } from '../controllers/MedicoController.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { MedicosService } from '../services/MedicosService.js';

const medicoRepository = new MedicoRepository(Medico);

const medicosService = new MedicosService(medicoRepository);

export const medicosController = new MedicosController(medicosService);
