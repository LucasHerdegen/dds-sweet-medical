import { z } from 'zod';

export const sedeSchema = z.object(
	{
		nombre: z.string(),
		direccion: z.string()
	}
);
