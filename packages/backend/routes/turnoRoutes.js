import { Router } from 'express';
import { turnoController } from '../config/turnoDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { turnoPostSchema } from '../zod-schemas/turnoPostSchema.js';
import { cancelarTurnoSchema } from '../zod-schemas/turnosSchemas/cancelarTurnoMedicoSchema.js';
import { propuestaFechaPatchSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPatchSchema.js';
import { propuestaFechaPostSchema } from '../zod-schemas/turnosSchemas/propuestaFechaPostSchema.js';
import { turnoDeleteSchema } from '../zod-schemas/turnosSchemas/turnoDeleteSchema.js';

const router = Router({ mergeParams: true });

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
 * /api/pacientes/{id}/turnos/criterios:
 *   get:
 *     summary: Obtener criterios de búsqueda
 *     description: Devuelve los criterios disponibles para búsqueda de turnos (médicos, sedes, especialidades y prácticas) con su nombre e ID
 *     tags:
 *       - Turnos - Búsqueda
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente
 *     responses:
 *       200:
 *         description: Criterios de búsqueda obtenidos exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 medicos:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       nombre:
 *                         type: string
 *                       _id:
 *                         type: string
 *                 sedes:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       nombre:
 *                         type: string
 *                       _id:
 *                         type: string
 *                 especialidades:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       nombre:
 *                         type: string
 *                       _id:
 *                         type: string
 *                 practicas:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       nombre:
 *                         type: string
 *                       _id:
 *                         type: string
 *       500:
 *         description: Error interno del servidor
 */
router.route('/criterios')
	.get(turnoController.getCriterios);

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
 *         name: medico
 *         required: false
 *         schema:
 *           type: string
 *         description: ID del médico
 *       - in: query
 *         name: sede
 *         required: false
 *         schema:
 *           type: string
 *         description: ID de la sede
 *       - in: query
 *         name: especialidad
 *         required: false
 *         schema:
 *           type: string
 *         description: ID de la especialidad
 *       - in: query
 *         name: practica
 *         required: false
 *         schema:
 *           type: string
 *         description: ID de la práctica
 *       - in: query
 *         name: inicio
 *         required: false
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Fecha de inicio
 *       - in: query
 *         name: fin
 *         required: false
 *         schema:
 *           type: string
 *           format: date-time
 *         description: Fecha de fin
 *       - in: query
 *         name: sortBy
 *         required: false
 *         schema:
 *           type: string
 *         description: Orden de resultados (ej. fechaAsc, fechaDesc, precioAsc, precioDesc)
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

router.use(validateId('id'));
/**
 * @swagger
 * /api/pacientes/{id}/turnos/{turnoId}/propuestas:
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
 *       409:
 *         description: Hay una propuesta creada por el otro usuario
 */
router.route('/:turnoId/propuestas')
	.post(validateSchema(propuestaFechaPostSchema), turnoController.crearCambioFecha);

/**
 * @swagger
 * /api/pacientes/{id}/turnos/{turnoId}/propuestas/{propuestaId}:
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
router.route('/:turnoId/propuestas/:propuestaId')
	.patch(validateSchema(propuestaFechaPatchSchema), turnoController.modificarCambioFecha)
	.delete(turnoController.eliminarPropuestaFecha);

/**
 * @swagger
 * /api/pacientes/{id}/turnos/{turnoId}:
 *   post:
 *     summary: Reservar un turno disponible
 *     description: Permite a un paciente reservar un turno que se encuentre en estado DISPONIBLE. Se calcula el costo según el plan del paciente.
 *     tags:
 *       - Turnos - Acciones Paciente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente que realiza la reserva.
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno a reservar.
 *     responses:
 *       201:
 *         description: Turno reservado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 stat:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Turno'
 *       404:
 *         description: El turno o el paciente no existen.
 *       409:
 *         description: El turno ya no está disponible (CONFLICT).
 *
 *   get:
 *     summary: Consultar historial de un turno
 *     description: Devuelve el historial de cambios de estado de un turno específico, siempre que pertenezca al paciente.
 *     tags:
 *       - Turnos - Acciones Paciente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente.
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno a consultar.
 *     responses:
 *       200:
 *         description: Historial de estados obtenido.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 stat:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       estado:
 *                         type: string
 *                       fechaHoraIngreso:
 *                         type: string
 *                         format: date-time
 *                       usuario:
 *                         type: string
 *                       motivo:
 *                         type: string
 *       404:
 *         description: Turno no encontrado o no pertenece al paciente.
 *
 *   delete:
 *     summary: Cancelar un turno reservado
 *     description: Permite al paciente cancelar un turno. La cancelación debe ser con al menos 1 hora de anticipación respecto a la fecha del turno.
 *     tags:
 *       - Turnos - Acciones Paciente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del paciente.
 *       - in: path
 *         name: turnoId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del turno a cancelar.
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
 *                 description: Razón de la cancelación.
 *                 example: "No puedo asistir por motivos personales"
 *     responses:
 *       204:
 *         description: Turno cancelado exitosamente (No Content).
 *       400:
 *         description: El turno no puede cancelarse (LATE_CANCELLATION - menos de 1 hora).
 *       404:
 *         description: Turno no encontrado.
 *       409:
 *         description: El turno ya se encuentra en estado CANCELADO.
 */
router.route('/:turnoId')
	.all(validateId('turnoId'))
	.post(turnoController.reservarTurno)
	.delete(validateSchema(turnoDeleteSchema), turnoController.cancelarTurno)
	.get(turnoController.consultarTurno);

export default router;
