import { z } from 'zod';
import { sedeSchema } from '../sedeSchema.js';

/**
 * @swagger
 * components:
 *   schemas:
 *     Disponibilidad:
 *       type: object
 *       properties:
 *         dia:
 *           type: string
 *           example: lunes
 *         desde:
 *           type: string
 *           example: "08:00"
 *         hasta:
 *           type: string
 *           example: "09:00"
 *         servicio:
 *           type: object
 *           properties:
 *             nombre:
 *               type: string
 *               example: Odontologia
 *             tipo:
 *               type: string
 *               example: practica
 *         sede:
 *           $ref: '#/components/schemas/Sede'
 */

export const disponibilidadSchema = z.object(
	{
		dia: z.enum(['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']),
		desde: z.iso.time(),
		hasta: z.iso.time(),
		servicio: z.object({
			nombre: z.string(),
			tipo: z.enum(['practica', 'especialidad'])
		}),
		sede: sedeSchema
	}
);
