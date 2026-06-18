import { Router } from 'express';
import { servicesController } from '../config/servicesDependencies.js';
import { validateSchema } from '../middlewares/schemaValidator.js';
import { validateId } from '../middlewares/validateId.js';
import { servicePostSchema } from '../zod-schemas/servicePostSchema.js';
import { servicePutSchema } from '../zod-schemas/servicePutSchema.js';

const router = Router({ mergeParams: true });

router.use(validateId('id'));

/**
 * @swagger
 * /api/medicos/{id}/services:
 *   post:
 *     summary: Crear un nuevo servicio para un médico
 *     description: Crea un nuevo servicio asociado a un médico específico
 *     tags:
 *       - Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del médico
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 description: Nombre del servicio
 *               descripcion:
 *                 type: string
 *                 description: Descripción del servicio
 *               costoConsulta:
 *                 type: number
 *                 description: Costo de la consulta en moneda local
 *               duracionEnMins:
 *                 type: number
 *                 description: Duración del servicio en minutos
 *               tipo:
 *                 type: string
 *                 description: Tipo de servicio
 *     responses:
 *       201:
 *         description: Servicio creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *       400:
 *         description: Error de validación - ID inválido o parámetros faltantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 *       404:
 *         description: Médico no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 */
router.route('/')
	.post(validateSchema(servicePostSchema), servicesController.createService)
	.get(servicesController.obtenerServices);

/**
 * @swagger
 * /api/medicos/{id}/services/{serviceId}:
 *   delete:
 *     summary: Eliminar un servicio de un médico
 *     description: Elimina un servicio específico asociado a un médico
 *     tags:
 *       - Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del médico
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del servicio a eliminar
 *       - in: query
 *         name: tipo
 *         required: true
 *         schema:
 *           type: string
 *           enum: [especialidad, practica]
 *         description: Tipo de servicio a eliminar (especialidad o practica)
 *     responses:
 *       204:
 *         description: Servicio eliminado exitosamente
 *       400:
 *         description: Error de validación - IDs inválidos o tipo no especificado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 *       404:
 *         description: Médico o servicio no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 */
/**
 * @swagger
 * /api/medicos/{id}/services/{serviceId}:
 *   put:
 *     summary: Actualizar un servicio de un médico
 *     description: Actualiza los detalles de un servicio específico asociado a un médico
 *     tags:
 *       - Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del médico propietario del servicio
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del servicio a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 description: Nombre del servicio
 *               descripcion:
 *                 type: string
 *                 description: Descripción del servicio
 *               costoConsulta:
 *                 type: number
 *                 description: Costo de la consulta en moneda local
 *               duracionEnMins:
 *                 type: number
 *                 description: Duración del servicio en minutos
 *               tipo:
 *                 type: string
 *                 description: Tipo de servicio
 *     responses:
 *       200:
 *         description: Servicio actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *       400:
 *         description: Error de validación - IDs inválidos o parámetros faltantes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 *       404:
 *         description: Médico o servicio no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 *   delete:
 *     summary: Eliminar un servicio de un médico
 *     description: Elimina un servicio específico asociado a un médico
 *     tags:
 *       - Services
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del médico
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del servicio a eliminar
 *       - in: query
 *         name: tipo
 *         required: true
 *         schema:
 *           type: string
 *           enum: [especialidad, practica]
 *         description: Tipo de servicio a eliminar (especialidad o practica)
 *     responses:
 *       204:
 *         description: Servicio eliminado exitosamente
 *       400:
 *         description: Error de validación - IDs inválidos o tipo no especificado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 *       404:
 *         description: Médico o servicio no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 reason:
 *                   type: string
 *                 message:
 *                   type: string
 */
router.route('/:serviceId')
	.delete(validateId('serviceId'), servicesController.deleteService)
	.put(
		validateId('serviceId'),
		validateSchema(servicePutSchema),
		servicesController.updateService
	);

export default router;
