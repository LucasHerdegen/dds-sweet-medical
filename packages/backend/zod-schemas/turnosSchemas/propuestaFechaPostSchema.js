import { z } from 'zod';

export const propuestaFechaPostSchema = z.object({
	fechaPropuesta: z.iso.datetime()
});
