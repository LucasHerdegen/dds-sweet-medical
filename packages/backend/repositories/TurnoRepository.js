import { EstadoTurno } from '../models/turnos/EstadoTurno.js';
import { Turno } from '../models/turnos/Turno.js';
import { TurnoModel } from '../mongoose-schemas/turnos/turnoSchema.js';
import { TurnoMapper } from './mappers/TurnoMapper.js';

export class TurnoRepository
{
	/** @type {import('mongoose').Model} */
	turnoModel;

	constructor({ model = TurnoModel } = {})
	{
		this.turnoModel = model;
	}

	getTurno = async id =>
	{
		return TurnoMapper.toDomain(
			await this.turnoModel.findById(id).populate([
				{
					path: 'medico',
					populate: [
						{ path: 'usuario' },
						{ path: 'sedes' },
						{ path: 'especialidades' },
						{ path: 'practicas' }
					]
				},
				{
					path: 'paciente',
					populate: {
						path: 'usuario'
					}
				},
				'sede',
				'practica',
				'especialidad',
				'historialEstados',
				'historialEstados.usuario'
			])
		);
	};
	/*
	obtenerPorMedico = async (medico, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({ medico: medico })
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();
		const totalTurnos = await this.turnoModel.countDocuments({ medico: medico });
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
		const totalTurnos = await this.turnoModel.countDocuments({ especialidad: especialidad });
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
		const totalTurnos = await this.turnoModel.countDocuments({ practica: practica });
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};

	obtenerPorSede = async (sede, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({ sede: sede })
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();
		const totalTurnos = await this.turnoModel.countDocuments({ sede: sede });
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};
	*/

	obtenerPorCriterio = async (criterio, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;
		const fechaActual = new Date();
		criterio.fechaHora = { $gte: fechaActual };

		const turnosMongo = await this.turnoModel.find(criterio)
			.populate([
				'medico',
				'paciente',
				'sede',
				'practica',
				'especialidad',
				'historialEstados',
				'historialEstados.usuario'
			])
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();
		const totalTurnos = await this.turnoModel.countDocuments(criterio);
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};

	obtenerPorRangoDeFechas = async (inicio, fin, numeroDePagina, cantidadPorPagina) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({ fechaHora: { $gte: inicio, $lte: fin } })
			.populate([
				'medico',
				'paciente',
				'sede',
				'practica',
				'especialidad',
				'historialEstados',
				'historialEstados.usuario'
			])
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();
		const totalTurnos = await this.turnoModel.countDocuments({ fechaHora: { $gte: inicio, $lte: fin } });
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};
	// en guardarTurno falta tambien mappear los objetos que estan asociados al turno como medico, etc
	guardarTurno = async turno =>
	{
		this.validarTurno(turno);

		console.log(typeof turno);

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
		).populate([
			{
				path: 'medico',
				populate: [
					{ path: 'usuario' },
					{ path: 'sedes' },
					{ path: 'especialidades' },
					{ path: 'practicas' }
				]
			},
			{
				path: 'paciente',
				populate: {
					path: 'usuario'
				}
			},
			'sede',
			'practica',
			'especialidad',
			'historialEstados',
			'historialEstados.usuario'
		]).lean();

		return TurnoMapper.toDomain(actualizado);
	};

	validarTurno(turno)
	{
		if (!(turno instanceof Turno))
		{
			const error = new Error('El turno es invalido');
			error.status = 422;
			throw error;
		}
	}

	obtenerTurnosConEstadoDeMedico = async (estado, medico) =>
	{
		const turnos = await this.turnoModel.find(
			{
				medico: medico.id,
				estado: estado
			}
		).populate('medico sede especialidad practica paciente').lean();

		return turnos.map(t => TurnoMapper.toDomain(t));
	};

	existenTurnosDeMedicoDisponibles = async medico =>
	{
		const turno = await this.turnoModel.findOne(
			{
				medico: medico.id,
				estado: EstadoTurno.DISPONIBLE
			}
		);

		return turno !== null;
	};

	eliminarTurnosConEstadoDisponible = async medico =>
	{
		const respuesta = await this.turnoModel.deleteMany({
			medico: medico.id,
			estado: EstadoTurno.DISPONIBLE
		});
		return respuesta;
	};
}
