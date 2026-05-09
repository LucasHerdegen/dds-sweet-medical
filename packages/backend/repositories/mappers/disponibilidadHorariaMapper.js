import { DisponibilidadHoraria } from '../../models/turnos/DisponibilidadHoraria.js';
import { SedeMapper } from './SedeMapper.js';

export class DisponibilidadHorariaMapper
{
	static toDomain(disponibilidad)
	{
		const domainDisponibildad = new DisponibilidadHoraria(
			disponibilidad.diaSemana,
			disponibilidad.horaDesde,
			disponibilidad.horaHasta,
			SedeMapper.toDomain(disponibilidad.sede)
		);
		domainDisponibildad.id = disponibilidad._id.toString();
		domainDisponibildad.usado = disponibilidad.usado;

		return domainDisponibildad;
	}

	static toPersist(disponibilidad)
	{
		return ({
			diaSemana: disponibilidad.diaSemana,
			horaDesde: disponibilidad.horaDesde,
			horaHasta: disponibilidad.horaHasta,
			usado: disponibilidad.usado,
			sede: disponibilidad.sede.id
		});
	}
}
