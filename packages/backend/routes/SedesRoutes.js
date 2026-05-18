import { Router } from 'express';
import { sedeController } from '../config/sedesServices.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));
/**
 * @swagger
 * /api/medicos/{id}/sedes:
 *   get:
 *     summary: Obtener todas las sedes de un medico
 *     description: Dado el id de un medico obtiene todas las sedes donde atiende
 *     tags:
 *       - Sedes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del medico
 *     responses:
 *       200:
 *         description: Se obtuvieron todas las sedes
 *       404:
 *         description: No se encontro al medico con el ID
 */
router.route('/')
	.get(sedeController.getSedes);

export default router;
