import express from 'express';
import serviceRouter from './servicesRoutes';

const router = express.Router();

router.use('/api/medicos/:id/services', serviceRouter);

export default router;
