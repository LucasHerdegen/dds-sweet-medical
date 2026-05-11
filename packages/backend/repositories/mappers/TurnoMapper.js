import { Turno } from '../../models/turnos/Turno.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { CambioEstadoTurnoMapper } from './CambioEstadoTurnoMapper.js';
import { MedicoMapper } from './MedicoMapper.js';
import { SedeMapper } from './SedeMapper.js';

export class TurnoMapper
{
	static toDomain = documentTurno =>
	{
		const turno = new Turno({
			medico: MedicoMapper.toDomain(documentTurno.medico),
			fechaHora: new Date(documentTurno.fechaHora),
			sede: SedeMapper.toDomain(documentTurno.sede)
		});
		// TODO: Falta realizar los toDomain de ciertos atributos como especialidad y practica
		turno.id = documentTurno._id;
		turno.especialidad = documentTurno.especialidad;
		turno.practica = documentTurno.practica;
		turno.costo = documentTurno.costo;
		turno.paciente = documentTurno.paciente;
		turno.estado = documentTurno.estado;
		turno.historialEstados = documentTurno.historialEstados.map(cet => CambioEstadoTurnoMapper.toDomain(cet, turno));

		return turno;
	};

	/**
	 * @param { Turno } turno
	 * @returns
	 */
	static toPersist = turno =>
	{
		return {
			_id: turno.id,
			medico: turno.medico.id,
			especialidad: turno.especialidad.id,
			practica: turno.practica.id,
			costo: turno.costo,
			paciente: turno.paciente.id,
			estado: turno.estado,
			historialEstados: turno.historialEstados.map(cet => CambioEstadoTurnoMapper.toPersist(cet))
		};
	};
}
