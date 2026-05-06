import { z } from 'zod';

export const turnoPostSchema = z.object({
	idTurno: z.number().positive('El idTurno tiene que ser positivo'),
	idPaciente: z.number().positive('El idTurno tiene que ser positivo')
});