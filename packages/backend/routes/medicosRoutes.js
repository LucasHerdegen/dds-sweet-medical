import { Router } from 'express';
import { medicosController } from '../config/medicosDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { medicoRegistroSchema } from '../zod-schemas/users/medicoSchema.js';

const router = Router({ mergeParams: true });

router.route('/register').post(validateSchema(medicoRegistroSchema), medicosController.register);
router.route('/:id').get(validateId('id'), medicosController.get);

export default router;
