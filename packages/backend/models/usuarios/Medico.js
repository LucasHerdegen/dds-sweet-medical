import { Especialidad } from '../prestaciones/Especialidad.js';
import { Practica } from '../prestaciones/Practica.js';
import { Agenda } from '../turnos/Agenda.js';
import { DisponibilidadHoraria } from '../turnos/DisponibilidadHoraria.js';

export class Medico
{
	/** @type {string} */ id;
	/** @type {string} */ usuario;
	/** @type {string} */ matricula;
	/** @type {string} */ nombre;
	/** @type {Especialidad[]} */ especialidades;
	/** @type {Practica[]} */ practicas;
	/** @type { Agenda } */ agenda;
	/** @type {DisponibilidadHoraria[]} */ disponibilidades;

	/**
	 * @param {string} usuario
	 * @param {string} matricula
	 * @param {string} nombre */
	constructor({ usuario, matricula, nombre })
	{
		if (!usuario || !matricula || !nombre)
			throw new Error('Parámetros faltantes: usuario, matricula y nombre son obligatorios');
		this.usuario = usuario;
		this.matricula = matricula;
		this.nombre = nombre;
		this.especialidades = [];
		this.practicas = [];
		this.disponibilidades = [];
	}

	removerDisponibilidadHoraria = id =>
	{
		this.disponibilidades = this.disponibilidades.filter(disponibilidad => disponibilidad.id !== id);
	};

	tieneDisponiblidadHoraria = id =>
	{
		return this.disponibilidades.some(disponbilidad => id == disponbilidad.id);
	};

	modificarDisponibilidad = nuevaDisponibilidad =>
	{
		this.disponibilidades = this.disponibilidades.filter(disponibilidad => disponibilidad.id !== nuevaDisponibilidad.id);
		this.disponibilidades.push(nuevaDisponibilidad);
	};

	/** @param {DisponibilidadHoraria} disponibilidad */
	/*
	modificarDisponibilidad(disponibilidad)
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
	*/

	obtenerNuevasDisponibilidades()
	{
		return this.disponibilidades.filter(d => d.usado === false) || [];
	}

	agregarDisponibilidad(disponibilidad)
	{
		this.disponibilidades.push(disponibilidad);
	}

	agregarEspecialidad = especialidad => this.especialidades.push(especialidad);

	agregarPractica = practica => this.practicas.push(practica);

	tieneServicio = servicio =>
		this.especialidades.find(e => e.nombre == servicio.nombre) != undefined
		|| this.practicas.find(p => p.nombre == servicio.nombre) != undefined;

	eliminarPractica = practicaId =>
	{
		const prevLength = this.practicas.length;

		this.practicas = this.practicas.filter(p => p.id != practicaId);

		return this.practicas.length != prevLength;
	};

	eliminarEspecialidad = especialidadId =>
	{
		const prevLength = this.especialidades.length;

		this.especialidades = this.especialidades.filter(e => e.id != especialidadId);

		return this.especialidades.length != prevLength;
	};

	actualizarPractica = (id, { nombre, costoConsulta, duracionEnMins }) =>
	{
		const practica = this.practicas.find(p => p.id === id);

		if (!practica) return false;

		nombre && (practica.nombre = nombre);
		costoConsulta && (practica.costoConsulta = costoConsulta);
		duracionEnMins && (practica.duracionEnMins = duracionEnMins);

		return practica;
	};

	actualizarEspecialidad = (id, { nombre, costoConsulta, duracionEnMins }) =>
	{
		const especialidad = this.especialidades.find(p => p.id === id);

		if (!especialidad) return false;

		nombre && (especialidad.nombre = nombre);
		costoConsulta && (especialidad.costoConsulta = costoConsulta);
		duracionEnMins && (especialidad.duracionEnMins = duracionEnMins);

		return especialidad;
	};

	obtenerSedes = () =>
	{
		const sedesMap = new Map(
			this.disponibilidades.map(disponibilidad => [disponibilidad.sede.id, disponibilidad.sede])
		);

		const sedesUnicas = Array.from(
			sedesMap.values()
		);
		return sedesUnicas;
	};

	seSuperponeAlgunaDisponiblidad = nuevaDisponibilidad =>
	{
		const disponiblidadAComparar = this.disponibilidades.filter(disponibilidad =>
			disponibilidad.id !== nuevaDisponibilidad.id
		);

		for (const disponibilidad of disponiblidadAComparar)
		{
			if (disponibilidad.seSuperponeCone(nuevaDisponibilidad))
			{
				return disponibilidad;
			}
		}
		return undefined;
	};

	obtenerEspecialidadPorNombre = nombre =>
	{
		return this.especialidades.find(e => e.nombre == nombre);
	};

	obtenerPracticaPorNombre = nombre =>
	{
		return this.practicas.find(p => p.nombre == nombre);
	};

	tieneNuevasDisponibilidades = () =>
	{
		return this.disponibilidades.find(d => d.usado == false) != undefined;
	};

	obtenerServicios = () =>
	{
		return [
			...this.especialidades.map(e => (
				{
					tipo: 'especialidad',
					...e
				}
			)),
			...this.practicas.map(p => ({
				tipo: 'practica',
				...p
			}))
		];
	};
}
