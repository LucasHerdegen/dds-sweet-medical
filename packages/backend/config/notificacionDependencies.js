import { NotificacionController } from '../controllers/NotificacionController.js';
import { FactoryNotificacion } from '../models/notificaciones/FactoryNotificacion.js';
import { TraductorFacade } from '../models/notificaciones/TraductorFacade.js';
import { Notificacion } from '../mongoose-schemas/notificaciones/notificacionSchema.js';
import { NotificacionRepository } from '../repositories/NotificacionRepository.js';
import { NotificacionService } from '../services/NotificacionService.js';

const notificacionRepository = new NotificacionRepository(Notificacion);
const notificacionService = new NotificacionService(notificacionRepository);

export const notificacionController = new NotificacionController(notificacionService);

const traductor = new TraductorFacade();
export const factoryNotificacion = new FactoryNotificacion(traductor);
