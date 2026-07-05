import { DiaSemana, DisponibilidadHoraria } from './DisponibilidadHoraria';
import { RequestServicio, toRequestServicio } from './RequestServicio';

export interface RequestDisponibildiadHoraria
{
	dia: DiaSemana;
	desde: string;
	hasta: string;
	servicio: RequestServicio;
	sede: string;
}

export function toRequestDisponibilidad(disponibilidad: DisponibilidadHoraria): RequestDisponibildiadHoraria
{
	return {
		dia: disponibilidad.dia,
		desde: disponibilidad.horaDesde,
		hasta: disponibilidad.horaHasta,
		servicio: toRequestServicio(disponibilidad.servicio),
		sede: disponibilidad.sede.id
	};
}
