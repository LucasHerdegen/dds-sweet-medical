import { z } from 'zod';

const sedeSchema = z.object(
	{
		nombre: z.string(),
		direccion: z.string()
	}
);

export const sedePostSchema = z.array(sedeSchema);
