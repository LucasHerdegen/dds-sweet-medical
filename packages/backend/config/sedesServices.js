import { SedeController } from '../controllers/SedeController.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';
import { SedeService } from '../services/SedeService.js';

const medicoRepository = new MedicoRepository(Medico);
const sedeRepository = new SedeRepository(Sede);

const sedeService = new SedeService(medicoRepository, sedeRepository);

export const sedeController = new SedeController(sedeService);
