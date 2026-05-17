import { Router } from 'express';
import { disponibilidadController } from '../config/disponibilidadDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { disponibilidadPatchSchema } from '../zod-schemas/disponibilidadSchemas/disponibilidadPatchSchema.js';
import { disponibilidadPostSchema } from '../zod-schemas/disponibilidadSchemas/disponibilidadPostSchema.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));

/**
 * @swagger
 * /api/medicos/{id}/disponibilidades:
 *   get:
 *     summary: Obtener todas las disponibilidades
 *     description: Dado el id de un medico obtiene todas sus disponibilidades
 *     tags:
 *       - Disponibilidades
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del medico
 *     responses:
 *       200:
 *         description: Se obtuvieron todos los medicos
 *       404:
 *         description: No se encontro al medico con el ID
 *   post:
 *     summary: Define la disponibilidades del medico
 *     description: Dado el id de un medico y sus nuevas disponibilidades define todas las disponibilidades
 *     tags:
 *       - Disponibilidades
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del medico
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               $ref: '#/components/schemas/Disponibilidad'
 *     responses:
 *       201:
 *        description: Se definieron correctamente las disponibilidades
 *       409:
 *        description: Ya existe una disponibilidad en esa franja horaria
 *       404:
 *        description: No se encontro a un medico, especilidad o practica
 */
router.route('/')
	.get(disponibilidadController.obtenerDisponibilidadesHoraria)
	.post(validateSchema(disponibilidadPostSchema), disponibilidadController.definirDisponibilidadesHoraria);

/**
 * @swagger
 * /api/medicos/{id}/disponibilidades/{idDisponibilidad}:
 *   patch:
 *     summary: Modificar disponibilidad horaria
 *     description: Dado el id de un medico junto al id de una disponibilidad se modifica la disponibilidad
 *     tags:
 *       - Disponibilidades
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del medico
 *       - in: path
 *         name: idDisponibilidad
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la disponibilidad
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *               $ref: '#/components/schemas/Disponibilidad'
 *     responses:
 *       200:
 *         description: Se modifico correctamente
 *       404:
 *         description: No se encontro al medico, disponibilidad, especialidad, practica
 *       409:
 *         description: Ya existe una disponibilidad con esa franja horaria
 *   delete:
 *     summary: Eliminar una disponibilidad horaria
 *     description: Dado el id de un medico junto al id de una disponibilidad se elimina una disponibilidad
 *     tags:
 *       - Disponibilidades
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del medico
 *       - in: path
 *         name: idDisponibilidad
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la disponibilidad
 *     responses:
 *       200:
 *         description: Se elimino correctamente la disponibilidad
 *       404:
 *         description: No se encontro al medico o disponibilidad
 */
router.route('/:idDisponibilidad')
	.patch(
		validateId('idDisponibilidad'),
		validateSchema(disponibilidadPatchSchema),
		disponibilidadController.modificarDisponibilidadHoraria
	)
	.delete(validateId('idDisponibilidad'), disponibilidadController.eliminarDisponibilidadHoraria);

export default router;
