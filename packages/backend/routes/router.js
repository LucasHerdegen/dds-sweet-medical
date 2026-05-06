import express from 'express';
import serviceRouter from './servicesRoutes.js';
import turnoRouter from './turnoRoutes.js';

const router = express.Router();

router.use('/api/medicos/:id/services', serviceRouter);
router.use('/api/turnos', turnoRouter);

export default router;
