import { Router } from 'express';
import { disponibilidadController } from '../config/disponibilidadDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { disponibilidadPatchSchema } from '../zod-schemas/disponibilidadSchemas/disponibilidadPatchSchema.js';
import { disponibilidadPostSchema } from '../zod-schemas/disponibilidadSchemas/disponibilidadPostSchema.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));

router.route('/')
	.get(disponibilidadController.obtenerDisponibilidadesHoraria)
	.post(validateSchema(disponibilidadPostSchema), disponibilidadController.definirDisponibilidadesHoraria);

router.route('/:idDisponibilidad')
	.patch(
		validateId('idDisponibilidad'),
		validateSchema(disponibilidadPatchSchema),
		disponibilidadController.modificarDisponibilidadHoraria
	)
	.delete(validateId('idDisponibilidad'), disponibilidadController.eliminarDisponibilidadHoraria);

export default router;
