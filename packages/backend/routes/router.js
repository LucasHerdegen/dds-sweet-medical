import express from 'express';
import { authorizationValidator } from '../middlewares/authorizationValidator.js';
import disponibilidadRoute from './DisponibilidadRoutes.js';
import medicosRouter from './medicosRoutes.js';
import medicoTurnoRouter from './medicoTurnoRoutes.js';
import notificacionRouter from './notificacionRoutes.js';
import obraSocialRouter from './obraSocialRoutes.js';
import pacientesRouter from './pacientesRoutes.js';
import sedeRouter from './SedesRoutes.js';
import serviceRouter from './servicesRoutes.js';
import turnoRouter from './turnoRoutes.js';
import usersRouter from './usersRoutes.js';
import usuarioNotificacionRouter from './usuarioNotificacionRoutes.js';

const router = express.Router();

router.use('/api/medicos', medicosRouter);

router.use('/api/pacientes', pacientesRouter);

router.use('/api/medicos/me/services', authorizationValidator, serviceRouter);

router.use('/api/usuarios/me/notificaciones', authorizationValidator, usuarioNotificacionRouter);

router.use('/api/notificaciones', notificacionRouter);

router.use('/api/medicos/me/disponibilidades', authorizationValidator, disponibilidadRoute);

router.use('/api/sedes', sedeRouter);

router.use('/api/pacientes/me/turnos', authorizationValidator, turnoRouter);

router.use('/api/medicos/me/turnos', authorizationValidator, medicoTurnoRouter);

router.use('/api/usuarios', usersRouter);

router.use('/api/obras-sociales', obraSocialRouter);

export default router;
