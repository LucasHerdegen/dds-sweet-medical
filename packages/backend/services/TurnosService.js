import { Especialidad } from '../models/prestaciones/Especialidad.js';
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
	/*
	async obtenerPorMedico({ numeroDePagina = 1, cantidadPorPagina = 10, medico })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);
		if (medico == undefined)
		{
			this.throwError('Debe especificar un medico', 400);
		}
		const { turnos, totalTurnos } = await this.turnoRepository.obtenerPorMedico(
			medico,
			numeroDePagina,
			cantidadPorPagina
		);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			this.throwError(`No se han encontrado turnos para el medico ${medico}`, 404);
		}
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	async obtenerPorEspecialidad({ numeroDePagina = 1, cantidadPorPagina = 10, especialidad })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);
		if (especialidad == undefined)
		{
			this.throwError('Debe especificar una especialidad', 400);
		}
		const { turnos, totalTurnos } = await this.turnoRepository.obtenerPorEspecialidad(
			especialidad,
			numeroDePagina,
			cantidadPorPagina
		);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			this.throwError(`No se han encontrado turnos para la especialidad ${especialidad}`, 404);
		}
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	async obtenerPorPractica({ numeroDePagina = 1, cantidadPorPagina = 10, practica })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);
		if (practica == undefined)
		{
			this.throwError('Debe especificar una practica', 400);
		}
		const { turnos, totalTurnos } = await this.turnoRepository.obtenerPorPractica(
			practica,
			numeroDePagina,
			cantidadPorPagina
		);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			this.throwError(`No se han encontrado turnos para la practica ${practica}`, 404);
		}
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	async obtenerPorSede({ numeroDePagina = 1, cantidadPorPagina = 10, sede })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);
		if (sede == undefined)
		{
			this.throwError('Debe especificar una sede', 400);
		}
		const { turnos, totalTurnos } = await this.turnoRepository.obtenerPorSede(sede, numeroDePagina, cantidadPorPagina);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			this.throwError(`No se han encontrado turnos para la sede ${sede}`, 404);
		}
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}
	*/
	async obtenerPorCriterio({ numeroDePagina = 1, cantidadPorPagina = 10, criterio })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);
		if (criterio == undefined)
		{
			this.throwError('Debe especificar un criterio', 400);
		}
		const { turnos, totalTurnos } = await this.turnoRepository.obtenerPorCriterio(
			criterio,
			numeroDePagina,
			cantidadPorPagina
		);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			this.throwError(`No se han encontrado turnos para el criterio ${criterio}`, 404);
		}
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	async obtenerPorRangoDeFechas({ numeroDePagina = 1, cantidadPorPagina = 10, inicio, fin })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);

		if (inicio === undefined || fin === undefined)
		{
			this.throwError('Debe especificar un rango de fechas.', 400);
		} else if (new Date(inicio) > new Date(fin))
		{
			this.throwError('La fecha de inicio debe ser anterior a la fecha de fin.', 400);
		}

		const { turnos, totalTurnos } = await this.turnoRepository.obtenerPorRangoDeFechas(
			inicio,
			fin,
			numeroDePagina,
			cantidadPorPagina
		);

		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);

		if (totalTurnos === 0)
		{
			this.throwError(`No se han encontrado turnos en el rango de fechas ${inicio} a ${fin}.`, 404);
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

		const turno = new Turno({
			medico: datosTurno.medico,
			paciente: datosTurno.paciente,
			sede: datosTurno.sede,
			practica: datosTurno.practica,
			especialidad: datosTurno.especialidad,
			fechaHora: new Date(datosTurno.fechaHora)
		});

		this.turnoRepository.guardarTurno(turno);
		return turno;
	}

	validarPaginacion(numeroDePagina, cantidadPorPagina)
	{
		if (numeroDePagina <= 0 || !Number.isInteger(numeroDePagina))
		{
			this.throwError('El numero de página debe ser mayor a 0.', 400);
		}
		if (cantidadPorPagina <= 0 || !Number.isInteger(cantidadPorPagina))
		{
			this.throwError('La cantidad por página debe ser mayor a 0.', 400);
		}
	}

	validarDatosTurno({ medico, paciente, sede, practica, especialidad })
	{
		if (medico === undefined)
		{
			this.throwError('Debe especificar un medico.', 400);
		}
		if (paciente === undefined)
		{
			this.throwError('Debe especificar un paciente.', 400);
		}
		if (sede === undefined)
		{
			this.throwError('Debe especificar una sede.', 400);
		}
		if (practica === undefined)
		{
			this.throwError('Debe especificar una practica.', 400);
		}
		if (especialidad == undefined) {
			this.throwError('Debe especificar una practica.', 400);
		}
	}

	throwError(mensaje, codigoError)
	{
		const error = new Error(mensaje);
		error.status = codigoError;
		throw error;
	}
}
