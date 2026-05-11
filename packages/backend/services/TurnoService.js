import { Plan } from '../models/coberturas/Plan.js';
import { PropuestaFechaTurno } from '../models/turnos/PropuestaFechaTurno.js';
import { EstadoTurno } from '../models/turnos/EstadoTurno.js';
import { Paciente } from '../models/usuarios/Paciente.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { PacienteServices } from './PacienteServices.js';

export class TurnoService
{
	constructor({ turnoRepository = new TurnoRepository() } = {}, { pacienteService = new PacienteServices() } = {})
	{
		this.turnoRepository = new TurnoRepository();
		this.pacienteService = new PacienteServices();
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
		const paciente = await this.pacienteService.obtenerPaciente(idPaciente);

		this.guardarReserva(turno, paciente);
	}

	guardarReserva(turno, paciente)
	{
		this.verificarDisponibilidadTurno(turno);
		const plan = paciente.plan;
		const costo = plan.calcularCostoFinal(turno);

		turno.costo = costo;
		turno.paciente = paciente;

		turno.actualizarEstado(EstadoTurno.RESERVADO, paciente.id, 'Reserva confirmada');

		this.turnoRepository.save(turno);
	}

	async cancelar(idTurno, idPaciente, motivo)
	{
		const turno = await this.turnoRepository.getTurno(idTurno);

		this.verificarEstadoParaCancelar(turno);
		const ahora = new Date();
		turno.verificarCondicionParaCancelar(ahora);

		turno.actualizarEstado(EstadoTurno.CANCELADO, idPaciente, motivo);

		this.turnoRepository.guardar(turno);
	}

	async consultar(turnoId)
	{
		const turno = await this.turnoRepository.getTurno(turnoId);

		return turno.historailEstados;
	}

	verificarDisponibilidadTurno(turno)
	{
		if (turno.estado !== EstadoTurno.DISPONIBLE)
		{
			throw Error('Turno no disponible ');
		}
	}

	verificarEstadoParaCancelar(turno)
	{
		if (turno.estado == EstadoTurno.CANCELADO)
		{
			throw Error('El turno ya esta cancelado');
		}
	}
}
