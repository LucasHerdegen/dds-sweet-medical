import { BusquedaTurnosResponse, ReservarTurnoResponse } from '@/app/types/Turno';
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

export async function reservarTurno(
	pacienteId: string,
	turnoId: string,
): Promise<ReservarTurnoResponse>
{
	const random = Math.random();

	if (random < 0.5)
		return Promise.resolve({success: true, data: null});
	else 
		return Promise.resolve({success: false, data: null});
}
