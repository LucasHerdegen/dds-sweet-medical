import { z } from 'zod';

const disponibilidadSchema = z.object(
	{
		id: z.string(),
		dia: z.enum(['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']),
		desde: z.iso.time(),
		hasta: z.iso.time(),
		sedeId: z.string()
	}
);

export const disponibilidadPatchSchema = z.array(disponibilidadSchema);
