import { z } from 'zod';

export const pacienteRegistroSchema = z.object({
	username: z.string().min(3, 'El nombre de usuario debe tener al menos 3 caracteres'),
	password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	dni: z.string().min(7, 'El DNI debe tener al menos 7 caracteres'),
	obraSocial: z.string().min(1, 'Debe seleccionar una obra social'),
	plan: z.string().min(1, 'Debe seleccionar un plan')
});
