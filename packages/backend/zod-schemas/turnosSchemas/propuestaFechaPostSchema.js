import { z } from 'zod';

export const propuestaFechaPostSchema = z.object({
	fechaPropuesta: z.date('La fecha debe tener el formato adecuado'),
	usuario: z.string('El id del usuario debe ser un string')
});
