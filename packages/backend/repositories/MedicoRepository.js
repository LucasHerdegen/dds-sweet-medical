import { Medico } from '../models/usuarios/Medico.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Especialidad } from '../mongoose-schemas/prestaciones/especialidadSchema.js';
import { Practica } from '../mongoose-schemas/prestaciones/practicaSchema.js';
import { MedicoMapper } from './mappers/MedicoMapper.js';

export class MedicoRepository
{
	/** @type {import('mongoose').Model} */
	medicoModel;

	constructor(model)
	{
		this.medicoModel = model;
	}

	getAll = async () =>
	{
		const medicos = await this.medicoModel.find().populate(
			'sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad'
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
			'sedes disponibilidades.sede'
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
			'sedes disponibilidades.sede especialidades practicas disponibilidades.practica disponibilidades.especialidad'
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
		const documentoMonto = await this.medicoModel.findOne({ usuario: userId }).lean();

		return MedicoMapper.toDomain(documentoMonto);
	};
}
