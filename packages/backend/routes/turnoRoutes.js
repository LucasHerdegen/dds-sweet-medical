import { Router } from 'express';
import { TurnoController } from '../controllers/TurnoController.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { cambioFechaPostSchema } from '../zod-schemas/turnosSchemas/cambioFechaPostSchema.js';

const router = Router({ mergeParams: true });
const turnoController = new TurnoController();

router.route('/:turnoId/cambio-fecha')
	.post(validateSchema(cambioFechaPostSchema), turnoController.crearCambioFecha);

router.route('/:turnoId/reservarTurno') 
	.post(validateSchema(turnoPostSchema), turnoController.reservarTurno);
	
router.route('/:turnoId/cancelarTurno')
	.put(validateSchema(turnoPatchSchema), turnoController.cancelarTurno);

/* router.route('/:turnoId/cambio-fecha/:cambioId')
	.put(); */

export default router;
