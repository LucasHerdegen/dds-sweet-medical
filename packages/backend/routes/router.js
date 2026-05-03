import express from 'express';
import serviceRouter from './servicesRoutes';
import turnosRouter from './turnosRoutes';

const router = express.Router();

router.use('/api/medicos/:id/services', serviceRouter);
router.use('/api/turnos', turnosRouter);

export default router;
