import { Servicio } from '@/clients/servicios';
import { Sede } from './Sede';

export type DiaSemana = 'lunes' | 'martes' | 'miercoles' | 'jueves' | 'viernes' | 'sabado' | 'domingo';

export interface DisponibilidadHoraria
{
	id: string;
	dia: DiaSemana;
	horaDesde: string;
	horaHasta: string;
	sede: Sede;
	servicio: Servicio;
}
