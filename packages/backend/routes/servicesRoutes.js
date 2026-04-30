import express from 'express';
import { servicesController } from '../config/servicesDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { servicePostSchema } from '../zod-schemas/servicePostSchema.js';

const router = express.Router({ mergeParams: true });

router.route('/')
	.post(validateSchema(servicePostSchema), servicesController.createService);

export default router;
