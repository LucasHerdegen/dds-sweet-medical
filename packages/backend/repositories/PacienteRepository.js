import mongoose from 'mongoose';
import { Paciente } from '../mongoose-schemas/usuarios/pacienteSchema.js';
import { Usuario } from '../mongoose-schemas/usuarios/usuarioSchema.js';
import { PacienteMapper } from './mappers/PacienteMapper.js';

export class PacienteRepository
{
	/** @type {import('mongoose').Model} */
	pacienteModel;

	constructor(pacienteModel)
	{
		this.pacienteModel = Paciente;
	}

	getById = async id =>
	{
		const documentoMongo = await this.pacienteModel.findById(id)
			.populate('usuario plan obraSocial')
			.lean();

		return PacienteMapper.toDomain(documentoMongo);
	};

	getByUser = async userId =>
	{
		const documentoMonto = await this.pacienteModel.findOne({ usuario: userId }).lean();

		return PacienteMapper.toDomain(documentoMonto);
	};

	existeUsername = async username =>
	{
		const usuario = await Usuario.findOne({ nombreUsuario: username });
		return !!usuario;
	};

	existeDNI = async dni =>
	{
		const paciente = await this.pacienteModel.findOne({ dni });
		return !!paciente;
	};

	crearPacienteConUsuario = async (datosUsuario, datosPaciente) =>
	{
		const session = await mongoose.startSession();
		session.startTransaction();

		try
		{
			const [nuevoUsuarioMongo] = await Usuario.create([datosUsuario], { session });

			const pacienteAInsertar = {
				usuario: nuevoUsuarioMongo._id,
				nombre: datosPaciente.nombre,
				dni: datosPaciente.dni,
				obraSocial: datosPaciente.obraSocial,
				plan: datosPaciente.plan
			};

			const [nuevoPacienteMongo] = await this.pacienteModel.create([pacienteAInsertar], { session });

			await session.commitTransaction();
			return await this.getById(nuevoPacienteMongo._id.toString());
		} catch (error)
		{
			await session.abortTransaction();
			throw error;
		} finally
		{
			session.endSession();
		}
	};
}
