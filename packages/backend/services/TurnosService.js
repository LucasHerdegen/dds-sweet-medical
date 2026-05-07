import { Turno } from '../models/turnos/Turno.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';

export class TurnosService
{
	constructor({
		turnoRepository = new TurnoRepository()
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
			return res.status(404).json({
				success: false,
				reason: 'NOT_FOUND',
				message: `No se han encontrado turnos para el medico ${medico}`
			});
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
			return res.status(404).json({
				success: false,
				reason: 'NOT_FOUND',
				message: `No se han encontrado turnos para la especialidad ${especialidad}`
			});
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
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'El numero de página debe ser un entero positivo.'
			});
		}
		if (cantidadPorPagina <= 0 || !Number.isInteger(cantidadPorPagina))
		{
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'La cantidad por página debe ser un entero positivo.'
			});
		}
	}

	validarFiltros({ medico, especialidad } = {})
	{
		if (medico === undefined)
		{
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'Debe especificar un medico.'
			});
		}
		if (especialidad === undefined)
		{
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'Debe especificar una especialidad.'
			});
		}
	}

	validarDatosTurno({ medico, paciente, sede, practica })
	{
		if (medico === undefined)
		{
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'Debe especificar un medico.'
			});
		}
		if (paciente === undefined)
		{
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'Debe especificar un paciente.'
			});
		}
		if (sede === undefined)
		{
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'Debe especificar una sede.'
			});
		}
		if (practica === undefined)
		{
			return res.status(400).json({
				success: false,
				reason: 'BAD_REQUEST',
				message: 'Debe especificar una practica.'
			});
		}
	}
}
