import { z } from 'zod'

export const propuestaFechaPatchSchema = z.object({
	aceptado: z.boolean(),
});
