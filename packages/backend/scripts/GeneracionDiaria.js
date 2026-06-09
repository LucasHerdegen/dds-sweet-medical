import { Agenda } from '../models/turnos/Agenda.js';
import { Medico } from '../models/usuarios/Medico.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { obtenerDiaProximaSemana, obtenerDiaProximoMes } from '../utils/gestionHoraria.js';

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
			const hasta = obtenerDiaProximoMes(desde);

			const turnos = medico.agenda.generarTurnosHasta(medico, desde, hasta);

			medico.agenda.proximaFecha = obtenerDiaProximaSemana(desde);
			medico.agenda.ultimaFecha = hasta;

			await turnosRepository.guardarTurnos(turnos);
		} else if (medico.agenda.debeGenerarTurnos())
		{
			const desde = medico.agenda.ultimaFecha;
			const hasta = obtenerDiaProximaSemana(desde);

			const turnos = medico.agenda.generarTurnosHasta(medico, desde, hasta);

			medico.agenda.ultimaFecha = hasta;
			medico.agenda.proximaFecha = obtenerDiaProximaSemana(new Date());
			await turnosRepository.guardarTurnos(turnos);
		}
		await medicosRepository.save(medico);
	}
};
