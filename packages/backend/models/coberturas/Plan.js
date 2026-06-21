import { CoberturaEspecialidad } from '../coberturas/CoberturaEspecialidad.js';
import { CoberturaPractica } from '../coberturas/CoberturaPractica.js';
import { Especialidad } from '../prestaciones/Especialidad.js';
import { Practica } from '../prestaciones/Practica.js';
import { NivelCobertura } from './NivelCobertura.js';

export class Plan
{
	constructor({ nombre })
	{
		// this.validacion(nombre);

		this.nombre = nombre;
		this.coberturasEspecialidad = [];
		this.coberturasPractica = [];
	}

	obtenerCobertura(servicio)
	{
		const coberturaEsp = this.coberturasEspecialidad.find(c => c.especialidad.toString() === servicio.id.toString());

		const coberturaPrac = this.coberturasPractica.find(c => c.practica.toString() === servicio.id.toString());

		if (!coberturaPrac && !coberturaEsp)
		{
			return NivelCobertura.NO_CUBIERTA;
		}

		return coberturaEsp ? coberturaEsp.nivel : coberturaPrac.nivel;
	}

	validacion(nombre, coberturasEspecialidad, coberturasPractica)
	{
		if (
			typeof nombre != 'string' || !(coberturasEspecialidad instanceof coberturasEspecialidad)
			|| !(coberturasPractica instanceof CoberturaPractica)
		)
		{
			throw new Error('Parametros invalidos a la hora de construir una instacia de Plan');
		}
	}
}
