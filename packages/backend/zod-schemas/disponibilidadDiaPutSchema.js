import { z } from 'zod';

const disponibilidadSchema = z.object(
	{
		desde: z.iso.time(),
		hasta: z.iso.time(),
		sedeId: z.string()
	}
);

export const disponibilidadDiaPutSchema = z.array(disponibilidadSchema);
