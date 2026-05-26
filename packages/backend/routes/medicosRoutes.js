import { Router } from 'express';
import { medicosController } from '../config/medicosDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { medicoRegistroSchema } from '../zod-schemas/users/medicoSchema.js';

const router = Router({ mergeParams: true });

router.route('/register').post(validateSchema(medicoRegistroSchema), medicosController.register);

export default router;
