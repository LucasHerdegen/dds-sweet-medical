import express from 'express';
import { ServicesController } from '../controllers/ServicesController';
import { validateSchema } from '../middlewares/schemaValidator';
import { ServicesRepository } from '../repositories/ServicesRepository';
import { ServicesService } from '../services/ServicesService';
import { servicePostSchema } from '../zod-schemas/servicePostSchema';

const servicesController = new ServicesController(new ServicesService(new ServicesRepository()));

const router = express.Router();

router.route('/')
	.post(validateSchema(servicePostSchema), servicesController.createService);

export default router;
