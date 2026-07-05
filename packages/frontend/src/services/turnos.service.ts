import { apiClient } from '@/utils/clients/apiClient';
import { BusquedaTurnosResponse, getTurnoResponse, getTurnosResponse, ReservarTurnoResponse } from '@/utils/types/Turno';

export async function buscarTurnosPorCriterio(
	pacienteId: string,
	criterios: Record<string, string | string[]>,
	page: number,
	limit: number,
	sortBy?: string
): Promise<BusquedaTurnosResponse>
{
	const { data } = await apiClient.get(
		`/pacientes/me/turnos/disponibles`,
		{ params: { ...criterios, page, limit, sortBy } }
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
	const { data } = await apiClient.get(
		`/pacientes/me/turnos/disponibles/periodo`,
		{ params: { inicio, fin, page, limit } }
	);
	return data;
}

export async function reservarTurno(
	pacienteId: string,
	turnoId: string
): Promise<ReservarTurnoResponse>
{
	const { data } = await apiClient.post(`/pacientes/me/turnos/${turnoId}`);

	return data;
}

export async function getTurno(
	turnoId: string
): Promise<getTurnoResponse>
{
	const { data } = await apiClient.get(`/pacientes/me/turnos/${turnoId}`);
	return data;
}

export async function getTurnoMedico(
	turnoId: string
): Promise<getTurnoResponse>
{
	const { data } = await apiClient.get(`/medicos/me/turnos/${turnoId}`);
	return data;
}

export async function cancelarTurno(
	turnoId: string,
	motivo: string
): Promise<void>
{
	await apiClient.delete(`/pacientes/me/turnos/${turnoId}`, { data: { motivo: motivo } });
}

export async function getTurnosDelPaciente(): Promise<getTurnosResponse>
{
	const { data } = await apiClient.get(`/pacientes/me/turnos`);
	return data;
}

export async function cancelarTurnoMedico(
	turnoId: string,
	motivo: string
): Promise<void>
{
	await apiClient.patch(`/medicos/me/turnos/${turnoId}/cancelar`, { motivo: motivo });
}

export async function getTurnosDelMedico(): Promise<getTurnosResponse>
{
	const { data } = await apiClient.get(`/medicos/me/turnos`);
	return data;
}

export interface CriterioOption
{
	_id: string;
	nombre: string;
}
export async function getCriterios(tipo: string, pacienteId: string): Promise<CriterioOption[]>
{
	const { data } = await apiClient.get(`/pacientes/me/turnos/criterios`, {
		params: { tipo }
	});

	const listasBackend = data?.data?.data || {};

	const propertyMap: Record<string, string[]> = {
		'medico': ['medicos'],
		'sede': ['sedes'],
		'especialidad': ['especialidades', 'practicas']
	};

	const propertiesToExtract = propertyMap[tipo] || [];

	return propertiesToExtract.flatMap(prop => listasBackend[prop] || []);
}

interface PropuestaPost
{
	fechaPropuesta: string;
	usuario?: string;
}

export async function proponerFecha(turnoId: string, body: PropuestaPost)
{
	const { data } = await apiClient.post(`/pacientes/me/turnos/${turnoId}/propuestas`, body);

	return data;
}

export async function modificarFecha(turnoId: string, propuestaId: string, aceptado: boolean)
{
	const { data } = await apiClient.patch(`/pacientes/me/turnos/${turnoId}/propuestas/${propuestaId}`, {
		aceptado
	});

	return data;
}

export async function eliminarFecha(turnoId: string, propuestaId: string)
{
	const { data } = await apiClient.delete(`/pacientes/me/turnos/${turnoId}/propuestas/${propuestaId}`);

	return data;
}

export async function actualizarTurno(turnoId: string, estado: string)
{
	const { data } = await apiClient.patch(`/medicos/me/turnos/${turnoId}`, { estado });

	return data;
}
