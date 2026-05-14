import { Router } from 'express';
import { TurnoController } from '../controllers/TurnoController.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { propuestaFechaPatchSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPatchSchema.js';
import { propuestaFechaPostSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPostSchema.js';
import { turnoGetSchema } from '../zod-schemas/turnosSchemas/turnoGetSchema.js';
import { turnoPostSchema } from '../zod-schemas/turnosSchemas/turnoPostSchema.js';
import { turnoPutSchema } from '../zod-schemas/turnosSchemas/turnoPutSchema.js';

const router = Router({ mergeParams: true });
const turnoController = new TurnoController();

router.route('/:turnoId/propuesta-fecha')
	.post(validateSchema(propuestaFechaPostSchema), turnoController.crearCambioFecha);

router.route('/:turnoId/propuesta-fecha/:propuestaId')
	.patch(validateSchema(propuestaFechaPatchSchema), turnoController.modificarCambioFecha)
	.delete(turnoController.eliminarPropuestaFecha);

router.route('/:turnoId/reservarTurno')
	.post(validateSchema(turnoPostSchema), turnoController.reservarTurno);

router.route('/:turnoId')
	.delete(validateSchema(turnoPutSchema), turnoController.cancelarTurno);

router.route('/:turnoId')
	.get(validateSchema(turnoGetSchema), turnoController.consultarTurno);

/**
 * @swagger
 * /api/turnos:
 *   post:
 *     summary: Crear un nuevo turno
 *     description: Crea un nuevo turno con los datos proporcionados
 *     tags:
 *       - Turnos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               medico:
 *                 type: string
 *               paciente:
 *                 type: string
 *               fechaHora:
 *                 type: string
 *                 format: date-time
 *               sede:
 *                 type: string
 *               practica:
 *                 type: string
 *               especialidad:
 *                 type: string
 *               costo:
 *                 type: number
 *     responses:
 *       201:
 *         description: Turno creado exitosamente
 *       400:
 *         description: Error de validación o parámetros faltantes
 */
router.route('/')
	.get(turnoController.getTurnos)
	.post(validateSchema(turnoPostSchema), turnoController.crearTurno);

/**
 * @swagger
 * /api/turnos/medico/{medicoId}:
 *   get:
 *     summary: Obtener turnos por médico
 *     description: Devuelve una lista paginada de turnos asociados a un médico específico
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: medicoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del médico
 *       - in: query
 *         name: numeroDePagina
 *         schema:
 *           type: integer
 *         description: Número de página para paginación
 *       - in: query
 *         name: cantidadPorPagina
 *         schema:
 *           type: integer
 *         description: Cantidad de resultados por página
 *     responses:
 *       200:
 *         description: Lista de turnos
 *       400:
 *         description: Parámetros inválidos
 */
router.route('/medico/:medicoId')
	.get((req, res, next) => turnoController.buscarTurnosPorMedico(req, res, next));

/**
 * @swagger
 * /api/turnos/especialidad/{especialidadId}:
 *   get:
 *     summary: Obtener turnos por especialidad
 *     description: Devuelve una lista paginada de turnos asociados a una especialidad específica
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: especialidadId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la especialidad
 *       - in: query
 *         name: numeroDePagina
 *         schema:
 *           type: integer
 *       - in: query
 *         name: cantidadPorPagina
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de turnos
 *       400:
 *         description: Parámetros inválidos
 */
router.route('/especialidad/:especialidadId')
	.get((req, res, next) => turnoController.buscarTurnosPorEspecialidad(req, res, next));

router.route('/')
	.post(validateSchema(turnoPostSchema), turnoController.crearTurno);

/**
 * @swagger
 * /api/turnos/practica/{practicaId}:
 *   get:
 *     summary: Obtener turnos por práctica
 *     description: Devuelve una lista paginada de turnos asociados a una práctica específica
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: practicaId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la práctica
 *       - in: query
 *         name: numeroDePagina
 *         schema:
 *           type: integer
 *       - in: query
 *         name: cantidadPorPagina
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de turnos
 *       400:
 *         description: Parámetros inválidos
 */
router.route('/practica/:practicaId')
	.get((req, res, next) => turnoController.buscarTurnosPorPractica(req, res, next));

/**
 * @swagger
 * /api/turnos/sede/{sedeId}:
 *   get:
 *     summary: Obtener turnos por sede
 *     description: Devuelve una lista paginada de turnos asociados a una sede específica
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: sedeId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la sede
 *       - in: query
 *         name: numeroDePagina
 *         schema:
 *           type: integer
 *       - in: query
 *         name: cantidadPorPagina
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de turnos
 *       400:
 *         description: Parámetros inválidos
 */
router.route('/sede/:sedeId')
	.get((req, res, next) => turnoController.buscarTurnosPorSede(req, res, next));

/**
 * @swagger
 * /api/turnos/periodo/{inicio}/{fin}:
 *   get:
 *     summary: Obtener turnos por período de tiempo
 *     description: Devuelve una lista paginada de turnos comprendidos entre dos fechas
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: inicio
 *         required: true
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Fecha de inicio
 *       - in: path
 *         name: fin
 *         required: true
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Fecha de fin
 *       - in: query
 *         name: numeroDePagina
 *         schema:
 *           type: integer
 *       - in: query
 *         name: cantidadPorPagina
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lista de turnos
 *       400:
 *         description: Parámetros inválidos
 */
router.route('/periodo/:inicio/:fin')
	.get((req, res, next) => turnoController.buscarTurnosPorPeriodo(req, res, next));

/*  */

export default router;
