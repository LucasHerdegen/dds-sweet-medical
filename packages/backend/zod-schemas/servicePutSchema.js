import { z } from 'zod';

export const servicePutSchema = z.object({
	nombre: z.string().min(3, 'The service name must have at least 3 characters').optional(),
	costoConsulta: z.number().positive('The cost must be positive').optional(),
	duracionEnMins: z.number().int().positive('The duration must be positive').optional(),
	tipo: z.string(),
	codigo: z.string().optional()
});
