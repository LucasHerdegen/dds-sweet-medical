import { z } from 'zod';

export const turnoPatchSchema = z.object({
	estado: z.enum(['confirmado', 'realizado'], 'El estado debe ser confirmado o realizado').optional()
});
