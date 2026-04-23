import { Especialidad } from './Especialidad';
import { Medico } from './Medico';
import { Practica } from './Practica';

export class Agenda
{
	/**
	 * @param { Especialidad | Practica } motivoTurno
	 * @param { Medico } medico
	 * @returns { Turno[]} turnos
	 */
	generarTurnosPara(motivoTurno, medico)
	{
		if (!(motivoTurno instanceof Especialidad) || !(motivoTurno instanceof Practica))
			throw new Error("El parametro 'motivoTurno' debe ser una instancia de 'Especialidad' o de 'Practica'");

		if (!(medico instanceof Medico))
			throw new Error("El parametro 'medico' es requerido");

		return motivoTurno instanceof Especialidad
			? this.generarTurnosParaEspecialidad(motivoTurno, medico)
			: this.generarTurnosParaPractica(motivoTurno, medico);
	}

	/**
	 * @param { Especialidad } especialidad
	 * @param { Medico } medico
	 * @returns { Turno[] }
	 */
	generarTurnosParaEspecialidad(_especialidad, _medico)
	// metodo helper, no llamar por fuera!!
	{
		return [];
	}

	/**
	 * @param { Practica } practica
	 * @param { Medico } medico
	 * @returns { Turno[] }
	 */
	generarTurnosParaPractica(_practica, _medico)
	// metodo helper, no llamar por fuera!!
	{
		return [];
	}

	/**
	 * @param {Medico} medico
	 * @returns {Turno[]}
	 */
	refrescarTurnosSegunDisponibilidadDe(medico)
	{
		if (!(medico instanceof Medico))
			throw new Error("El parametro 'medico' debe ser una instancia de 'Medico'");

		// entrega 2

		return [];
	}
}
