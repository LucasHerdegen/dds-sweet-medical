import { Router } from 'express';
import { sedeController } from '../config/sedesServices.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));

router.route('/')
	.get(sedeController.getSedes);

export default router;
