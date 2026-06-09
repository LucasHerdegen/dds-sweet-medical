import { TurnoController } from '../controllers/TurnoController.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Especialidad } from '../mongoose-schemas/prestaciones/especialidadSchema.js';
import { Practica } from '../mongoose-schemas/prestaciones/practicaSchema.js';
import { TurnoModel } from '../mongoose-schemas/turnos/turnoSchema.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { EspecialidadRepository } from '../repositories/EspecialidadRepository.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';
import { PracticaRepository } from '../repositories/PracticaRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { TurnoService } from '../services/TurnoService.js';
const medicoRepository = new MedicoRepository(Medico);
const especialidadRepository = new EspecialidadRepository(Especialidad);
const practicaRepository = new PracticaRepository(Practica);
const sedeRepository = new SedeRepository(Sede);

const turnoRepository = new TurnoRepository({ model: TurnoModel });
const pacienteRepository = new PacienteRepository();

const turnoService = new TurnoService({
	turnoRepository,
	pacienteRepository,
	medicoRepository,
	especialidadRepository,
	practicaRepository,
	sedeRepository
});

export const turnoController = new TurnoController({ turnosService: turnoService });
