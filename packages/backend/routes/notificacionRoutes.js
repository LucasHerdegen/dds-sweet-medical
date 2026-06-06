import { Router } from 'express';
import { notificacionController } from '../config/notificacionDependencies.js';
import { validateId } from '../middlewares/validateId.js';

const router = Router({ mergeParams: true });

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
