import { z } from 'zod';
import { sedeSchema } from '../sedeSchema.js';

const disponibilidadSchema = z.object(
	{
		dia: z.enum(['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']),
		desde: z.iso.time(),
		hasta: z.iso.time(),
		especialidad: z.string().optional(),
		practica: z.string().optional(),
		sede: sedeSchema
	}
);

export const disponibilidadPostSchema = z.array(disponibilidadSchema);
