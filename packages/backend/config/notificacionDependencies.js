import { TraductorFacade } from "../models/notificaciones/TraductorFacade.js";
import { FactoryNotificacion } from "../models/notificaciones/FactoryNotificacion.js";

const traductor = new TraductorFacade();
export const factoryNotificacion = new FactoryNotificacion(traductor);