'use client';
import { AppError } from '@/errors/base.errors';
import { Sede } from './sedes';
import { Servicio } from './servicios';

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
let id = 0;
let disponibilidadesMock: DisponibilidadHoraria[] = [];
const timeoutMock: number = 2000;

export async function obtenerDisponibilidades(): Promise<DisponibilidadHoraria[]>
{
	return new Promise(resolve => setTimeout(() => resolve(disponibilidadesMock), timeoutMock));
}

export async function definirDisponibilidad(disponibildiadHoraria: DisponibilidadHoraria): Promise<DisponibilidadHoraria[]>
{
	return new Promise(resolve =>
		setTimeout(() =>
		{
			disponibildiadHoraria.id = (id++).toString();
			disponibilidadesMock.push(disponibildiadHoraria);

			resolve([...disponibilidadesMock]);
		}, timeoutMock)
	);
}

export async function modificarDisponibilidad(disponibildiadHoraria: DisponibilidadHoraria): Promise<DisponibilidadHoraria[]>
{
	return new Promise(resolve =>
		setTimeout(() =>
		{
			if (!disponibilidadesMock.some(disponibilidad => disponibilidad.id == disponibildiadHoraria.id))
				throw new AppError(404, 'NOT_FOUD', 'No se encontro la disponibilidad con ID ' + disponibildiadHoraria.id);

			disponibilidadesMock = disponibilidadesMock.map(disponibilidad =>
				disponibilidad.id == disponibildiadHoraria.id ? disponibildiadHoraria : disponibilidad
			);

			resolve(disponibilidadesMock);
		}, timeoutMock)
	);
}

export async function eliminarDisponibilidad(disponibildiadHoraria: DisponibilidadHoraria): Promise<DisponibilidadHoraria[]>
{
	return new Promise(resolve =>
		setTimeout(() =>
		{
			if (!disponibilidadesMock.some(disponibilidad => disponibilidad.id == disponibildiadHoraria.id))
				throw new AppError(404, 'NOT_FOUD', 'No se encontro la disponibilidad con ID ' + disponibildiadHoraria.id);

			disponibilidadesMock = disponibilidadesMock.filter(disponibilidad =>
				disponibilidad.id != disponibildiadHoraria.id
			);

			resolve(disponibilidadesMock);
		}, timeoutMock)
	);
}
