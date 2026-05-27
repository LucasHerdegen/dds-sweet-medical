import { BusquedaTurnosResponse } from '@/types/turno';
import axiosClient from './axiosClient';

export async function buscarTurnosPorCriterio(
	pacienteId: string,
	criterio: string,
	page: number,
	limit: number
): Promise<BusquedaTurnosResponse>
{
	const { data } = await axiosClient.get(
		`/pacientes/${pacienteId}/turnos/disponibles`,
		{ params: { criterio, page, limit } }
	);

	return data;
}

export async function buscarTurnosPorPeriodo(
	pacienteId: string,
	inicio: string,
	fin: string,
	page: number,
	limit: number
): Promise<BusquedaTurnosResponse>
{
	const { data } = await axiosClient.get(
		`/pacientes/${pacienteId}/turnos/disponibles/periodo`,
		{ params: { inicio, fin, page, limit } }
	);
	return data;
}
