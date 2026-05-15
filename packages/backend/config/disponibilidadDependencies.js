import { DisponibilidadController } from '../controllers/DisponibilidadController.js';
import { Especialidad } from '../models/prestaciones/Especialidad.js';
import { Practica } from '../models/prestaciones/Practica.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { EspecialidadRepository } from '../repositories/EspecialidadRepository.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PracticaRepository } from '../repositories/PracticaRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';
import { DisponibilidadService } from '../services/DisponibilidadService.js';

const medicoRepository = new MedicoRepository(Medico);
const sedeRepository = new SedeRepository(Sede);
const practicaRepository = new PracticaRepository(Practica);
const especialidadRepository = new EspecialidadRepository(Especialidad);

const disponbilidadService = new DisponibilidadService(
	medicoRepository,
	sedeRepository,
	especialidadRepository,
	practicaRepository
);

export const disponibilidadController = new DisponibilidadController(disponbilidadService);
