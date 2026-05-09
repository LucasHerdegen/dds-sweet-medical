/**
 * @author LFC
 */

import mongoose from 'mongoose';
import { Sede } from '../models/establecimientos/Sede.js';
import { SedeMapper } from './mappers/SedeMapper.js';

export class SedeRepository
{
	/** @type {import('mongoose').Model} */ modeloSede;

	constructor(modeloSede)
	{
		this.modeloSede = modeloSede;
	}

	/**
	 * @param { string } id
	 * @returns
	 */
	getById = async id =>
	{
		const sedeDoc = await this.modeloSede.findById(id).exec();

		if (!sedeDoc)
			return null;

		const sede = new Sede({ nombre: sedeDoc.nombre, direccion: sedeDoc.direccion });
		sede.id = sedeDoc._id.toString();

		return sede;
	};

	/**
	 * @param { string } nombre
	 * @returns
	 */
	getByName = async nombre =>
	{
		const sedeDoc = await this.modeloSede.findOne({ nombre: nombre }).exec();

		const sede = new Sede({ nombre: sedeDoc.nombre, direccion: sedeDoc.direccion });
		sede.id = sedeDoc._id.toString();

		return sede;
	};

	/**
	 * @param { Sede } sede
	 * @returns void
	 */
	findOrCreate = async sede =>
	{
		const sedeDoc = await this.modeloSede.findOneAndUpdate(
			{
				nombre: sede.nombre,
				direccion: sede.direccion
			},
			{
				$setOnInsert: {
					nombre: sede.nombre,
					direccion: sede.direccion
				}
			},
			{
				upsert: true,
				returnDocument: 'after'
			}
		);
		return sedeDoc._id.toString();
	};
}
