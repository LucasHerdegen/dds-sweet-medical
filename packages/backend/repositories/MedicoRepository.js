import mongoose from 'mongoose';
import { Medico } from '../models/usuarios/Medico.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Especialidad } from '../mongoose-schemas/prestaciones/especialidadSchema.js';
import { Practica } from '../mongoose-schemas/prestaciones/practicaSchema.js';
import { Usuario } from '../mongoose-schemas/usuarios/usuarioSchema.js';
import { MedicoMapper } from './mappers/MedicoMapper.js';

export class MedicoRepository
{
	/** @type {import('mongoose').Model} */
	medicoModel;

	especialidadRepository;

	practicaRepository;

	constructor(model)
	{
		this.medicoModel = model;
	}

	/**
	 * @returns Medico[]
	 */
	getAll = async () =>
	{
		const medicos = await this.medicoModel.find().populate(
			'sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad usuario'
		).lean();

		return medicos.map(MedicoMapper.toDomain);
	};

	/**
	 * @returns Medico[]
	 */
	getByNewDisponibilidades = async () =>
	{
		const medicos = await this.medicoModel.find({
			'disponibilidades.usado': false
		}).populate(
			'sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad usuario'
		).lean();

		return medicos.map(medico => MedicoMapper.toDomain(medico));
	};

	/**
	 * Obtiene un Medico por id
	 * @param {string} id
	 * @returns {Promise<Medico | null>}
	 */
	getById = async (id, filtros = {}) =>
	{
		const documentoMongo = await this.medicoModel.findById(id).populate(
			'sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad usuario'
		);

		if (!documentoMongo)
			return null;

		let medico = MedicoMapper.toDomain(documentoMongo);

		if (filtros.nombreEspecialidad !== undefined)
			medico.disponibilidades = medico.disponibilidades.filter(d =>
				d.especialidad?.nombre === filtros.nombreEspecialidad
			);
		if (filtros.nombrePractica !== undefined)
			medico.disponibilidades = medico.disponibilidades.filter(d => d.practica?.nombre === filtros.nombrePractica);

		return medico;
	};

	/**
	 * Guarda un Medico (nuevo o actualiza)
	 * @param {Medico} medico
	 * @returns {Promise<Medico>}
	 */
	save = async medico =>
	{
		if (!medico.id)
		{
			const nuevoDoc = await this.medicoModel.create(
				MedicoMapper.toPersistence(medico)
			);

			return MedicoMapper.toDomain(nuevoDoc.toObject());
		}

		/*
		Es actualizar un documento y después buscarlo nuevamente en la base de datos
		Pero si no se realizara de la siguiente forma, se debería estar manteniendo
		ambos populates con la misma información lo cual sería inmantenible
		*/
		await this.medicoModel.findByIdAndUpdate(
			medico.id,
			MedicoMapper.toPersistence(medico)
		);
		const medicoActualizado = await this.getById(medico.id);

		return medicoActualizado;
	};

	getByUser = async userId =>
	{
		const documentoMonto = await this.medicoModel.findOne({ usuario: userId }).populate(
			'sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad usuario'
		).lean();

		return MedicoMapper.toDomain(documentoMonto);
	};

	existeUsername = async username =>
	{
		const usuario = await Usuario.findOne({ nombreUsuario: username });
		return !!usuario;
	};

	crearMedicoConUsuarioYServicios = async (datosUsuario, datosMedico, servicios) =>
	{
		const [nuevoUsuarioMongo] = await Usuario.create([datosUsuario]);

		try {
			const especialidadesIds = [];
			if (servicios.especialidades && servicios.especialidades.length > 0)
			{
				for (const esp of servicios.especialidades)
				{
					const especialidadGuardada = await Especialidad.findOneAndUpdate(
						{ nombre: esp.nombre },
						{
							$setOnInsert: {
								nombre: esp.nombre,
								costoConsulta: esp.costoConsulta,
								duracionEnMins: esp.duracionEnMins
							}
						},
						{ upsert: true, new: true }
					);
					especialidadesIds.push(especialidadGuardada._id);
				}
			}

			const practicasIds = [];
			if (servicios.practicas && servicios.practicas.length > 0)
			{
				for (const prac of servicios.practicas)
				{
					const practicaGuardada = await Practica.findOneAndUpdate(
						{ 
							$or: [
								{ nombre: prac.nombre },
								{ codigo: prac.codigo }
							]
						},
						{
							$setOnInsert: {
								nombre: prac.nombre,
								costoConsulta: prac.costoConsulta,
								duracionEnMins: prac.duracionEnMins,
								codigo: prac.codigo
							}
						},
						{ upsert: true, new: true }
					);
					practicasIds.push(practicaGuardada._id);
				}
			}

			const medicoAInsertar = {
				usuario: nuevoUsuarioMongo._id,
				nombre: datosMedico.nombre,
				matricula: datosMedico.matricula,
				sedes: datosMedico.sedes,
				especialidades: especialidadesIds,
				practicas: practicasIds,
				agenda: {
					proximaFecha: new Date(),
					ultimaFecha: new Date()
				}
			};

			const [nuevoMedicoMongo] = await this.medicoModel.create([medicoAInsertar]);

			return await this.getById(nuevoMedicoMongo._id.toString());
		} catch (error) {
			// Rollback manual
			await Usuario.findByIdAndDelete(nuevoUsuarioMongo._id);
			throw error;
		}
	};
}
