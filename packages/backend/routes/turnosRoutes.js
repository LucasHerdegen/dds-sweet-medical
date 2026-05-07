import express from 'express';
import { TurnosController } from '../controllers/TurnosController.js';

const turnosController = new TurnosController();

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
