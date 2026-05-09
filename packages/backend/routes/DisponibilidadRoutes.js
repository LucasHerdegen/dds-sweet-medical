import { Router } from 'express';
import { disponibilidadController } from '../config/disponibilidadDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { disponibilidadDiaPutSchema } from '../zod-schemas/disponibilidadDiaPutSchema.js';
import { disponibilidadPostSchema } from '../zod-schemas/disponibilidadPostSchema.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));

router.route('/')
	.get(disponibilidadController.obtenerDisponibilidadHoraria)
	.post(validateSchema(disponibilidadPostSchema), disponibilidadController.definirDisponibilidadHoraria)
	.patch(validateSchema(disponibilidadPostSchema), disponibilidadController.modificarDisponibilidad);

export default router;
