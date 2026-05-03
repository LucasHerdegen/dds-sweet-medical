import { BadRequestError, ConflictError, NotFoundError, UnprocessableEntityError } from '../errors/AppError.js';
import { Turno } from '../models/turnos/Turno.js';
import { turnoRepository } from '../repositories/turnoRepository.js';

export class TurnosService
{
	constructor({
		turnoRepository = new turnoRepository()
	} = {})
	{
		this.turnoRepository = turnoRepository;
	}

	obtenerPorMedico({ numeroDePagina = 1, cantidadPorPagina = 10, medico })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);
		this.validarFiltros(medico);
		const { turnos, totalTurnos } = this.turnoRepository.obtenerPorMedico(medico, numeroDePagina, cantidadPorPagina);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			throw new NotFoundError(`No se encontraron turnos para el medico ${medico}`);
		}
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	obtenerPorEspecialidad({ numeroDePagina = 1, cantidadPorPagina = 10, especialidad })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);
		this.validarFiltros(especialidad);
		const { turnos, totalTurnos } = this.turnoRepository.obtenerPorEspecialidad(
			especialidad,
			numeroDePagina,
			cantidadPorPagina
		);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			throw new NotFoundError(`No se encontraron turnos para la especialidad ${especialidad}`);
		}
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	crearTurno(datosTurno)
	{
		this.validarDatosTurno(datosTurno);

		const turno = new Turno(
			datosTurno.medico,
			datosTurno.paciente,
			datosTurno.sede,
			datosTurno.practica
		);

		this.turnoRepository.guardarTurno(turno);
		return turno;
	}

	validarPaginacion(numeroDePagina, cantidadPorPagina)
	{
		if (numeroDePagina <= 0 || !Number.isInteger(numeroDePagina))
		{
			throw new BadRequestError('El numero de página debe ser un entero positivo.');
		}
		if (cantidadPorPagina <= 0 || !Number.isInteger(cantidadPorPagina))
		{
			throw new BadRequestError('La cantidad por página debe ser un entero positivo.');
		}
	}

	validarFiltros({ medico, especialidad } = {})
	{
		if (medico === undefined)
		{
			throw new BadRequestError('Debe especificar un medico.');
		}
		if (especialidad === undefined)
		{
			throw new BadRequestError('Debe especificar una especialidad.');
		}
	}

	validarDatosTurno({ medico, paciente, sede, practica })
	{
		if (medico === undefined)
		{
			throw new BadRequestError('Debe especificar un medico.');
		}
		if (paciente === undefined)
		{
			throw new BadRequestError('Debe especificar un paciente.');
		}
		if (sede === undefined)
		{
			throw new BadRequestError('Debe especificar una sede.');
		}
		if (practica === undefined)
		{
			throw new BadRequestError('Debe especificar una practica.');
		}
	}
}
