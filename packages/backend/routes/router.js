import express from 'express';
import disponibilidadRoute from './DisponibilidadRoutes.js';
import sedeRouter from './SedesRoutes.js';
import serviceRouter from './servicesRoutes.js';
import turnoRouter from './turnoRoutes.js';

const router = express.Router();

router.use('/api/medicos/:id/services', serviceRouter);
router.use('/api/turnos', turnoRouter);
router.use('/api/medicos/:id/disponibilidad', disponibilidadRoute);
router.use('/api/medicos/:id/sedes', sedeRouter);

export default router;
