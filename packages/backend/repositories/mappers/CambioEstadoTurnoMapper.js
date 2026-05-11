import { CambioEstadoTurno } from '../../models/turnos/CambioEstadoTurno.js';

export class CambioEstadoTurnoMapper
{
	static toDomain(documentHistorial, turno)
	{
		const cambioEstado = new CambioEstadoTurno(documentHistorial);
		cambioEstado.turno = turno;

		return cambioEstado;
	}
	/**
	 * @param {CambioEstadoTurno} estadoTurno
	 */
	static toPersist(estadoTurno)
	{
		return {
			fechaHoraIngreso: estadoTurno.fechaHoraIngreso,
			estado: estadoTurno.estado,
			turno: estadoTurno.turno.id,
			usuario: estadoTurno.usuario.id,
			motivo: estadoTurno.motivo
		};
	}
}
