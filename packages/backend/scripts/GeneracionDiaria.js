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

	medicos.forEach(/** @param { Medico } */ medico =>
	{
		if (medico.tieneNuevasDisponibilidades())
		{
			if (turnosRepository.existenTurnosDeMedicoDisponibles(medico))
				turnosRepository.eliminarTurnosConEstadoDisponible(medico);

			const desde = new Date();
			const hasta = new Date(desde);
			hasta.setMonth(hasta.getMonth() + 1);

			const turnos = medico.agenda.generarTurnosHasta(medico, desde, hasta);

			desde.setDate(desde.getDate() + 7);

			medico.agenda.proximaFecha = desde;
			medico.agenda.ultimaFecha = hasta;

			turnos.forEach(turnosRepository.guardarTurno);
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
			turnos.forEach(turnosRepository.guardarTurno);
		}
	});
};
