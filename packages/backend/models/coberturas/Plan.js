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

	obtenerCobertura(cobertura)
	{
		if (!(cobertura instanceof Practica) || (cobertura instanceof Especialidad))
			throw new Error('Se esperaba una instancia de Practica o Especialidad');

		let laCobertura;
		if (cobertura instanceof CoberturaEspecialidad)
		{
			laCobertura = this.coberturasEspecialidad.find(c => c.id === cobertura.id);
		} else
		{
			laCobertura = this.coberturasPractica.find(c => c.id === cobertura.id);
		}
		return laCobertura ? laCobertura.nivel : undefined;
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

	calcularCostoFinal(turno)
	{
		const nivelCobertura = this.obtenerCobertura(turno.practica);
		const costoBase = turno.costo;
		return this.criterioDeCobertura(nivelCobertura, costoBase);
	}

	criterioDeCobertura(nivelCobertura, costoBase)
	{
		let costoFinal;
		switch (nivelCobertura)
		{
			case NivelCobertura.TOTAL:
				costoFinal = 0;
				break;
			case NivelCobertura.PARCIAL:
				costoFinal = costoBase * 0.5;
				break;
			case NivelCobertura.NO_CUBIERTA:
				costoFinal = costoBase;
				break;
		}

		return costoFinal;
	}
}
