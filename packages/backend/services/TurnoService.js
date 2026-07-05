import { success } from 'zod';
import { NivelCobertura } from '../models/coberturas/NivelCobertura.js';
import { Plan } from '../models/coberturas/Plan.js';
import { FactoryNotificacion } from '../models/notificaciones/FactoryNotificacion.js';
import { TraductorFacade } from '../models/notificaciones/TraductorFacade.js';
import { Especialidad } from '../models/prestaciones/Especialidad.js';
import { EstadoTurno } from '../models/turnos/EstadoTurno.js';
import { PropuestaFechaTurno } from '../models/turnos/PropuestaFechaTurno.js';
import { Turno } from '../models/turnos/Turno.js';
import { Paciente } from '../models/usuarios/Paciente.js';
import { Notificacion } from '../mongoose-schemas/notificaciones/notificacionSchema.js';
import { EspecialidadRepository } from '../repositories/EspecialidadRepository.js';
import { MedicoRepository } from '../repositories/MedicoRepository.js';
import { NotificacionRepository } from '../repositories/NotificacionRepository.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';
import { PracticaRepository } from '../repositories/PracticaRepository.js';
import { SedeRepository } from '../repositories/SedeRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { UsuarioRepository } from '../repositories/UsuarioRepository.js';

const maquinaEstados = {
	[EstadoTurno.RESERVADO]: [EstadoTurno.CONFIRMADO],
	[EstadoTurno.CONFIRMADO]: [EstadoTurno.REALIZADO]
};

export class TurnoService
{
	constructor(
		{
			turnoRepository = new TurnoRepository(),
			pacienteRepository = new PacienteRepository(),
			usuarioRepository = new UsuarioRepository(),
			notificacionRepository = new NotificacionRepository(Notificacion),
			sedeRepository = new SedeRepository(),
			especialidadRepository = new EspecialidadRepository(),
			practicaRepository = new PracticaRepository(),
			medicoRepository = new MedicoRepository()
		} = {}
	)
	{
		this.turnoRepository = turnoRepository;
		this.pacienteRepository = pacienteRepository;
		this.usuarioRepository = usuarioRepository;
		this.notificacionRepository = notificacionRepository;
		this.sedeRepository = sedeRepository;
		this.especialidadRepository = especialidadRepository;
		this.practicaRepository = practicaRepository;
		this.medicoRepository = medicoRepository;
	}

	crearCambioFecha = async (pacienteId, turnoId, datosCambio, user) =>
	{
		const turno = await this.turnoRepository.getTurno(turnoId);

		const estadoAnterior = turno?.estado;

		if (
			!turno || (turno.paciente?.id !== pacienteId && user.rol == 'PACIENTE')
			|| (turno.medico?.id !== pacienteId && user.rol == 'MEDICO')
		)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		const propuestoPor = await this.usuarioRepository.getUser(user.id);

		if (!propuestoPor)
			return { success: false, reason: 'NOT_FOUND', message: `El usuario con id ${user.id} no fue encontrado.` };

		const confirmador = propuestoPor.id == turno.medico.usuario.id
			? turno.paciente.usuario
			: turno.medico.usuario;

		const cambioFecha = new PropuestaFechaTurno(datosCambio.fechaPropuesta, propuestoPor, confirmador);

		if (!turno.proponerFechaModificacion(cambioFecha))
			return {
				success: false,
				reason: 'CONFLICT',
				message: 'Existen propuestas abiertas por el otro usuario'
			};

		if (estadoAnterior != turno.estado)
			await this.createAndSaveNotificacion(turno, confirmador, propuestoPor);

		const data = await this.turnoRepository.guardarTurno(turno);

		return { success: true, data };
	};

