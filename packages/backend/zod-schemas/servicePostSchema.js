import { z } from 'zod';

export const servicePostSchema = z.object({
	nombre: z.string().min(3, 'The service name must have at least 3 characters'),
	costoConsulta: z.number().positive('The cost must be positive'),
	duracionEnMins: z.number().int().positive('The duration must be positive'),
	tipo: z.string(),
	codigo: z.string().optional()
});
