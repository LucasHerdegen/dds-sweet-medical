import { EstadoTurno } from '../models/turnos/EstadoTurno.js';
import { Turno } from '../models/turnos/Turno.js';
import { ObraSocial } from '../mongoose-schemas/coberturas/obraSocialSchema.js';
import { Plan } from '../mongoose-schemas/coberturas/planSchema.js';
import { TurnoModel } from '../mongoose-schemas/turnos/turnoSchema.js';
import { Paciente } from '../mongoose-schemas/usuarios/pacienteSchema.js';
import { TurnoMapper } from './mappers/TurnoMapper.js';
import { PacienteRepository } from './PacienteRepository.js';

export class TurnoRepository
{
	/** @type {import('mongoose').Model} */
	turnoModel;

	/** @type {PacienteRepository} */
	pacienteRepository;

	constructor({ model = TurnoModel } = {})
	{
		this.turnoModel = model;
		this.pacienteRepository = new PacienteRepository(Paciente);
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
						{ path: 'practicas' },
						{ path: 'disponibilidades.sede' },
						{ path: 'disponibilidades.practica' },
						{ path: 'disponibilidades.especialidad' },
						{ path: 'agenda' }
					]
				},
				{
					path: 'paciente',
					populate: [
						{ path: 'usuario' },
						{ path: 'obraSocial' },
						{ path: 'plan' }
					]
				},
				'paciente.usuario',
				'paciente.obraSocial',
				'paciente.plan',
				'sede',
				'practica',
				'especialidad',
				'historialEstados',
				'historialEstados.usuario',
				'propuestasFecha.propuestoPor',
				'propuestasFecha.confirmador'
			])
		);
	};

	obtenerPorCriterio = async (criterio, numeroDePagina = 1, cantidadPorPagina = 10, pacienteId) =>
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

		const paciente = await this.pacienteRepository.obtenerPorId(pacienteId);
		if (paciente.obraSocial.planes[0].coberturaEspecialidad == undefined)
		{
			var cobertura = paciente.obraSocial.planes[0].coberturaPractica;
		} else
			cobertura = paciente.obraSocial.planes[0].coberturaEspecialidad;

		turnosMongo.map(t => t.calcularCosto(cobertura));

		const totalTurnos = await this.turnoModel.countDocuments(criterio);
		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};

	obtenerPorRangoDeFechas = async (inicio, fin, numeroDePagina = 1, cantidadPorPagina = 10, pacienteId) =>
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

		const paciente = await this.pacienteRepository.obtenerPorId(pacienteId);
		if (paciente.obraSocial.planes[0].coberturaEspecialidad == undefined)
		{
			var cobertura = paciente.obraSocial.planes[0].coberturaPractica;
		} else
			cobertura = paciente.obraSocial.planes[0].coberturaEspecialidad;

		turnosMongo.map(t => t.calcularCosto(cobertura));

		const totalTurnos = await this.turnoModel.countDocuments({ fechaHora: { $gte: inicio, $lte: fin } });

		return {
			turnos: turnosMongo.map(doc => TurnoMapper.toDomain(doc)),
			totalTurnos
		};
	};

	guardarTurnos = async turnosDom =>
	{
		const turnos = await this.turnoModel.insertMany(turnosDom.map(TurnoMapper.toPersistence));
		return turnos;
	};

	// en guardarTurno falta tambien mappear los objetos que estan asociados al turno como medico, etc
	guardarTurno = async turno =>
	{
		this.validarTurno(turno);

		if (!turno.id)
		{
			const nuevoDoc = await this.turnoModel.create(
				TurnoMapper.toPersistence(turno)
			);

			// return TurnoMapper.toDomain(nuevoDoc.toObject());
			return await this.getTurno(nuevoDoc._id);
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
					{ path: 'practicas' },
					{ path: 'disponibilidades.sede' },
					{ path: 'disponibilidades.practica' },
					{ path: 'disponibilidades.especialidad' },
					{ path: 'agenda' }
				]
			},
			{
				path: 'paciente',
				populate: [
					{ path: 'usuario' },
					{ path: 'obraSocial' },
					{ path: 'plan' }
				]
			},
			'paciente.usuario',
			'paciente.obraSocial',
			'paciente.plan',
			'sede',
			'practica',
			'especialidad',
			'historialEstados',
			'historialEstados.usuario',
			'propuestasFecha.propuestoPor',
			'propuestasFecha.confirmador'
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
