import express from 'express';
import serviceRouter from './servicesRoutes.js';
import turnosRouter from './turnosRoutes.js';

const router = express.Router();

router.use('/api/medicos/:id/services', serviceRouter);
router.use('/api/turnos', turnosRouter);

export default router;
