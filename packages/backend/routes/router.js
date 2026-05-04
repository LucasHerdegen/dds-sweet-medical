import express from 'express';
import serviceRouter from './servicesRoutes.js';

const router = express.Router();

router.use('/api/medicos/:id/services', serviceRouter);

export default router;
