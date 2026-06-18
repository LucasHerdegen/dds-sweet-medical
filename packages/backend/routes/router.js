import express from 'express';
import disponibilidadRoute from './DisponibilidadRoutes.js';
import medicosRouter from './medicosRoutes.js';
import medicoTurnoRouter from './medicoTurnoRoutes.js';
import notificacionRouter from './notificacionRoutes.js';
import pacientesRouter from './pacientesRoutes.js';
import sedeRouter from './SedesRoutes.js';
import serviceRouter from './servicesRoutes.js';
import turnoRouter from './turnoRoutes.js';
import usersRouter from './usersRoutes.js';
import usuarioNotificacionRouter from './usuarioNotificacionRoutes.js';
import obraSocialRouter from './obraSocialRoutes.js';

const router = express.Router();

router.use('/api/medicos', medicosRouter);

router.use('/api/pacientes', pacientesRouter);

router.use('/api/medicos/:id/services', serviceRouter);

router.use('/api/usuarios/:id/notificaciones', usuarioNotificacionRouter);

router.use('/api/notificaciones', notificacionRouter);

router.use('/api/medicos/:id/disponibilidades', disponibilidadRoute);

router.use('/api/medicos/:id/sedes', sedeRouter);

router.use('/api/pacientes/:id/turnos', turnoRouter);

router.use('/api/medicos/:id/turnos', medicoTurnoRouter);

router.use('/api/usuarios', usersRouter);

router.use('/api/obras-sociales', obraSocialRouter);

export default router;
