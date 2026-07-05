import { afterAll, afterEach, beforeAll, describe, expect, jest, test } from '@jest/globals';
import express from 'express';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';

import { globalErrorHandler } from '../../middlewares/globalErrorHandler.js';
import router from '../../routes/router.js';

import { Sede } from '../../mongoose-schemas/establecimientos/sedeSchema.js';
import { Especialidad } from '../../mongoose-schemas/prestaciones/especialidadSchema.js';
import { Practica } from '../../mongoose-schemas/prestaciones/practicaSchema.js';
import { TurnoModel } from '../../mongoose-schemas/turnos/turnoSchema.js';
import { Medico } from '../../mongoose-schemas/usuarios/medicoSchema.js';
import { Paciente } from '../../mongoose-schemas/usuarios/pacienteSchema.js';
import { Usuario } from '../../mongoose-schemas/usuarios/usuarioSchema.js';

import { PacienteMapper } from '../../repositories/mappers/PacienteMapper.js';

import jwt from 'jsonwebtoken';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_secret';

const authHeaderFor = pacienteId => `Bearer ${jwt.sign({ rolId: pacienteId }, process.env.JWT_SECRET)}`;

jest.setTimeout(120000);

let mongoServer;
let app;

beforeAll(async () =>
{
	app = express();
	app.use(express.json());
	app.use(router);
	app.use(globalErrorHandler);

	mongoServer = await MongoMemoryServer.create();
	const uri = mongoServer.getUri();
	await mongoose.connect(uri);

	jest.spyOn(PacienteMapper, 'toDomain').mockImplementation(doc =>
	{
		if (!doc) return null;
		return {
			id: doc._id ? doc._id.toString() : new mongoose.Types.ObjectId().toString(),
			nombre: doc.nombre || 'Paciente Mock',
			obraSocial: {
				planes: [{ coberturaPractica: 'total', coberturaEspecialidad: 'total' }]
			},
			plan: {
				obtenerCobertura: jest.fn().mockReturnValue(100),
				calcularCostoFinal: jest.fn().mockReturnValue(100)
			}
		};
	});
});

afterEach(async () =>
{
	const collections = mongoose.connection.collections;
	for (const key in collections)
	{
		await collections[key].deleteMany();
	}
});

afterAll(async () =>
{
	await mongoose.connection.dropDatabase();
	await mongoose.connection.close();
	await mongoServer.stop();
	jest.restoreAllMocks();
});

describe('Integración - Búsqueda de turnos por criterio', () =>
{
	test('devuelve 200 y los turnos disponibles cuando coinciden con el criterio', async () =>
	{
		const usuarioMedico = await Usuario.create({ nombreUsuario: 'medico1', password: '123' });

		const paciente = await Paciente.create({
			usuario: new mongoose.Types.ObjectId(),
			nombre: 'Juan Perez',
			dni: '12345678',
			obraSocial: new mongoose.Types.ObjectId(),
			plan: new mongoose.Types.ObjectId()
		});

		const sede = await Sede.create({ nombre: 'Sede Central', direccion: 'Av Siempreviva 123' });
		const practica = await Practica.create({
			nombre: 'Consulta',
			duracionEnMins: 30,
			costoConsulta: 1000,
			codigo: 'CG01'
		});
		const especialidad = await Especialidad.create({ nombre: 'Clínica', duracionEnMins: 30, costoConsulta: 1000 });

		const medico = await Medico.create({
			usuario: usuarioMedico._id,
			nombre: 'Dr. House',
			dni: '87654321',
			matricula: 'MN1234',
			sedes: [sede._id],
			practicas: [practica._id],
			especialidades: [especialidad._id],
			agenda: {
				proximaFecha: new Date(),
				ultimaFecha: new Date()
			},
			disponibilidades: []
		});

		await TurnoModel.create({
			medico: medico._id,
			paciente: paciente._id,
			sede: sede._id,
			practica: practica._id,
			especialidad: especialidad._id,
			fechaHora: new Date(Date.now() + 86400000),
			estado: 'disponible',
			costo: 1000
		});

		const pacienteId = paciente._id.toString();
		const criterioDePrueba = medico._id.toString();

		const response = await request(app)
			.get(`/api/pacientes/me/turnos/disponibles`)
			.set('Authorization', authHeaderFor(pacienteId))
			.query({ medico: criterioDePrueba, page: 1, limit: 10 });

		expect(response.status).toBe(200);
		expect(response.body).toHaveProperty('turnos');
		expect(response.body.turnos).toBeInstanceOf(Array);
		expect(response.body.turnos.length).toBeGreaterThan(0);
	});

	test('devuelve 404 si no hay turnos que coincidan con el criterio', async () =>
	{
		const paciente = await Paciente.create({
			usuario: new mongoose.Types.ObjectId(),
			nombre: 'Maria Lopez',
			dni: '11223344',
			obraSocial: new mongoose.Types.ObjectId(),
			plan: new mongoose.Types.ObjectId()
		});

		const pacienteId = paciente._id.toString();
		const criterioDePrueba = new mongoose.Types.ObjectId().toString();

		const response = await request(app)
			.get(`/api/pacientes/me/turnos/disponibles`)
			.set('Authorization', authHeaderFor(pacienteId))
			.query({ medico: criterioDePrueba, page: 1, limit: 10 });

		expect(response.status).toBe(404);
	});

	test('devuelve 400 (Bad Request) si el número de página es menor a 1', async () =>
	{
		const pacienteId = new mongoose.Types.ObjectId().toString();
		const response = await request(app)
			.get(`/api/pacientes/me/turnos/disponibles`)
			.set('Authorization', authHeaderFor(pacienteId))
			.query({ medico: new mongoose.Types.ObjectId().toString(), page: -1, limit: 10 });
		expect(response.status).toBe(400);
	});

	test('devuelve 400 (Bad Request) si la cantidad por página es inválida', async () =>
	{
		const pacienteId = new mongoose.Types.ObjectId().toString();
		const response = await request(app)
			.get(`/api/pacientes/me/turnos/disponibles`)
			.set('Authorization', authHeaderFor(pacienteId))
			.query({ medico: new mongoose.Types.ObjectId().toString(), page: 1, limit: 0 });
		expect(response.status).toBe(400);
	});
});
