import { Router } from 'express';
import { turnoController } from '../config/turnoDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { cancelarTurnoSchema } from '../zod-schemas/turnosSchemas/cancelarTurnoMedicoSchema.js';

const router = Router({ mergeParams: true });

router.route('/')
	.get(turnoController.getTurnosMedico);

router.route('/:idTurno')
	.get(turnoController.getTurnoMedico);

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

/**
 * @swagger
 * /api/medicos/{id}/turnos/{idTurno}/realizar:
 *   patch:
 *     summary: Marcar como realizado un turno por parte del medico
 *     description: Permite a un medico marcar como realizado un turno.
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
 *         description: El turno fue marcado como realizado de forma exitosa
 *       400:
 *         description: Error de validacion o cancelacion fuera del tiempo permitido
 *       404:
 *         description: El turno no fue encontrado para el medico especificado
 */
router.route('/:idTurno/realizar').patch(
	validateId('id'),
	validateId('idTurno'),
	turnoController.marcarRealizadoTurno
);

export default router;
