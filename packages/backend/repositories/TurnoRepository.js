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
		// this.turnoModel.countDocuments({ medico: medico }) idem caso obtenerPorEspecialidad

		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc))
		};
	};

	obtenerPorEspecialidad = async (especialidad, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({ especialidad: especialidad })
			.skip()
			.limit()
			.lean();
		// this.turnoModel.countDocuments({ especialidad: especialidad}) en caso de necesitar la cantidad de resultados

		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc))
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
