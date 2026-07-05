import { mongoose } from 'mongoose';
import { DisponibilidadHoraria } from '../models/turnos/DisponibilidadHoraria.js';
import { EstadoTurno } from '../models/turnos/EstadoTurno.js';
import { Turno } from '../models/turnos/Turno.js';
import { Medico } from '../models/usuarios/Medico.js';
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

	getCriterios = async () =>
	{
		const [medicos, sedes, especialidades, practicas] = await Promise.all([
			mongoose.model('Medico').find().select('nombre _id').lean(),
			mongoose.model('Sede').find().select('nombre _id').lean(),
			mongoose.model('Especialidad').find().select('nombre _id').lean(),
			mongoose.model('Practica').find().select('nombre _id').lean()
		]);

		return {
			medicos: medicos.map(m => ({ nombre: m.nombre, _id: m._id })),
			sedes: sedes.map(s => ({ nombre: s.nombre, _id: s._id })),
			especialidades: especialidades.map(e => ({ nombre: e.nombre, _id: e._id })),
			practicas: practicas.map(p => ({ nombre: p.nombre, _id: p._id }))
		};
	};

	obtenerPorCriterio = async (criterios, numeroDePagina = 1, cantidadPorPagina = 10, sortBy = '') =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;
		const fechaActual = new Date();

		const criterioMongo = {
			estado: { $eq: EstadoTurno.DISPONIBLE }
		};

		if (criterios)
		{
			if (criterios.medico) {
				criterioMongo.medico = Array.isArray(criterios.medico) ? { $in: criterios.medico } : criterios.medico;
			}
			if (criterios.sede) {
				criterioMongo.sede = Array.isArray(criterios.sede) ? { $in: criterios.sede } : criterios.sede;
			}
			if (criterios.especialidad)
			{
				const especialidadQuery = Array.isArray(criterios.especialidad) ? { $in: criterios.especialidad } : criterios.especialidad;
				criterioMongo.$or = [
					{ especialidad: especialidadQuery },
					{ practica: especialidadQuery }
				];
			}
			if (criterios.practica && !criterios.especialidad)
			{
				criterioMongo.practica = Array.isArray(criterios.practica) ? { $in: criterios.practica } : criterios.practica;
			}
		}

		if (criterios && criterios.inicio && criterios.fin)
		{
			criterioMongo.fechaHora = {
				$gte: new Date(criterios.inicio),
				$lte: new Date(criterios.fin)
			};
		} else if (criterios && criterios.inicio)
		{
			criterioMongo.fechaHora = { $gte: new Date(criterios.inicio) };
		} else if (criterios && criterios.fin)
		{
			criterioMongo.fechaHora = { $gte: fechaActual, $lte: new Date(criterios.fin) };
		} else
		{
			criterioMongo.fechaHora = { $gte: fechaActual };
		}

		let sortMongo = {};
		switch (sortBy)
		{
			case 'fechaAsc':
				sortMongo = { fechaHora: 1 };
				break;
			case 'fechaDesc':
				sortMongo = { fechaHora: -1 };
				break;
			case 'precioAsc':
				sortMongo = { costo: 1 };
				break;
			case 'precioDesc':
				sortMongo = { costo: -1 };
				break;
			default:
				break;
		}

		const turnosMongo = await this.turnoModel.find(criterioMongo)
			.sort(sortMongo)
			.populate([
				{
					path: 'medico',
					populate:
						'usuario sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad'
				},
				{
					path: 'paciente',
					populate: 'usuario plan obraSocial'
				},
				'sede',
				'practica',
				'especialidad',
				'historialEstados',
				'historialEstados.usuario'
			])
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();

		const totalTurnos = await this.turnoModel.countDocuments(criterioMongo);

		const turnos = turnosMongo.map(doc => TurnoMapper.toDomain(doc));

		return {
			turnos: turnos,
			totalTurnos
		};
	};

	obtenerPorRangoDeFechas = async (inicio, fin, numeroDePagina = 1, cantidadPorPagina = 10) =>
	{
		const skip = (numeroDePagina - 1) * cantidadPorPagina;

		const turnosMongo = await this.turnoModel.find({
			fechaHora: { $gte: inicio, $lte: fin },
			estado: { $eq: EstadoTurno.DISPONIBLE }
		})
			.populate([
				{
					path: 'medico',
					populate:
						'usuario sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad'
				},
				{
					path: 'paciente',
					populate: 'usuario plan obraSocial'
				},
				'sede',
				'practica',
				'especialidad',
				'historialEstados',
				'historialEstados.usuario'
			])
			.skip(skip)
			.limit(cantidadPorPagina)
			.lean();

		const turnos = turnosMongo.map(doc => TurnoMapper.toDomain(doc));

		const totalTurnos = await this.turnoModel.countDocuments({
			fechaHora: { $gte: inicio, $lte: fin },
			estado: { $eq: EstadoTurno.DISPONIBLE }
		});

		return {
			turnos: turnos,
			totalTurnos
		};
	};

	obtenerPorMedicoYFechas = async (medicoId, inicio, fin) =>
	{
		const turnosMongo = await this.turnoModel.find({
			medico: medicoId,
			fechaHora: { $gte: inicio, $lte: fin }
		}).populate([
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

		return turnosMongo.map(doc => TurnoMapper.toDomain(doc));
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

	/**
	 * @param {Medico} medico
	 * @param {DisponibilidadHoraria} disponibilidad
	 */
	existenTurnosConDisponibilidad = async (medico, disponibilidad) =>
	{
		const diaActual = new Date();
		const turno = await this.turnoModel.findOne(
			{
				medico: medico.id,
				disponibilidadHoraria: disponibilidad.id ? disponibilidad.id.toString() : null,
				estado: EstadoTurno.DISPONIBLE,
				fechaHora: { $gt: diaActual }
			}
		);

		return turno !== null;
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

	/**
	 * @param {Medico} medico
	 * @param {DisponibilidadHoraria[]} disponibilidades
	 */
	eliminarTurnosHuerfanos = async (medico, disponibilidades) =>
	{
		const idsValidos = disponibilidades.map(d => d.id).filter(id => id != null);
		const respuesta = await this.turnoModel.deleteMany({
			medico: medico.id,
			disponibilidadHoraria: { $nin: idsValidos },
			estado: EstadoTurno.DISPONIBLE
		});
	};

	eliminarTurnosConDisponibilidad = async (medico, disponibilidad) =>
	{
		const diaActual = new Date();

		const respuesta = await this.turnoModel.deleteMany({
			medico: medico.id,
			disponibilidadHoraria: disponibilidad.id ? disponibilidad.id.toString() : null,
			estado: EstadoTurno.DISPONIBLE,
			fechaHora: { $gt: diaActual }
		});

		return respuesta;
	};

	eliminarTurnosConEstadoDisponible = async medico =>
	{
		const respuesta = await this.turnoModel.deleteMany({
			medico: medico.id,
			estado: EstadoTurno.DISPONIBLE
		});
		return respuesta;
	};

	obtenerPorPaciente = async paciente =>
	{
		const turnos = await this.turnoModel.find({ paciente: paciente.id })
			.populate([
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
		return turnos.map(t => TurnoMapper.toDomain(t));
	};

	obtenerPorMedico = async medico =>
	{
		const turnos = await this.turnoModel.find({ medico: medico.id })
			.populate([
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
		return turnos.map(t => TurnoMapper.toDomain(t));
	};
}
