import { ServicesController } from '../controllers/ServicesController.js';
import { Especialidad } from '../mongoose-schemas/prestaciones/especialidadSchema.js';
import { Practica } from '../mongoose-schemas/prestaciones/practicaSchema.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { EspecialidadRepository } from '../repositories/EspecialidadRepository.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PracticaRepository } from '../repositories/PracticaRepository.js';
import { ServicesService } from '../services/ServicesService.js';

const medicoRepository = new MedicoRepository(Medico);
const practicaRepository = new PracticaRepository(Practica);
const especialidadRepository = new EspecialidadRepository(Especialidad);

const servicesService = new ServicesService(medicoRepository, practicaRepository, especialidadRepository);

export const servicesController = new ServicesController(servicesService);
