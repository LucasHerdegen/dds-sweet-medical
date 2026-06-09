import { z } from 'zod';
import { Medico } from '../models/usuarios/Medico.js';
import { Paciente } from '../models/usuarios/Paciente.js';
import { Sede } from '../models/establecimientos/Sede.js';
import { Practica } from '../models/prestaciones/Practica.js';
import { Especialidad } from '../models/prestaciones/Especialidad.js';

export const turnoPostSchema = z.object({
  medico: z.string({ message: 'Debe especificar un médico' }),
  paciente: z.string({ message: 'Debe especificar un paciente' }),
  sede: z.string({ message: 'Debe especificar una sede' }),
  practica: z.string({ message: 'Debe especificar una practica' }),
  especialidad: z.string({ message: 'Debe especificar una especialidad' }),
  costo: z.number({ message: 'Debe especificar el costo' }),
  fechaHora: z.string().datetime({ message: "debe especificar una fecha y hora" })
});

