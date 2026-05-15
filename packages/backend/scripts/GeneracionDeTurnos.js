import { connectToDatabase } from '../config/database.js';
import { Agenda } from '../models/turnos/Agenda.js';
import { Sede } from '../mongoose-schemas/establecimientos/sedeSchema.js';
import { Turno } from '../mongoose-schemas/turnos/turnoSchema.js';
import { Medico } from '../mongoose-schemas/usuarios/medicoSchema.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';

/**
 * @param { MedicoRepository } medicosRepository
 * @param { TurnoRepository } turnosRepository
 */

// La generación se ejecutaria diariamente
const generarTurnos = async (medicosRepository, turnosRepository) =>
{
	const medicos = await medicosRepository.getByNewDisponibilidades();

	const agenda = new Agenda();

	medicos.forEach(medico =>
	{
		const turnos = agenda.generarTurnosPara(medico);
		console.log(turnos);
	});
};

const main = async () =>
{
	await connectToDatabase();

	const medicosRepository = new MedicoRepository(Medico);
	const turnosRepository = new TurnoRepository(Turno);

	await generarTurnos(medicosRepository, turnosRepository);

	return;
};

main();
