export { z } from 'zod';

export const turnoPatchSchema = z.object({
	idTurno: z.number().positive('El idTurno tiene que ser positivo'),
	idPaciente: z.number().positive('El idPaciente tiene que ser positivo'),
	motivo: z.string().min(3, 'El motivo debe almenos tener 3 letras')
});