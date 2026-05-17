import { z } from 'zod';

export const cancelarTurnoSchema = z.object({
	motivo: z.string({
		required_error: 'The reason must be mandatory',
		invalid_type_error: 'The reason must be a string'
	}).min(3, 'The reason must have 3 letters')
});
