import { z } from 'zod';
import { sedeSchema } from '../sedeSchema.js';

const disponibilidadSchema = z.object(
	{
		id: z.string(),
		dia: z.enum(['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']),
		desde: z.iso.time(),
		hasta: z.iso.time(),
		sede: sedeSchema
	}
);

export const disponibilidadPatchSchema = z.array(disponibilidadSchema);
