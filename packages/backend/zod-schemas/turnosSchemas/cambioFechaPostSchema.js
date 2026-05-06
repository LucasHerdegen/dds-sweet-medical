import { z } from 'zod';

export const cambioFechaPostSchema = z.object({
	fechaPropuesta: z.date('La fecha debe tener el formato adecuado')
});
