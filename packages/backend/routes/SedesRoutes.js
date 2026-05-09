import { Router } from 'express';
import { sedeController } from '../config/sedesServices.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { sedePostSchema } from '../zod-schemas/sedePostSchema.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));

router.route('/')
	.get(sedeController.getSedes)
	.post(validateSchema(sedePostSchema), sedeController.createSedes);

export default router;
