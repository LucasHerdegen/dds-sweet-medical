import { CambioFechaTurno } from '../models/turnos/CambioFechaTurno.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';
import { PacienteServices } from './PacienteServices.js';

export class TurnoService
{
	constructor()
	{
		this.turnoRepository = new TurnoRepository();
		this.pacienteService = new PacienteServices();
		// this.usuarioRepository = new UsuarioRepository();
	}

	crearCambioFecha = async (turnoId, datosCambio) =>
	{
		const turno = await this.turnoRepository.getTurno(turnoId);

		const proupuestoPor = this.usuarioRepository.getUser(usuarioId);

		const confirmador = proupuestoPor == turno.medico.usuario ? turno.paciente.usuario : turno.medico.usuario;

		if (!turno)
			return { success: false, reason: 'NOT_FOUND', message: `El turno con id ${turnoId} no fue encontrado` };

		cambioFecha = new CambioFechaTurno(this, datosCambio.fechaPropuesta, proupuestoPor, confirmador);

		turno.proponerFechaModificacion(cambioFecha);

		this.turnoRepository.save(turno);
	};

	async reservar(idTurno, idPaciente)
	{
		const turno = await this.turnoRepository.obtenerTurno(idTurno);
		const paciente = await this.pacienteService.obtenerPaciente(idPaciente);

		this.guardarReserva(turno, paciente);
	}

	guardarReserva(turno, paciente)
	{
		this.verificarDisponibilidadTurno(turno);
		const plan = this.pacienteService.obtenerPlan(paciente);
		const costo = plan.calcularCostoFinal(turno);

		turno.setCosto(costo);
		turno.setPaciente(paciente.id);

		const turnoActualizado = turno.actualizarEstado(RESERVADO, paciente.id, 'Reserva confirmada');

		this.turnoRepository.guardar(turnoActualizado);
	}

	async cancelar(idTurno, idPaciente, motivo)
	{
		const turno = await this.turnoRepository.obtenerTurno(idTurno);

		this.verificarEstadoParaCancelar(turno);
		const ahora = new Date();
		turno.verificarCondicionParaCancelar(ahora);

		const turnoCancelado = turno.actualizarEstado(CANCELADO, idPaciente, motivo);

		this.turnoRepository.guardar(turnoCancelado);
	}

	verificarDisponibilidadTurno(turno)
	{
		if (turno.estado !== DISPONIBLE)
		{
			throw Error('Turno no disponible ');
		}
	}

	verificarEstadoParaCancelar(turno)
	{
		if (turno.estado == CANCELADO)
		{
			throw Error('El turno ya esta cancelado');
		}
	}
}
