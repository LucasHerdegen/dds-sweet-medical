import { Router } from 'express';
import { TurnoController } from '../controllers/TurnoController.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { propuestaFechaPatchSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPatchSchema.js';
import { propuestaFechaPostSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPostSchema.js';
import { turnoGetSchema } from '../zod-schemas/turnosSchemas/turnoGetSchema.js';
import { turnoPostSchema } from '../zod-schemas/turnosSchemas/turnoPostSchema.js';
import { turnoPutSchema } from '../zod-schemas/turnosSchemas/turnoPutSchema.js';

const router = Router({ mergeParams: true });
const turnoController = new TurnoController();

router.route('/:turnoId/propuesta-fecha')
	.post(validateSchema(propuestaFechaPostSchema), turnoController.crearCambioFecha);

router.route('/:turnoId/propuesta-fecha/:propuestaId')
	.patch(validateSchema(propuestaFechaPatchSchema), turnoController.modificarCambioFecha)
	.delete(turnoController.eliminarPropuestaFecha);

router.route('/:turnoId/reservarTurno')
	.post(validateSchema(turnoPostSchema), turnoController.reservarTurno);

router.route('/:turnoId')
	.delete(validateSchema(turnoPutSchema), turnoController.cancelarTurno);

router.route('/:turnoId')
	.get(validateSchema(turnoGetSchema), turnoController.consultarTurno);

router.route('/')
	.get(turnoController.getTurnos);

/*  */

export default router;
