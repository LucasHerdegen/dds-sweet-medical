/**
 * @author FM
 */

import { DiaSemana } from './DiaSemana.js';

export class DisponibilidadHoraria
{
	/** @type {DiaSemana} */ diaSemana;
	/** @type {string} */ horaDesde;
	/** @type {string} */ horaHasta;

	/**
	 * @param {DiaSemana} diaSemana
	 * @param {string} horaDesde
	 * @param {string} horaHasta
	 */

	constructor(diaSemana, horaDesde, horaHasta)
	{
		if (!diaSemana || !horaDesde || !horaHasta)
			throw new Error("Parametros faltantes a la hora de construir la clase 'DisponibilidadHoraria'");

		const diasValidos = Object.values(DiaSemana);
		if (!diasValidos.includes(diaSemana)) throw new Error(`Dia de semana invalido: ${diaSemana}`);

		if (horaDesde >= horaHasta) throw new Error('La horaDesde debe ser anterior a la horaHasta');

		this.diaSemana = diaSemana;
		this.horaDesde = horaDesde;
		this.horaHasta = horaHasta;
	}
}
