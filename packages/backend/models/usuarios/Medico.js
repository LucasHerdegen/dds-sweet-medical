import { DisponibilidadHoraria } from '../DIsponibilidadHoraria.js';

export class Medico
{
	/** @type {string} */ id;
	/** @type {string} */ usuario;
	/** @type {string} */ matricula;
	/** @type {string} */ nombre;
	/** @type {Especialidad[]} */ especialidades;
	/** @type {Practica[]} */ practicas;
	/** @type {Sede[]} */ sedes;
	/** @type {DisponibilidadHoraria[]} */ disponibilidades;

	/**
	 * @param {string} id
	 * @param {string} usuario
	 * @param {string} matricula
	 * @param {string} nombre */
	constructor({ id, usuario, matricula, nombre })
	{
		if (!id || !usuario || !matricula || !nombre)
			throw new Error('Parámetros faltantes a la hora de construir la clase Medico');
		this.id = id;
		this.usuario = usuario;
		this.matricula = matricula;
		this.nombre = nombre;
		this.especialidades = [];
		this.practicas = [];
		this.sedes = [];
		this.disponibilidades = [];
	}

	/** @param {DisponibilidadHoraria} disponibilidad */
	definirDisponibilidad(disponibilidad)
	{
		if (!(disponibilidad instanceof DisponibilidadHoraria))
			throw new Error('Se esperaba una instancia de DisponibilidadHoraria');

		let disponibilidadesABorrar = [];

		this.disponibilidades.forEach((d, i) =>
		{
			if (disponibilidad.mergearCon(d))
				disponibilidadesABorrar.push(i);
		});

		this.disponibilidades.push(disponibilidad);

		this.disponibilidades = this.disponibilidades.filter((_, i) => !disponibilidadesABorrar.includes(i));
	}

	agregarDisponibilidad(disponibilidad)
	{
		this.disponibilidades.push(disponibilidad);
	}

	agregarEspecialidad(especialidad)
	{
		this.especialidades.push(especialidad);
	}

	agregarPractica(practica)
	{
		this.practicas.push(practica);
	}
}
