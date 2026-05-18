import { TurnoController } from '../controllers/TurnoController.js';
import { TurnoModel } from '../mongoose-schemas/turnos/turnoSchema.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { TurnoService } from '../services/TurnoService.js';

const turnoRepository = new TurnoRepository(TurnoModel);
const pacienteRepository = new PacienteRepository();

const turnoService = new TurnoService({ turnoRepository, pacienteRepository });

export const turnoController = new TurnoController(turnoService);
