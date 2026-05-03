import { BadRequestError, NotFoundError, UnprocessableEntityError } from '../errors/AppError.js';
import { Turno } from '../models/turnos/Turno.js';

export class TurnoRepository
{
	constructor()
	{
		this.turnos = {};
		this.nextId = 1;
	}

	obtenerPorMedico(medico, numeroDePagina, cantidadPorPagina)
	{
		const turnos = Object.values(this.turnos).filter(t => t.medico.nombre === medico);
		const inicio = (numeroDePagina - 1) * cantidadPorPagina;
		const fin = inicio + cantidadPorPagina;
		return {
			turnos: turnos.slice(inicio, fin),
			totalTurnos: turnos.length
		};
	}

	obtenerPorEspecialidad(especialidad, numeroDePagina, cantidadPorPagina)
	{
		const turnos = Object.values(this.turnos).filter(t =>
			t.medico.especialidades.map(e => e.nombre).includes(especialidad)
		);
		const inicio = (numeroDePagina - 1) * cantidadPorPagina;
		const fin = inicio + cantidadPorPagina;
		return {
			turnos: turnos.slice(inicio, fin),
			totalTurnos: turnos.length
		};
	}

	guardarTurno(turno)
	{
		this.validarTurno(turno);

		const id = turno.id ?? this.nextId++;
		turno.id = id;
		this.turnos[id] = turno;

		return turno;
	}

	validarTurno(turno)
	{
		if (!(turno instanceof Turno))
		{
			throw new UnprocessableEntityError('El turno es inválido');
		}
	}
}
