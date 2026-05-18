/**
 * @author FM
 */

import { Usuario } from '../usuarios/Usuario.js';
import { EstadoTurno } from './EstadoTurno.js';

export class CambioEstadoTurno
{
	/**@type {Date} */ fechaHoraIngreso;
	/**@type {EstadoTurno} */ estado;
	/**@type {Turno} */ turno;
	/**@type {Usuario} */ usuario;
	/**@type {string} */ motivo;

	/**
	 * @param {Date} fechaHoraIngreso
	 * @param {EstadoTurno} estado
	 * @param {Turno} turno
	 * @param {Usuario} usuario
	 * @param {string} motivo
	 */

	constructor({ fechaHoraIngreso, estado, turno, usuario = null, motivo = '' })
	{
		if (!fechaHoraIngreso || !estado || !turno)
			throw new Error("Parametros faltantes a la hora de construir la clase 'CambioEstadoTurno'");

		const estadosValidos = Object.values(EstadoTurno);

		if (!estadosValidos.includes(estado))
			throw new Error(`Estado turno invalido: ${estado}`);

		this.fechaHoraIngreso = fechaHoraIngreso;
		this.estado = estado;
		this.turno = turno;
		this.usuario = usuario;
		this.motivo = motivo;
	}

	toJSON()
	{
		return {
			fechaHoraIngreso: this.fechaHoraIngreso,
			estado: this.estado,
			usuario: this.usuario,
			motivo: this.motivo
		};
	}
}
