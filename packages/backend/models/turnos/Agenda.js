import { convertirAHoraMinutos, convertirAMinutos, convertirANumeroDeDiaSemana } from '../../utils/gestionHoraria.js';
import { Medico } from '../usuarios/Medico.js';
import { DisponibilidadHoraria } from './DisponibilidadHoraria.js';
import { Turno } from './Turno.js';

export class Agenda
{
	/** @type { Date } */ proximaFecha;
	/** @type { Date } */ ultimaFecha;

	constructor({ proximaFecha, ultimaFecha })
	{
		this.proximaFecha = proximaFecha;
		this.ultimaFecha = ultimaFecha;
	}

	/**
	 * @param { Especialidad | Practica } motivoTurno
	 * @param { Medico } medico
	 * @returns { Turno[]} turnos
	 */
	/*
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
	*/
	/**
	 * @param { Especialidad } especialidad
	 * @param { Medico } medico
	 * @returns { Turno[] }
	 */
	/*
	generarTurnosParaEspecialidad(especialidad, medico)
	// metodo helper, no llamar por fuera!!
	{
		return [];
	}
	*/
	/**
	 * @param { Practica } practica
	 * @param { Medico } medico
	 * @returns { Turno[] }
	 */
	/*
	generarTurnosParaPractica(practica, medico)
	// metodo helper, no llamar por fuera!!
	{
		return [];
	}
	*/
	/**
	 * @param { Medico } medico
	 */

	debeGenerarTurnos = () =>
	{
		return new Date().setHours(0, 0, 0, 0) >= this.proximaFecha.setHours(0, 0, 0, 0);
	};

	/**
	 * @param { Medico } medico
	 * @param { Date } desde
	 * @param { Date } hasta
	 */
	generarTurnosHasta = (medico, desde, hasta) =>
	{
		const turnos = [];

		const baseDate = new Date(desde);
		const ahora = new Date();

		baseDate.setDate(baseDate.getDate() - baseDate.getDay());
		baseDate.setHours(0, 0, 0, 0);

		medico.disponibilidades.forEach(disponibilidad =>
		{
			const date = new Date(baseDate);
			const numeroDiaSemana = convertirANumeroDeDiaSemana(disponibilidad.diaSemana);

			date.setDate(date.getDate() + numeroDiaSemana);

			for (; date <= hasta; date.setDate(date.getDate() + 7))
			{
				if (date < desde) continue;
				const turnosDia = this.generarTurnoDelDia(new Date(date), disponibilidad, medico);
				turnos.push(...turnosDia);
			}
			disponibilidad.usado = true;
		});

		return turnos;
	};

	/**
	 * @param { Date } date
	 * @param { DisponibilidadHoraria } disponibilidad
	 */
	generarTurnoDelDia = (date, disponibilidad, medico) =>
	{
		const turnos = [];

		date.setHours(0, 0, 0, 0);

		const minutoInicio = convertirAMinutos(disponibilidad.horaDesde);
		const minutoFinal = convertirAMinutos(disponibilidad.horaHasta);

		for (let minutoDesde = minutoInicio; minutoDesde < minutoFinal; minutoDesde += disponibilidad.obtenerDuracion())
		{
			const [horas, minutos] = convertirAHoraMinutos(minutoDesde);

			const fechaHora = new Date(date);
			fechaHora.setHours(horas, minutos, 0, 0);

			const turno = new Turno({
				medico: { ...medico },
				fechaHora: fechaHora,
				sede: { ...disponibilidad.sede },
				servicio: disponibilidad.practica || disponibilidad.especialidad
			});
			turnos.push(turno);
		}

		return turnos;
	};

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
