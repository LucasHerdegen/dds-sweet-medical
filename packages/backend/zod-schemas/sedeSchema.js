import { z } from 'zod';

/**
 * @swagger
 * components:
 *   schemas:
 *     Sede:
 *       type: object
 *       properties:
 *         nombre:
 *           type: string
 *         direccion:
 *           type: string
 */

export const sedeSchema = z.object(
	{
		nombre: z.string(),
		direccion: z.string()
	}
);
