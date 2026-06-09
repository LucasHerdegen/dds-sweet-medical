import { z } from 'zod';

const especialidadSchema = z.object({
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	costoConsulta: z.number().positive('El costo debe ser mayor a 0'),
	duracionEnMins: z.number().int().positive('La duración debe ser mayor a 0')
});

const practicaSchema = z.object({
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	costoConsulta: z.number().positive('El costo debe ser mayor a 0'),
	duracionEnMins: z.number().int().positive('La duración debe ser mayor a 0'),
	codigo: z.string().min(1, 'El código es obligatorio')
});

export const medicoRegistroSchema = z.object({
	username: z.string().min(3, 'El nombre de usuario debe tener al menos 3 caracteres'),
	password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
	nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
	matricula: z.string().min(3, 'La matrícula debe tener al menos 3 caracteres'),
	especialidades: z.array(especialidadSchema).optional().default([]),
	practicas: z.array(practicaSchema).optional().default([]),
	sedes: z.array(z.string()).min(1, 'Debe pertenecer al menos a una sede')
});
