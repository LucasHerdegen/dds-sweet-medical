import { Turno } from '../models/turnos/Turno.js';
import { TurnoMapper } from './mappers/TurnoMapper.js';

export class TurnoRepository
{
	/** @type {import('mongoose').Model} */
	turnoModel;

	constructor(model)
	{
		this.turnoModel = model;
	}

	obtenerPorMedico = async (medico, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({ medico: medico })
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();
		const totalTurnos = this.turnoModel.countDocuments({ medico: medico });
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};

	obtenerPorEspecialidad = async (especialidad, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({ especialidad: especialidad })
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();
		const totalTurnos = this.turnoModel.countDocuments({ especialidad: especialidad });
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};

	obtenerPorPractica = async (practica, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({ practica: practica })
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();
		const totalTurnos = this.turnoModel.countDocuments({ practica: practica });
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};

	guardarTurno = async turno =>
	{
		this.validarTurno(turno);

		if (!turno.id)
		{
			const nuevoDoc = await this.turnoModel.create(
				TurnoMapper.toPersistence(turno)
			);

			return TurnoMapper.toDomain(nuevoDoc.toObject());
		}

		const actualizado = await this.turnoModel.findByIdAndUpdate(
			turno.id,
			TurnoMapper.toPersistence(turno),
			{ new: true }
		).lean();

		return TurnoMapper.toDomain(actualizado);
	};

	validarTurno(turno)
	{
		if (!(turno instanceof Turno))
		{
			return res.status(422).json({
				success: false,
				reason: 'UNPROCESSABLE_ENTITY',
				message: 'El turno es invalido'
			});
		}
	}
}
