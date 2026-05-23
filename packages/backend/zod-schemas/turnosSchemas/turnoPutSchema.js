import { z } from 'zod';

export const turnoPutSchema = z.object({
	motivo: z.string().min(3, 'El motivo debe almenos tener 3 letras')
});
