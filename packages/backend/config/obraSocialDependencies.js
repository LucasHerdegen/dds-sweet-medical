import { ObraSocialController } from '../controllers/ObraSocialController.js';
import { ObraSocial } from '../mongoose-schemas/coberturas/obraSocialSchema.js';
import { ObraSocialRepository } from '../repositories/ObraSocialRepository.js';
import { ObraSocialService } from '../services/ObraSocialService.js';

const obraSocialRepository = new ObraSocialRepository(ObraSocial);

const obraSocialService = new ObraSocialService(obraSocialRepository);

export const obraSocialController = new ObraSocialController(obraSocialService);