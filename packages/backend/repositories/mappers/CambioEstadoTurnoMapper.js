import { CambioEstadoTurno } from '../../models/turnos/CambioEstadoTurno.js';

export class CambioEstadoTurnoMapper
{
	static toDomain = turno => documentHistorial =>
	{
		return new CambioEstadoTurno({
			fechaHoraIngreso: documentHistorial.fechaHoraIngreso,
			estado: documentHistorial.estado,
			turno: turno,
			usuario: documentHistorial.usuario || null,
			motivo: documentHistorial.motivo || ''
		});
	};

	/**
	 * @param {CambioEstadoTurno} estadoTurno
	 */
	static toPersist(estadoTurno)
	{
		return {
			fechaHoraIngreso: estadoTurno.fechaHoraIngreso,
			estado: estadoTurno.estado,
			usuario: estadoTurno.usuario?.id || estadoTurno.usuario,
			motivo: estadoTurno.motivo
		};
	}
}
