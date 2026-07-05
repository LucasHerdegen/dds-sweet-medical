import 'dotenv/config';
import mongoose from 'mongoose';
import { connectToDatabase } from '../config/database.js';
import { ObraSocial } from '../mongoose-schemas/coberturas/obraSocialSchema.js';
import { Plan } from '../mongoose-schemas/coberturas/planSchema.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Especialidad } from '../mongoose-schemas/prestaciones/especialidadSchema.js';
import { Practica } from '../mongoose-schemas/prestaciones/practicaSchema.js';

async function seed()
{
	await connectToDatabase();

	try
	{
		console.log('Seeding Especialidades...');
		const espClinica = await Especialidad.findOneAndUpdate(
			{ nombre: 'Clínica Médica' },
			{ duracionEnMins: 30, costoConsulta: 5000 },
			{ upsert: true, new: true }
		);
		const espCardiologia = await Especialidad.findOneAndUpdate(
			{ nombre: 'Cardiología' },
			{ duracionEnMins: 45, costoConsulta: 8000 },
			{ upsert: true, new: true }
		);

		console.log('Seeding Practicas...');
		const pracLaboratorio = await Practica.findOneAndUpdate(
			{ codigo: 'LAB-01' },
			{ nombre: 'Análisis de Sangre', duracionEnMins: 15, costoConsulta: 3000 },
			{ upsert: true, new: true }
		);

		console.log('Seeding Sedes...');
		await Sede.findOneAndUpdate(
			{ nombre: 'Sede Central' },
			{ direccion: 'Av. Corrientes 1234' },
			{ upsert: true, new: true }
		);
		await Sede.findOneAndUpdate(
			{ nombre: 'Sede Norte' },
			{ direccion: 'Cabildo 456' },
			{ upsert: true, new: true }
		);

		console.log('Seeding Planes...');
		const planBasico = await Plan.findOneAndUpdate(
			{ nombre: 'Plan Básico' },
			{
				coberturasEspecialidad: [{ especialidad: espClinica._id, nivel: 'parcial' }],
				coberturasPractica: [{ practica: pracLaboratorio._id, nivel: 'total' }]
			},
			{ upsert: true, new: true }
		);
		const planPremium = await Plan.findOneAndUpdate(
			{ nombre: 'Plan Premium' },
			{
				coberturasEspecialidad: [
					{ especialidad: espClinica._id, nivel: 'total' },
					{ especialidad: espCardiologia._id, nivel: 'total' }
				],
				coberturasPractica: [{ practica: pracLaboratorio._id, nivel: 'total' }]
			},
			{ upsert: true, new: true }
		);

		const planSinCobertura = await Plan.findOneAndUpdate(
			{ nombre: 'Plan Sin Cobertura' },
			{ coberturasEspecialidad: [], coberturasPractica: [] },
			{ upsert: true, new: true }
		);

		console.log('Seeding Obras Sociales...');
		await ObraSocial.findOneAndUpdate(
			{ nombre: 'OSDE' },
			{ planes: [planBasico._id, planPremium._id] },
			{ upsert: true, new: true }
		);
		await ObraSocial.findOneAndUpdate(
			{ nombre: 'Swiss Medical' },
			{ planes: [planPremium._id] },
			{ upsert: true, new: true }
		);

		await ObraSocial.findOneAndUpdate(
			{ nombre: 'Sin Cobertura' },
			{ planes: [planSinCobertura._id] },
			{ upsert: true, new: true }
		);

		console.log('Seeding finalizado con éxito.');
	} catch (error)
	{
		console.error('Error durante el seeding:', error);
	} finally
	{
		await mongoose.connection.close();
	}
}

seed();
