import express from 'express';
import { Turno as TurnoModel } from '../mongoose-schemas/turnos/turnoSchema.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { TurnosService } from '../services/TurnosService.js';
import { TurnosController } from '../controllers/TurnosController.js';

const turnoRepository = new TurnoRepository(TurnoModel);
const turnosService = new TurnosService({ turnoRepository });
const turnosController = new TurnosController({ turnosService });

const router = express.Router();

router.route('/medico/:medicoId')
	.get((req, res, next) => turnosController.buscarTurnosPorMedico(req, res, next));

router.route('/especialidad/:especialidadId')
	.get((req, res, next) => turnosController.buscarTurnosPorEspecialidad(req, res, next));

router.route('/')
	.post((req, res, next) => turnosController.crearTurno(req, res, next));

router.route('/practica/:practicaId')
	.get((req, res, next) => turnosController.buscarTurnosPorPractica(req, res, next));

router.route('/sede/:sedeId')
	.get((req, res, next) => turnosController.buscarTurnosPorSede(req, res, next));

router.route('/periodo/:inicio/:fin')
	.get((req, res, next) => turnosController.buscarTurnosPorPeriodo(req, res, next));

export default router;
