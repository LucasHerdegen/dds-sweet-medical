import express from 'express';
import { TurnosController } from '../controllers/turnosController.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { TurnosService } from '../services/turnosService.js';

const turnosController = new TurnosController();

const router = express.Router();

router.route('/:medico')
	.get((req, res, next) => turnosController.buscarTurnosPorMedico(req, res, next));

router.route('/:especialidad')
	.get((req, res, next) => turnosController.buscarTurnosPorEspecialidad(req, res, next));

router.route('/:turno')
	.post((req, res, next) => turnosController.crearTurno(req, res, next));

export default router;
