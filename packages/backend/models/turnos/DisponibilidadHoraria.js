/**
 * @author FM
 */

import { Sede } from '../establecimientos/Sede.js';
import { DiaSemana } from './DiaSemana.js';

function toMinutes(horaString)
{
	const [hora, minutos] = horaString.split(':').map(Number);
	return hora * 60 + minutos;
}

function minutesToString(minutosTotales)
{
	let horas = Math.floor(minutosTotales / 60).toString().padStart(2, '0');
	let minutos = (minutosTotales % 60).toString().padStart(2, '0');
	return `${horas}:${minutos}`;
}

export class DisponibilidadHoraria
{
	/** @type {string} */ id;
	/** @type {DiaSemana} */ diaSemana;
	/** @type {string} */ horaDesde;
	/** @type {string} */ horaHasta;
	/** @type {Sede} */ sede;
	/** @type {boolean} */ usado;

	/**
	 * @param {DiaSemana} diaSemana
	 * @param {string} horaDesde
	 * @param {string} horaHasta
	 * @param {Sede} sede
	 */

	constructor(diaSemana, horaDesde, horaHasta, sede)
	{
		if (!diaSemana || !horaDesde || !horaHasta || !sede)
			throw new Error("Parametros faltantes a la hora de construir la clase 'DisponibilidadHoraria'");

		const diasValidos = Object.values(DiaSemana);
		if (!diasValidos.includes(diaSemana)) throw new Error(`Dia de semana invalido: ${diaSemana}`);

		if (horaDesde >= horaHasta) throw new Error('La horaDesde debe ser anterior a la horaHasta');

		this.diaSemana = diaSemana;
		this.horaDesde = horaDesde;
		this.horaHasta = horaHasta;
		this.sede = sede;
		this.usado = false;
	}

	mergearCon(otraDisponibilidad)
	{
		if (this.seSuperponeCone(otraDisponibilidad))
		{
			this.horaDesde = minutesToString(Math.min(toMinutes(this.horaDesde), toMinutes(otraDisponibilidad.horaDesde)));
			this.horaHasta = minutesToString(Math.max(toMinutes(this.horaHasta), toMinutes(otraDisponibilidad.horaHasta)));
			return true;
		}

		return false;
	}

	seSuperponeCone(otraDisponibilidad)
	{
		return this.diaSemana === otraDisponibilidad.diaSemana
			&& ((toMinutes(this.horaDesde) <= toMinutes(otraDisponibilidad.horaDesde)
				&& toMinutes(this.horaHasta) >= toMinutes(otraDisponibilidad.horaDesde))
				|| (toMinutes(this.horaHasta) >= toMinutes(otraDisponibilidad.horaHasta)
					&& toMinutes(this.horaDesde) <= toMinutes(otraDisponibilidad.horaHasta))
				|| (toMinutes(this.horaDesde) <= toMinutes(otraDisponibilidad.horaDesde)
					&& toMinutes(this.horaHasta) >= toMinutes(otraDisponibilidad.horaHasta)));
	}
}
