import { z } from 'zod';
import { Medico } from '../models/usuarios/Medico.js';
import { Paciente } from '../models/usuarios/Paciente.js';
import { Sede } from '../models/establecimientos/Sede.js';
import { Practica } from '../models/prestaciones/Practica.js';
import { Especialidad } from '../models/prestaciones/Especialidad.js';

export const turnoPostSchema = z.object({
  medico: z.instanceof(Medico, { message: 'Debe especificar un medico' }),
  paciente: z.instanceof(Paciente, { message: 'Debe especificar un paciente' }),
  fechaHora: z.instanceof(Date, { message: 'Fecha inválida' }),
  sede: z.instanceof(Sede, { message: 'Debe especificar una sede' }),
  practica: z.instanceof(Practica, { message: 'Debe especificar una practica' }),
  especialidad: z.instanceof(Especialidad, { message: 'Debe especificar una especialidad' }),
  costo: z.number({ message: 'Debe especificar el costo' })
});

