import express from 'express';
import disponibilidadRoute from './DisponibilidadRoutes.js';
import sedeRouter from './SedesRoutes.js';
import serviceRouter from './servicesRoutes.js';
import turnoRouter from './turnoRoutes.js';

const router = express.Router();

router.use('/api/medicos/:id/services', serviceRouter);

router.use('/api/medicos/:id/disponibilidades', disponibilidadRoute);

router.use('/api/medicos/:id/sedes', sedeRouter);

router.use('/api/pacientes/:id/turnos', turnoRouter);

router.use('/api/medicos/:id/turnos', turnoRouter);

export default router;
