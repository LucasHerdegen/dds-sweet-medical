import { Router } from 'express';
import { turnoController } from '../config/turnoDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { cancelarTurnoSchema } from '../zod-schemas/turnosSchemas/cancelarTurnoMedicoSchema.js';
import { propuestaFechaPatchSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPatchSchema.js';
import { propuestaFechaPostSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPostSchema.js';
import { turnoGetSchema } from '../zod-schemas/turnosSchemas/turnoGetSchema.js';
import { turnoPatchSchema } from '../zod-schemas/turnosSchemas/turnoPatchSchema.js';
import { turnoPostSchema } from '../zod-schemas/turnosSchemas/turnoPostSchema.js';
import { turnoPutSchema } from '../zod-schemas/turnosSchemas/turnoPutSchema.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));
/**
 * @swagger
 * /api/pacientes/{id}/turnos/{turnoId}/propuesta-fecha:
 *   post:
 *     summary: Crear una propuesta de cambio de fecha
 *     description: Crea una nueva propuesta para cambiar la fecha de un turno
 *     tags:
 *       - Turnos - Propuestas de Fecha
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fechaPropuesta
 *               - usuario
 *             properties:
 *               fechaPropuesta:
 *                 type: string
 *                 format: date-time
 *               usuario:
 *                 type: string
 *     responses:
 *       201:
 *         description: Propuesta creada exitosamente
 *       400:
 *         description: Error de validación
 *       404:
 *         description: Turno no encontrado
 */
router.route('/:turnoId/propuesta-fecha')
	.post(validateSchema(propuestaFechaPostSchema), turnoController.crearCambioFecha);

/**
 * @swagger
 * /api/pacientes/{id}/turnos/{turnoId}/propuesta-fecha/{propuestaId}:
 *   patch:
 *     summary: Modificar propuesta de cambio de fecha
 *     description: Modifica una propuesta de cambio de fecha
 *     tags:
 *       - Turnos - Propuestas de Fecha
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *       - in: path
 *         name: propuestaId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la propuesta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fechaPropuesta:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Propuesta modificada exitosamente
 *       400:
 *         description: Error de validación
 *       404:
 *         description: Propuesta no encontrada
 *   delete:
 *     summary: Eliminar propuesta de cambio de fecha
 *     description: Elimina una propuesta de cambio de fecha
 *     tags:
 *       - Turnos - Propuestas de Fecha
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *       - in: path
 *         name: propuestaId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la propuesta
 *     responses:
 *       204:
 *         description: Propuesta eliminada exitosamente
 *       404:
 *         description: Propuesta no encontrada
 */
router.route('/:turnoId/propuesta-fecha/:propuestaId')
	.patch(validateSchema(propuestaFechaPatchSchema), turnoController.modificarCambioFecha)
	.delete(turnoController.eliminarPropuestaFecha);

/**
 * @swagger
 * /api/pacientes/{id}/turnos/{turnoId}:
 *   post:
 *     summary: Reservar un turno disponible
 *     description: Permite a un paciente reservar un turno disponible
 *     tags:
 *       - Turnos - Reservas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno a reservar
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Turno reservado exitosamente
 *       400:
 *         description: Error de validación
 *       404:
 *         description: Turno no encontrado
 *       409:
 *         description: Turno ya reservado
 *   get:
 *     summary: Consultar estado de un turno
 *     description: Obtiene el historial de cambios de un turno
 *     tags:
 *       - Turnos - Consultas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Detalles del turno obtenidos
 *       404:
 *         description: Turno no encontrado
 *   delete:
 *     summary: Cancelar un turno
 *     description: Permite cancelar un turno con 1 hora de anticipación
 *     tags:
 *       - Turnos - Reservas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *       - in: path
 *         name: pacienteId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - motivo
 *             properties:
 *               motivo:
 *                 type: string
 *     responses:
 *       200:
 *         description: Turno cancelado exitosamente
 *       400:
 *         description: Error de validación
 *       409:
 *         description: Turno ya cancelado o muy tarde
 *   patch:
 *     summary: Marcar como realizado un turno
 *     description: Marcar como realizado un turno
 *     tags:
 *       - Turnos - Modificaciones
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - idMedico
 *             properties:
 *               idMedico:
 *                 type: string
 *                 description: Indica el id del medico
 *     responses:
 *       200:
 *         description: Turno modificado exitosamente
 *       400:
 *         description: Error de validación
 *       404:
 *         description: Turno no encontrado
 *       409:
 *         description: No existe una propuesta pendiente o el estado no permite responderla
 */
router.route('/:turnoId')
	.post(validateSchema(turnoPostSchema), turnoController.reservarTurno)
	.delete(validateSchema(turnoPutSchema), turnoController.cancelarTurno)
	.get(validateSchema(turnoGetSchema), turnoController.consultarTurno)
	.patch(validateSchema(turnoPatchSchema), turnoController.marcarRealizadoTurno);

/**
 * @swagger
 * /api/pacientes/{id}/turnos:
 *   post:
 *     summary: Crear un nuevo turno
 *     description: Crea un nuevo turno
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - medico
 *               - paciente
 *               - sede
 *               - practica
 *               - especialidad
 *               - fechaHora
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
 *         description: Error de validación
 *   get:
 *     summary: Obtener turnos del paciente
 *     description: Devuelve los turnos del paciente
 *     tags:
 *       - Turnos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Lista de turnos obtenida
 *       404:
 *         description: Paciente no encontrado
 */
router.route('/')
	.post(validateSchema(turnoPostSchema), turnoController.crearTurno)
	.get(validateId('id'), turnoController.getTurnosPaciente);

/**
 * @swagger
 * /api/pacientes/{id}/turnos/disponibles:
 *   get:
 *     summary: Buscar turnos disponibles por criterio
 *     description: Busca turnos disponibles con paginación
 *     tags:
 *       - Turnos - Búsqueda
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: query
 *         name: criterio
 *         required: true
 *         schema:
 *           type: string
 *         description: Criterio de búsqueda
 *       - in: query
 *         name: numeroDePagina
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: cantidadPorPagina
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Lista paginada de turnos
 *       400:
 *         description: Parámetros inválidos
 *       404:
 *         description: No se encontraron turnos
 */
router.route('/disponibles')
	.get(turnoController.buscarTurnosPorCriterio);

/**
 * @swagger
 * /api/pacientes/{id}/turnos/disponibles/periodo:
 *   get:
 *     summary: Obtener turnos disponibles en un período
 *     description: Devuelve turnos entre dos fechas
 *     tags:
 *       - Turnos - Búsqueda
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *       - in: query
 *         name: inicio
 *         required: true
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Fecha de inicio
 *       - in: query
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
 *           default: 1
 *       - in: query
 *         name: cantidadPorPagina
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Lista paginada de turnos
 *       400:
 *         description: Parámetros inválidos
 */
router.route('/disponibles/periodo')
	.get((req, res, next) => turnoController.buscarTurnosPorPeriodo(req, res, next));

/**
 * @swagger
 * /api/medicos/{id}/turnos/{idTurno}/cancelar:
 *   patch:
 *     summary: Cancelar un turno por parte del medico
 *     description: Permite a un medico cancelar un turno asignado con al menos 1 hora de anticipacion
 *     tags:
 *       - Turnos - Acciones
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del medico
 *         schema:
 *           type: string
 *       - in: path
 *         name: idTurno
 *         required: true
 *         description: ID del turno a cancelar
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - motivo
 *             properties:
 *               motivo:
 *                 type: string
 *                 minLength: 3
 *                 description: Motivo o justificacion de la cancelacion del turno
 *     responses:
 *       200:
 *         description: El turno fue cancelado de forma exitosa
 *       400:
 *         description: Error de validacion o cancelacion fuera del tiempo permitido
 *       404:
 *         description: El turno no fue encontrado para el medico especificado
 *       409:
 *         description: Conflicto, el turno ya se encuentra cancelado
 */
router.route('/:idTurno/cancelar').patch(
	validateId('id'),
	validateId('idTurno'),
	validateSchema(cancelarTurnoSchema),
	turnoController.cancelarTurnoMedico
);

export default router;
