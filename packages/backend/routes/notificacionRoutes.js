import { Router } from 'express';
import { notificacionController } from '../config/notificacionDependencies.js';
import { validateId } from '../middlewares/validateId.js';

const router = Router({ mergeParams: true });

/**
 * @swagger
 * /api/usuarios/{id}/notificaciones/unread:
 *   get:
 *     summary: Obtener notificaciones no leidas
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
 *         name: page
 *         required: false
 *         description: Numero de pagina
 *         schema:
 *           type: integer
 *           default: 1
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Cantidad de notificaciones por pagina
 *         schema:
 *           type: integer
 *           default: 10
 *
 *       - in: query
 *         name: sort
 *         required: false
 *         description: Ordenar notificaciones por fecha
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *
 *     responses:
 *       200:
 *         description: Lista de notificaciones pendientes con metadata de paginacion
 *
 *       404:
 *         description: No hay notificaciones nuevas
 */
router.route('/unread').get(validateId('id'), notificacionController.getUnreadNotifications);

/**
 * @swagger
 * /api/usuarios/{id}/notificaciones/read:
 *   get:
 *     summary: Obtener historial de notificaciones leidas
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
 *         name: page
 *         required: false
 *         description: Numero de pagina
 *         schema:
 *           type: integer
 *           default: 1
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         description: Cantidad de notificaciones por pagina
 *         schema:
 *           type: integer
 *           default: 10
 *
 *       - in: query
 *         name: sort
 *         required: false
 *         description: Ordenar notificaciones por fecha
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: desc
 *
 *     responses:
 *       200:
 *         description: Lista de notificaciones leidas con metadata de paginacion
 */
router.route('/read').get(validateId('id'), notificacionController.getReadNotifications);

/**
 * @swagger
 * /api/notificaciones/{id}:
 *   patch:
 *     summary: Marcar una notificacion como leida
 *     tags: [Notificaciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID unico de la notificacion
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Notificacion actualizada con exito
 *       404:
 *         description: No se encontro la notificacion
 */
router.route('/:id').patch(validateId('id'), notificacionController.markNotificationAsRead);

export default router;
