import { Router } from 'express';
import { TurnoController } from '../controllers/TurnoController.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { cambioFechaPostSchema } from '../zod-schemas/turnosSchemas/cambioFechaPostSchema.js';
import { turnoGetSchema } from '../zod-schemas/turnosSchemas/turnoGetSchema.js';
import { turnoPostSchema } from '../zod-schemas/turnosSchemas/turnoPostSchema.js';
import { turnoPutSchema } from '../zod-schemas/turnosSchemas/turnoPutSchema.js';

const router = Router({ mergeParams: true });
const turnoController = new TurnoController();

router.use(validateId('turnoId'));

router.route('/:turnoId/cambio-fecha')
	.post(validateSchema(cambioFechaPostSchema), turnoController.crearCambioFecha);

router.route('/:turnoId')
	.post(validateSchema(turnoPostSchema), turnoController.reservarTurno);

router.route('/:turnoId')
	.delete(validateSchema(turnoPutSchema), turnoController.cancelarTurno);

router.route('/:turnoId')
	.get(validateSchema(turnoGetSchema), turnoController.consultarTurno);

/* router.route('/:turnoId/cambio-fecha/:cambioId')
	.put(); */

export default router;
