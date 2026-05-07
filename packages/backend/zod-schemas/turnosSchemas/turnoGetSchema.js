import { z } from 'zod';

export const turnoGetSchema = z.object({
	idPaciente: z.number().positive('El idPaciente tiene que ser positivo')
});
