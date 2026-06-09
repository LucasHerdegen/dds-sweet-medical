import { Router } from 'express';
import { pacienteController } from '../config/pacienteDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { pacienteRegistroSchema } from '../zod-schemas/users/pacienteSchema.js';

const router = Router({ mergeParams: true });

router.route('/registro').post(validateSchema(pacienteRegistroSchema), pacienteController.register);

export default router;
