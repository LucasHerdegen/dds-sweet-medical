import { ServicesController } from '../controllers/ServicesController.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { ServicesService } from '../services/ServicesService.js';

const servicesRepository = new MedicoRepository(Medico);

const servicesService = new ServicesService(servicesRepository);

export const servicesController = new ServicesController(servicesService);
