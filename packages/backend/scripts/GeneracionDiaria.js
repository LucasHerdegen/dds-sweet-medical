import { Agenda } from '../models/turnos/Agenda.js';
import { Turno } from '../models/turnos/Turno.js';
import { Medico } from '../models/usuarios/Medico.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { obtenerDiaProximaSemana, obtenerDiaProximoMes } from '../utils/gestionHoraria.js';

/**
 * @param {Medico} medico
 * @param {Turno[]} turnos
 * @param {Date} desde
 * @param {Date} hasta
 * @param {TurnoRepository} turnosRepository
 * @returns
 */
const guardarTurnosSinSolapamiento = async (medico, turnos, desde, hasta, turnosRepository) =>
{
	if (turnos.length === 0) return;

	const turnosExistentes = await turnosRepository.obtenerPorMedicoYFechas(medico.id, desde, hasta);
	const todosLosTurnos = [...turnosExistentes];
	const turnosValidos = [];

	for (const turno of turnos)
	{
		const seSuperpone = todosLosTurnos.some(t => turno.seSuperponeCon(t));
		if (!seSuperpone)
		{
			todosLosTurnos.push(turno);
			turnosValidos.push(turno);
		}
	}

	if (turnosValidos.length > 0)
	{
		await turnosRepository.guardarTurnos(turnosValidos);
	}
};

/**
 * @param { MedicoRepository } medicosRepository
 * @param { TurnoRepository } turnosRepository
 */
export const generarTurnosDiarios = async (medicosRepository, turnosRepository) =>
{
	/**
	 * @type {Medico[]} medicos
	 */
	const medicos = await medicosRepository.getAll();

	for (const medico of medicos)
	{
		await turnosRepository.eliminarTurnosHuerfanos(medico, medico.disponibilidades);
		if (medico.tieneNuevasDisponibilidades())
		{
			const nuevaDisponibilidades = medico.obtenerNuevasDisponibilidades();

			for (const nuevaDisponibilidad of nuevaDisponibilidades)
			{
				if (await turnosRepository.existenTurnosConDisponibilidad(medico, nuevaDisponibilidad))
					await turnosRepository.eliminarTurnosConDisponibilidad(medico, nuevaDisponibilidad);
			}

			const desde = new Date();
			const hasta = obtenerDiaProximoMes(desde);

			const turnos = medico.agenda.generarTurnosHasta(medico, nuevaDisponibilidades, desde, hasta);

			medico.agenda.proximaFecha = obtenerDiaProximaSemana(desde);
			medico.agenda.ultimaFecha = hasta;

			await guardarTurnosSinSolapamiento(medico, turnos, desde, hasta, turnosRepository);
		} else if (medico.agenda.debeGenerarTurnos())
		{
			const desde = medico.agenda.ultimaFecha;
			const hasta = obtenerDiaProximaSemana(desde);

			const turnos = medico.agenda.generarTurnosHasta(medico, medico.disponibilidades, desde, hasta);

			medico.agenda.ultimaFecha = hasta;
			medico.agenda.proximaFecha = obtenerDiaProximaSemana(new Date());

			await guardarTurnosSinSolapamiento(medico, turnos, desde, hasta, turnosRepository);
		}
		await medicosRepository.save(medico);
	}
};
