import { z } from 'zod';

export const turnoDeleteSchema = z.object({
	motivo: z.string('El motivo debe ser un string')
});
