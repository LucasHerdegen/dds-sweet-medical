import { CambioFechaTurno } from '../models/turnos/CambioFechaTurno.js';
import { TurnoRepository } from '../repositories/TurnoRepository.js';

export class TurnoService
{
	constructor()
	{
		this.turnoRepository = new TurnoRepository();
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
}
