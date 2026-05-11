import { convertirAHoraMinutos, convertirAMinutos, convertirANumeroDeDiaSemana } from '../../utils/gestionHoraria.js';
import { Medico } from '../usuarios/Medico.js';
import { Turno } from './Turno.js';

export class Agenda
{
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
	generarTurnosPara = medico =>
	{
		const turnos = [];
		// const duracionTurnos = medico.calcularMediaDuracionTurnos();
		const duracionTurnos = 30; // TODO: CAMBIAR ESTO!
		if (duracionTurnos <= 0)
		{
			console.log('LA DURACIÓN DE LOS TURNOS ES CERO O NEGATIVA!');
			return;
		}

		medico.disponibilidades.forEach(disponibilidad =>
		{
			const minutoInicio = convertirAMinutos(disponibilidad.horaDesde);
			const minutoFinal = convertirAMinutos(disponibilidad.horaHasta);

			const base = new Date();
			base.setDate(convertirANumeroDeDiaSemana(disponibilidad.diaSemana));

			base.setHours(0, 0, 0, 0);

			for (let minutoDesde = minutoInicio; minutoDesde < minutoFinal; minutoDesde += duracionTurnos)
			{
				const [horas, minutos] = convertirAHoraMinutos(minutoDesde);

				const fechaHora = new Date(base);
				fechaHora.setHours(horas, minutos, 0, 0);

				turnos.push(
					new Turno({ medico: { ...medico }, fechaHora: fechaHora, sede: { ...disponibilidad.sede } })
				);
			}
		});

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
