import { Router } from 'express';
import { obraSocialController } from '../config/obraSocialDependencies.js';

const router = Router();

/**
 * @swagger
 * /api/obras-sociales:
 *   get:
 *     summary: Obtener todas las obras sociales
 *     description: Retorna todas las obras sociales disponibles con sus planes asociados
 *     tags:
 *       - Obras Sociales
 *     responses:
 *       200:
 *         description: Se obtuvieron todas las obras sociales con sus planes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "6657f3a1b2c3d4e5f6789012"
 *                       nombre:
 *                         type: string
 *                         example: "OSDE"
 *                       planes:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             id:
 *                               type: string
 *                               example: "6657f3b2c3d4e5f6789013"
 *                             nombre:
 *                               type: string
 *                               example: "Básico"
 *       500:
 *         description: Error interno del servidor
 */
router.route('/').get(obraSocialController.getAll);

export default router;