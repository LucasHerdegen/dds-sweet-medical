import { Agenda } from '../models/turnos/Agenda.js';
import { Medico } from '../models/usuarios/Medico.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';

/**
 * @param { MedicoRepository } medicosRepository
 * @param { TurnoRepository } turnosRepository
 */
export const generarTurnosDiarios = async (medicosRepository, turnosRepository) =>
{
	const medicos = await medicosRepository.getAll();

	for (const medico of medicos)
	{
		if (medico.tieneNuevasDisponibilidades())
		{
			if (await turnosRepository.existenTurnosDeMedicoDisponibles(medico))
				await turnosRepository.eliminarTurnosConEstadoDisponible(medico);

			const desde = new Date();
			const hasta = new Date(desde);
			hasta.setMonth(hasta.getMonth() + 1);

			const turnos = medico.agenda.generarTurnosHasta(medico, desde, hasta);

			desde.setDate(desde.getDate() + 7);

			medico.agenda.proximaFecha = desde;
			medico.agenda.ultimaFecha = hasta;

			await turnosRepository.guardarTurnos(turnos);
		} else if (medico.agenda.debeGenerarTurnos())
		{
			const desde = medico.agenda.ultimaFecha;
			const hasta = new Date(desde);
			hasta.setDate(hasta.setDate() + 7);

			const turnos = medico.agenda.generarTurnosHasta(medico, desde, hasta);

			const proximaFecha = new Date();
			proximaFecha.setDate(proximaFecha.getDate() + 7);

			medico.agenda.ultimaFecha = hasta;
			medico.agenda.proximaFecha = proximaFecha;
			await turnosRepository.guardarTurnos(turnos);
		}
		await medicosRepository.save(medico);
	}
};
