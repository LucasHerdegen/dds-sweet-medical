import { Router } from 'express';
import { TurnoController } from '../controllers/TurnoController.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { cambioFechaPostSchema } from '../zod-schemas/turnosSchemas/cambioFechaPostSchema.js';

const router = Router({ mergeParams: true });
const turnoController = new TurnoController();

router.route('/:turnoId/cambio-fecha')
	.post(validateSchema(cambioFechaPostSchema), turnoController.crearCambioFecha);

router.route('/')
	.post((req, res, next) => (validateSchema(turnoPostSchema), turnoController.reservarTurno(res, req, next)))
	.put((req, res, next) => (validateSchema(turnoPatchSchema), turnoController.cancelarTurno(res, req, next)));

/* router.route('/:turnoId/cambio-fecha/:cambioId')
	.put(); */

export default router;
