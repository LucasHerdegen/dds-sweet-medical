import { z } from 'zod';

export const turnoPatchSchema = z.object({
	idMedico: z.string('El id del medico debe ser un string')
});
