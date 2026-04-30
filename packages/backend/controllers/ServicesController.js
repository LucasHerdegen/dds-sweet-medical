/**
 * @author LH
 */

import { ServicesService } from '../services/ServicesService.js';
import { errorStatusCodes } from '../utils/errorStatusCodes.js';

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
 *               descripcion:
 *                 type: string
 *               costoConsulta:
 *                 type: number
 *               duracionEnMins:
 *                 type: number
 *               tipo:
 *                 type: string
 *     responses:
 *       201:
 *         description: Servicio creado exitosamente
 *       400:
 *         description: Error en los parámetros
 *       404:
 *         description: Médico no encontrado
 */
export class ServicesController
{
	/** @type { ServicesService } */
	service;

	constructor(service)
	{
		this.service = service;
	}

	createService = async (req, res, next) =>
	{
		const serviceResponse = await this.service.createService(req.params.id, req.body);

		if (!serviceResponse.success)
			return res.status(errorStatusCodes[serviceResponse.reason]).json(serviceResponse);

		return res.status(201).json(serviceResponse.data);
	};
}
