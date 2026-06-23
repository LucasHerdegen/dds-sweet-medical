import { Router } from 'express';
import { notificacionController } from '../config/notificacionDependencies.js';
import { validateId } from '../middlewares/validateId.js';

const router = Router({ mergeParams: true });

/**
 * @swagger
 * /api/usuarios/{id}/notificaciones:
 *   get:
 *     summary: Obtener notificaciones del usuario (filtradas o todas)
 *     tags: [Notificaciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del usuario
 *         schema:
 *           type: string
 *
 *       - in: query
 *         name: leida
 *         required: false
 *         description: Filtrar por estado de lectura (true = leídas, false = no leídas). Si no se envía, devuelve todas.
 *         schema:
 *           type: boolean
 *
 *       - in: query
 *         name: page
 *         required: false
 *         description: Número de página
 *         schema:
 *           type: integer
 *           default: 1
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Cantidad de notificaciones por página
 *         schema:
 *           type: integer
 *           default: 10
 *
 *       - in: query
 *         name: sort
 *         required: false
 *         description: Ordenamiento por fecha de creación
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *
 *       - in: query
 *         name: search
 *         required: false
 *         description: Término de búsqueda para filtrar por texto en el mensaje o nombre de usuario del remitente
 *         schema:
 *           type: string
 *           default: ''
 *
 *     responses:
 *       200:
 *         description: Lista de notificaciones obtenida correctamente
 *
 *       400:
 *         description: Parámetros inválidos
 *
 *       404:
 *         description: No se encontraron notificaciones
 */
router.route('/').get(validateId('id'), notificacionController.getNotifications);

/**
 * @swagger
 * /api/usuarios/{id}/notificaciones:
 *   patch:
 *     summary: Marcar todas las notificaciones de un usuario como leídas
 *     tags: [Notificaciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del usuario para masificar la lectura
 *         schema:
 *           type: string
 *
 *     responses:
 *       200:
 *         description: Todas las notificaciones del usuario fueron marcadas como leídas con éxito
 *       400:
 *         description: ID de usuario inválido
 */
router.route('/').patch(validateId('id'), notificacionController.markAllNotificationsAsRead);

export default router;
