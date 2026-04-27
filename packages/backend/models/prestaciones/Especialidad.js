// SI NO PUEDO USAR TYPESCRIPT, LO VOY A SIMULAR!!!! GRACIAS JSDOC!!!!
/**
 * @author LH
 */

export class Especialidad
{
	/** @type {string} */
	id;

	/** @type {string} */
	nombre;

	/** @type {number} */
	duracionTurnoEnMins;

	/** @type {number} */
	costoConsulta;

	/**
	 * @param {string} nombre
	 * @param {number} duracionTurnoEnMins
	 * @param {number} costoConsulta
	 */
	constructor(nombre, duracionTurnoEnMins, costoConsulta)
	{
		this.validate(nombre, duracionTurnoEnMins, costoConsulta);

		this.nombre = nombre;
		this.duracionTurnoEnMins = duracionTurnoEnMins;
		this.costoConsulta = costoConsulta;
	}

	validate(nombre, duracionTurnoEnMins, costoConsulta)
	{
		if (
			typeof nombre != 'string' || typeof duracionTurnoEnMins != 'number'
			|| typeof costoConsulta != 'number'
		)
			throw new Error('Parametros invalidos a la hora de construir una instacia de Especialidad');
	}
}
