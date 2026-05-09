import { DisponibilidadController } from '../controllers/DisponibilidadController.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';
import { DisponibilidadService } from '../services/DisponibilidadService.js';

const medicoRepository = new MedicoRepository(Medico);
const sedeRepository = new SedeRepository(Sede);

const disponbilidadService = new DisponibilidadService(medicoRepository, sedeRepository);

export const disponibilidadController = new DisponibilidadController(disponbilidadService);
