// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!
/**
 * @author LH
 */

import { NivelCobertura } from '../coberturas/NivelCobertura.js';
import { Practica } from '../prestaciones/Practica.js';

export class CoberturaPractica
{
	/**@type { Practica } */
	practica;

	/**@type { NivelCobertura } */
	nivel;

	/**
	 * @param { Practica } practica
	 * @param { NivelCobertura } nivel
	 */
	constructor(practica, nivel)
	{
		this.validate(practica, nivel);

		this.practica = practica;
		this.nivel = nivel;
	}

	validate(practica, nivel)
	{
		if (
			!(practica instanceof Practica)
			|| !(NivelCobertura.NO_CUBIERTA == nivel || NivelCobertura.PARCIAL == nivel || NivelCobertura.TOTAL == nivel)
		)
			throw new Error('Parametros invalidos a la hora de construir una instacia de CoberturaPractica');
	}
}