	modificarCambioFecha = async (pacienteId, turnoId, propuestaId, datosCambio, user) =>
	{
		const turno = await this.turnoRepository.getTurno(turnoId);

		if (
			!turno || (turno.paciente?.id !== pacienteId && user.rol == 'PACIENTE')
			|| (turno.medico?.id !== pacienteId && user.rol == 'MEDICO')
		)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		const propuesta = turno.modificarPropuestaModificacion(propuestaId, datosCambio.aceptado);

		if (!propuesta)
			return { success: false, reason: 'NOT_FOUND', message: `La propuesta con id ${propuestaId} no fue encontrada.` };

		if (datosCambio.aceptado)
			await this.createAndSaveNotificacion(turno, propuesta.propuestoPor, propuesta.confirmador);

		const data = await this.turnoRepository.guardarTurno(turno);

		return { success: true, data };
	};

	eliminarPropuestaFecha = async (pacienteId, turnoId, propuestaId, user) =>
	{
		const turno = await this.turnoRepository.getTurno(turnoId);
		const estadoAnterior = turno?.estado;

		console.log(turnoId);

		if (
			!turno || (turno.paciente?.id !== pacienteId && user.rol == 'PACIENTE')
			|| (turno.medico?.id !== pacienteId && user.rol == 'MEDICO')
		)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		const propuestaEliminada = turno.eliminarPropuestaModificacion(propuestaId);

		if (!propuestaEliminada)
			return { success: false, reason: 'NOT_FOUND', message: `La propuesta con id ${propuestaId} no fue encontrada.` };

		const data = await this.turnoRepository.guardarTurno(turno);

		if (data?.estado !== estadoAnterior)
			await this.createAndSaveNotificacion(turno, propuestaEliminada.confirmador, propuestaEliminada.propuestoPor);

		return { success: true, data };
	};

	updateTurno = async (turnoId, medicoId, body) =>
	{
		const turnoExistente = await this.turnoRepository.getTurno(turnoId);

		console.log(medicoId);
		console.log(turnoExistente);

		if (!turnoExistente || turnoExistente.medico.id !== medicoId)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		if (!maquinaEstados[turnoExistente.estado]?.includes(body.estado))
			return {
				success: false,
				reason: 'CONFLICT',
				message: `Un turno con estado ${turnoExistente.estado} no se puede marcar como ${body.estado}.`
			};

		let nuevoEstado = body.estado === EstadoTurno.CONFIRMADO ? EstadoTurno.CONFIRMADO : EstadoTurno.REALIZADO;
		let mensaje = nuevoEstado === EstadoTurno.CONFIRMADO
			? 'El turno fue confirmado con éxito'
			: 'El turno fue realizado con éxito';

		turnoExistente.actualizarEstado(nuevoEstado, turnoExistente.medico.usuario, mensaje);

		const data = await this.turnoRepository.guardarTurno(turnoExistente);

		await this.createAndSaveNotificacion(turnoExistente, turnoExistente.paciente.usuario, turnoExistente.medico.usuario);

		return { success: true, data };
	};

	marcarRealizadoTurno = async (turnoId, medicoId) =>
	{
		const turnoExistente = await this.turnoRepository.getTurno(turnoId);

		if (
			!turnoExistente || turnoExistente.medico.id !== medicoId
		)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		if (turnoExistente.estado === EstadoTurno.CANCELADO || turnoExistente.estado === EstadoTurno.DISPONIBLE)
			return {
				success: false,
				reason: 'CONFLICT',
				message: `UN turno con estado ${turnoExistente.estado} no se puede marcar como realizado.`
			};

		turnoExistente.actualizarEstado(
			EstadoTurno.REALIZADO,
			turnoExistente.medico.usuario,
			'El turno fue realizado con éxito'
		);

		const data = await this.turnoRepository.guardarTurno(turnoExistente);

		await this.createAndSaveNotificacion(turnoExistente, turnoExistente.paciente.usuario, turnoExistente.medico.usuario);

		return { success: true, data };
	};

