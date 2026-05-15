import { z } from 'zod';

export const propuestaFechaPostSchema = z.object({
	fechaPropuesta: z.iso.datetime(),
	usuario: z.string('El id del usuario debe ser un string')
});