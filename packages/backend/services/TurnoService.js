import { Plan } from '../models/coberturas/Plan.js';
import { EstadoTurno } from '../models/turnos/EstadoTurno.js';
import { PropuestaFechaTurno } from '../models/turnos/PropuestaFechaTurno.js';
import { Paciente } from '../models/usuarios/Paciente.js';
import { PacienteRepository } from '../repositories/PacienteRepository.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';

export class TurnoService
{
	constructor({ turnoRepository = new TurnoRepository(), pacienteRepository = new PacienteRepository() } = {})
	{
		this.turnoRepository = turnoRepository;
		this.pacienteRepository = pacienteRepository;
		// this.usuarioRepository = new UsuarioRepository();
	}

	crearCambioFecha = async (turnoId, datosCambio) =>
	{
		const turno = await this.turnoRepository.getTurno(turnoId);

		if (!turno)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		const proupuestoPor = this.usuarioRepository.getUser(datosCambio.usuario);

		if (!proupuestoPor)
			return {
				success: false,
				reason: 'NOT_FOUND',
				message: `El usuario con id ${datosCambio.usuario} no fue encontrado.`
			};

		const confirmador = proupuestoPor == turno.medico.usuario ? turno.paciente.usuario : turno.medico.usuario;

		const cambioFecha = new PropuestaFechaTurno(datosCambio.fechaPropuesta, proupuestoPor, confirmador);

		turno.proponerFechaModificacion(cambioFecha);

		const data = this.turnoRepository.save(turno);

		return { success: true, data };
	};

	modificarCambioFecha = async (turnoId, propuestaId, datosCambio) =>
	{
		const turno = await this.turnoRepository.getTurno(turnoId);

		if (!turno)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		req.body.aceptado ? turno.aceptarFechaModificacion(propuestaId) : turno.rechazarFechaModificacion(propuestaId);

		const data = this.turnoRepository.save(turno);

		return { success: true, data };
	};

	eliminarPropuestaFecha = async (turnoId, propuestaId) =>
	{
		const turno = await this.turnoRepository.getTurno(turnoId);

		if (!turno)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado.` };

		turno.eliminarPropuestaModificacion(propuestaId);

		const data = this.turnoRepository.save(turno);

		return { success: true, data };
	};

	async reservar(idTurno, idPaciente)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };

		const paciente = await this.pacienteRepository.obtenerPaciente(idPaciente);

		if (!paciente)
			return { success: false, reason: 'NOT_FOUND', message: `El paciente con id ${idPaciente} no fue encontrado` };

		return this.guardarReserva(turno, paciente);
	}

	guardarReserva(turno, paciente)
	{
		const estaDisponible = this.verificarDisponibilidadTurno(turno);
		if (!estaDisponible)
		{
			return { success: false, reason: 'CONFLICT', message: `El turno con id ${turno.id} ya fue reservado` };
		}

		turno.costo = paciente.plan.calcularCostoFinal(turno);

		turno.actualizarEstado(EstadoTurno.RESERVADO, paciente.id, 'Reserva confirmada');

		this.turnoRepository.save(turno);

		return { success: true, data: turno };
	}

	async cancelar(idTurno, idPaciente, motivo)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno)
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

		turno.actualizarEstado(EstadoTurno.CANCELADO, idPaciente, motivo);

		this.turnoRepository.save(turno);

		return { success: true, data: turno };
	}

	async consultar(idTurno)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		if (!turno)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${idTurno} no fue encontrado` };

		return { success: true, data: turno.historialEstados };
	}

	async obtenerTodos(filtros = {})
	{
		const turnos = await this.turnoRepository.getTurnos(filtros);

		return { success: true, data: turnos }
	}

	verificarDisponibilidadTurno(turno)
	{
		return turno.estado === EstadoTurno.DISPONIBLE;
	}

	verificarEstadoParaCancelar(turno)
	{
		return turno.estado === EstadoTurno.CANCELADO;
	}
}
