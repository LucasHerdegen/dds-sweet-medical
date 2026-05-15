import { z } from 'zod';
import { sedeSchema } from '../sedeSchema.js';

export const disponibilidadSchema = z.object(
	{
		dia: z.enum(['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']),
		desde: z.iso.time(),
		hasta: z.iso.time(),
		servicio: z.object({
			nombre: z.string(),
			tipo: z.enum(['practica', 'especialidad'])
		}),
		sede: sedeSchema
	}
);
