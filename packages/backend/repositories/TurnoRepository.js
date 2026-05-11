import mongoose from 'mongoose';
import { TurnoModel } from '../mongoose-schemas/turnos/turnoSchema.js';

export class TurnoRepository
{
	constructor(modelTurno)
	{
		this.modelTurno = TurnoModel;
	}

	async getTurno(idTurno)
	{
		const turno = await this.modelTurno.findById(idTurno);

		return turno;
	}

	async save(turno)
	{
		const nuevoTurno = new this.modelTurno(turno);
		return await nuevoTurno.save();
	}
}
