// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!
/**
 * @author LH
 */

export class Practica
{
	/** @type {string} */
	id;

	/** @type {string} */
	codigo;

	/** @type {string} */
	nombre;

	/** @type {number} */
	duracionEnMins;

	/** @type {number} */
	costo;

	/**
	 * @param {string} codigo
	 * @param {string} nombre
	 * @param {number} duracionEnMins
	 * @param {number} costo
	 */
	constructor(codigo, nombre, duracionEnMins, costo)
	{
		this.validate(codigo, nombre, duracionEnMins, costo);

		this.codigo = codigo;
		this.nombre = nombre;
		this.duracionEnMins = duracionEnMins;
		this.costo = costo;
	}

	validate(codigo, nombre, duracionEnMins, costo)
	{
		if (
			typeof codigo != 'string' || typeof nombre != 'string'
			|| typeof duracionEnMins != 'number' || typeof costo != 'number'
		)
			throw new Error('Parametros invalidos a la hora de construir una instacia de Practica');
	}
}
