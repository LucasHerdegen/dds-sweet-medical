import { DisponibilidadHoraria } from '../../models/turnos/DisponibilidadHoraria.js';
import { EspecialidadMapper } from './EspecialidadMapper.js';
import { PracticaMapper } from './PracticaMapper.js';
import { SedeMapper } from './SedeMapper.js';

export class DisponibilidadHorariaMapper
{
	static toDomain(disponibilidad)
	{
		const domainDisponibildad = new DisponibilidadHoraria(
			{
				diaSemana: disponibilidad.diaSemana,
				horaDesde: disponibilidad.horaDesde,
				horaHasta: disponibilidad.horaHasta,
				sede: SedeMapper.toDomain(disponibilidad.sede)
			}
		);
		domainDisponibildad.id = disponibilidad._id?.toString() || disponibilidad.id;
		domainDisponibildad.usado = disponibilidad.usado;

		if (disponibilidad.practica != undefined)
			domainDisponibildad.practica = PracticaMapper.toDomain(disponibilidad.practica);
		if (disponibilidad.especialidad != undefined)
			domainDisponibildad.especialidad = EspecialidadMapper.toDomain(disponibilidad.especialidad);

		return domainDisponibildad;
	}

	static toPersist(disponibilidad)
	{
		return ({
			_id: disponibilidad.id,
			diaSemana: disponibilidad.diaSemana,
			horaDesde: disponibilidad.horaDesde,
			horaHasta: disponibilidad.horaHasta,
			especialidad: disponibilidad.especialidad?.id,
			practica: disponibilidad.practica?.id,
			usado: disponibilidad.usado,
			sede: disponibilidad.sede.id
		});
	}
}