	async reservarElTurno(idTurno, idPaciente)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };

		const paciente = await this.pacienteRepository.getById(idPaciente);

		if (!paciente)
			return { success: false, reason: 'NOT_FOUND', message: `El paciente con id ${idPaciente} no fue encontrado` };

		return await this.guardarReserva(turno, paciente);
	}

	async guardarReserva(turno, paciente)
	{
		const estaDisponible = this.verificarDisponibilidadTurno(turno);
		if (!estaDisponible)
		{
			return { success: false, reason: 'CONFLICT', message: `El turno con id ${turno.id} ya fue reservado` };
		}

		const turnosPacientes = await this.turnoRepository.obtenerPorPaciente(paciente);

		if (
			turnosPacientes.filter(t => t.estado === EstadoTurno.RESERVADO || t.estado === EstadoTurno.CONFIRMADO).some(t =>
				t.fechaHora.getTime() == turno.fechaHora.getTime()
			)
		)
			return {
				success: false,
				reason: 'CONFLICT',
				message: `Ya tenés turnos reservados para esa misma fecha y hora.`
			};

		this.aplicarCobertura(turno, paciente);

		turno.paciente = paciente;
		turno.actualizarEstado(EstadoTurno.RESERVADO, paciente.usuario, 'Reserva confirmada');

		await this.turnoRepository.guardarTurno(turno);

		await this.createAndSaveNotificacion(turno, turno.paciente, turno.medico);

		return { success: true, data: turno };
	}

	async cancelarElTurno(idTurno, idPaciente, motivo)
	{
		const paciente = await this.pacienteRepository.getById(idPaciente);

		if (!paciente)
			return { success: false, reason: 'NOT_FOUND', message: `El paciente con id ${idPaciente} no fue encontrado` };

		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno || !this.validarTurnoPertenecePaciente(turno, paciente.id))
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };

		const yaEstaCancelado = this.verificarEstadoParaCancelar(turno);

		if (yaEstaCancelado)
		{
			return { success: false, reason: 'CONFLICT', message: `El turno con id ${idTurno} ya fue cancelado` };
		}

		const ahora = new Date();
		const sobreLaHora = turno.verificarCondicionParaCancelar(ahora);

		if (sobreLaHora)
		{
			return {
				success: false,
				reason: 'LATE_CANCELLATION',
				message: `El turno con id ${idTurno} no se puede cancelar con menos de 1 hora de anticipacion`
			};
		}

		turno.actualizarEstado(EstadoTurno.CANCELADO, paciente.usuario, motivo);

		await this.turnoRepository.guardarTurno(turno);

		await this.createAndSaveNotificacion(turno, turno.medico, turno.paciente);

		return { success: true, data: turno };
	}

	async consultarElTurno(idPaciente, idTurno)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno)
		{
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };
		}

		if (turno.estado !== EstadoTurno.DISPONIBLE && !this.validarTurnoPertenecePaciente(turno, idPaciente))
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };

		const paciente = await this.pacienteRepository.getById(idPaciente);

		this.aplicarCobertura(turno, paciente);

		return { success: true, data: turno };
	}

	async obtenerTodos(filtros = {})
	{
		const turnos = await this.turnoRepository.getTurnos(filtros);

		return { success: true, data: turnos };
	}

	async obtenerCriterios()
	{
		const criterios = await this.turnoRepository.getCriterios();

		return { success: true, data: criterios };
	}

	async obtenerPorCriterio({ numeroDePagina = 1, cantidadPorPagina = 10, criterios, pacienteId, sortBy })
	{
		this.validarPaginacion(numeroDePagina, cantidadPorPagina);

		const { turnos, totalTurnos } = await this.turnoRepository.obtenerPorCriterio(
			criterios,
			numeroDePagina,
			cantidadPorPagina,
			sortBy
		);
		const totalPaginas = totalTurnos === 0 ? 0 : Math.ceil(totalTurnos / cantidadPorPagina);
		if (totalTurnos == 0)
		{
			this.throwError(`No se han encontrado turnos para los criterios especificados`, 404);
		}

		const paciente = await this.pacienteRepository.getById(pacienteId);
		turnos.forEach(turno => this.aplicarCobertura(turno, paciente));
		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	async obtenerPorRangoDeFechas({ numeroDePagina = 1, cantidadPorPagina = 10, inicio, fin, pacienteId })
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

		const paciente = await this.pacienteRepository.getById(pacienteId);
		turnos.forEach(turno => this.aplicarCobertura(turno, paciente));

		return {
			turnos,
			numeroDePagina,
			cantidadPorPagina,
			totalPaginas,
			totalTurnos
		};
	}

	async crearTurno(datosTurno)
	{
		this.validarDatosTurno(datosTurno);

		const medico = await this.medicoRepository.getById(datosTurno.medico);
		const sede = await this.sedeRepository.getById(datosTurno.sede);
		const practica = await this.practicaRepository.getById(datosTurno.practica);
		const especialidad = await this.especialidadRepository.getById(datosTurno.especialidad);

		const turno = new Turno({
			medico: medico,
			fechaHora: new Date(datosTurno.fechaHora),
			sede: sede,
			servicio: especialidad || practica
		});

		await this.turnoRepository.guardarTurno(turno);
		return turno;
	}

	async cancelarTurnoMedico(idMedico, idTurno, motivo)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno || !this.validarTurnoPerteneceMedico(turno, idMedico))
		{
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: `El turno con id ${idTurno} no fue encontrado para el medico`
			};
		}
		const yaEstaCancelado = this.verificarEstadoParaCancelar(turno);
		if (yaEstaCancelado)
			return { success: false, reason: 'CONFLICT', message: `El turno con id ${idTurno} ya fue cancelado` };

		const ahora = new Date();
		const sobreLaHora = turno.verificarCondicionParaCancelar(ahora);

		if (sobreLaHora)
			return {
				success: false,
				reason: 'LATE_CANCELLATION',
				message: `El turno con id ${idTurno} no se puede cancelar con menos de 1 hora de anticipacion`
			};

		turno.actualizarEstado(EstadoTurno.CANCELADO, idMedico, motivo);

		await this.turnoRepository.guardarTurno(turno);

		await this.createAndSaveNotificacion(turno, turno.paciente, turno.medico);

		return { success: true, data: turno };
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
		if (practica === undefined && especialidad === undefined)
		{
			this.throwError('Debe especificar una practica o una especialidad.', 400);
		}
	}

	validarTurnoPertenecePaciente(turno, idPaciente)
	{
		return turno.paciente?.id === idPaciente;
	}

	validarTurnoPerteneceMedico(turno, idMedico)
	{
		return turno.medico?.id?.toString() === idMedico.toString();
	}

	throwError(mensaje, codigoError)
	{
		const error = new Error(mensaje);
		error.status = codigoError;
		throw error;
	}

	verificarDisponibilidadTurno(turno)
	{
		return turno.estado === EstadoTurno.DISPONIBLE;
	}

	verificarEstadoParaCancelar(turno)
	{
		return turno.estado === EstadoTurno.CANCELADO;
	}

	async createAndSaveNotificacion(turno, destinatario, remitente)
	{
		const factoryNotificacion = new FactoryNotificacion(new TraductorFacade());
		const notificacion = factoryNotificacion.crearSegunEstadoTurno(turno, destinatario, remitente);
		await this.notificacionRepository.save(notificacion);
	}

	async getTurnosPaciente(pacienteId)
	{
		const paciente = await this.pacienteRepository.getById(pacienteId);

		if (!paciente)
			return { success: false, reason: 'NOT_FOUND', message: `El paciente con id ${pacienteId} no fue encontrado` };

		const data = await this.turnoRepository.obtenerPorPaciente(paciente);

		return { success: true, data };
	}

	async getTurnosMedico(medicoId)
	{
		const medico = await this.medicoRepository.getById(medicoId);

		if (!medico)
			return { success: false, reason: 'NOT_FOUND', message: `El medico con id ${medicoId} no fue encontrado` };

		const data = await this.turnoRepository.obtenerPorMedico(medico);

		return { success: true, data };
	}

	async consultarTurnoMedico(idMedico, idTurno)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno)
		{
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };
		}

		if (turno.medico.id !== idMedico)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };

		return { success: true, data: turno };
	}

	calcularCosto(nivelCobertura, costoBase)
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

	aplicarCobertura(turno, paciente)
	{
		const servicio = turno.practica ?? turno.especialidad;
		const nivelCobertura = paciente.plan.obtenerCobertura(servicio);
		turno.nivelCobertura = nivelCobertura;
		turno.costo = this.calcularCosto(nivelCobertura, turno.costoBase);
	}
}
