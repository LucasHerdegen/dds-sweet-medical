import { connectToDatabase, disconnectToDatabase } from '../config/database.js';
import { TurnoModel } from '../mongoose-schemas/turnos/turnoSchema.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { generarTurnosDiarios } from './GeneracionDiaria.js';

const main = async () =>
{
	await connectToDatabase();

	const medicosRepository = new MedicoRepository(Medico);
	const turnosRepository = new TurnoRepository({ model: TurnoModel });

	await generarTurnosDiarios(medicosRepository, turnosRepository);

	await disconnectToDatabase();

	console.log('Generación de turnos diaria realizada con éxito!');
	return;
};

main();
