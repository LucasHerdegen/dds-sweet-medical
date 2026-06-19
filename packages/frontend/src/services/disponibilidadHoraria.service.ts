'use client';
import { AppError } from '@/errors/base.errors';
import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { apiClient } from '@/utils/clients/apiClient';

let id = 0;
let disponibilidadesMock: DisponibilidadHoraria[] = [];
const timeoutMock: number = 2000;

export async function obtenerDisponibilidades(medicoId : string): Promise<DisponibilidadHoraria[]>
{
	const request = await apiClient.get(`/medicos/${medicoId}/disponibilidades`)

	return request.data.disponibilidades; 
}

export async function definirDisponibilidad(medicoId: string, disponibildiadHoraria: DisponibilidadHoraria): Promise<DisponibilidadHoraria[]>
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

export async function modificarDisponibilidad(medicoId: string, disponibildiadHoraria: DisponibilidadHoraria): Promise<DisponibilidadHoraria[]>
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

export async function eliminarDisponibilidad(medicoId : string, disponibildiadHoraria: DisponibilidadHoraria): Promise<DisponibilidadHoraria[]>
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
