import { apiClient } from '@/utils/clients/apiClient';
import { BusquedaTurnosResponse, getTurnoResponse, getTurnosResponse, ReservarTurnoResponse } from '@/utils/types/Turno';

export async function buscarTurnosPorCriterio(
	pacienteId: string,
	criterios: Record<string, string>,
	page: number,
	limit: number,
	sortBy?: string
): Promise<BusquedaTurnosResponse>
{
	const { data } = await apiClient.get(
		`/pacientes/${pacienteId}/turnos/disponibles`,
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
		`/pacientes/${pacienteId}/turnos/disponibles/periodo`,
		{ params: { inicio, fin, page, limit } }
	);
	return data;
}

export async function reservarTurno(
	pacienteId: string,
	turnoId: string
): Promise<ReservarTurnoResponse>
{
	const { data } = await apiClient.post(`/pacientes/${pacienteId}/turnos/${turnoId}`);

	return data;
}

export async function getTurno(
	pacienteId: string,
	turnoId: string
): Promise<getTurnoResponse>
{
	const { data } = await apiClient.get(`/pacientes/${pacienteId}/turnos/${turnoId}`);
	return data;
}

export async function getTurnoMedico(
	medicoId: string,
	turnoId: string
): Promise<getTurnoResponse>
{
	const { data } = await apiClient.get(`/medicos/${medicoId}/turnos/${turnoId}`);
	return data;
}

export async function cancelarTurno(
	pacienteId: string,
	turnoId: string,
	motivo: string
): Promise<void>
{
	await apiClient.delete(`/pacientes/${pacienteId}/turnos/${turnoId}`, { data: { motivo: motivo } });
}

export async function getTurnosDelPaciente(
	pacienteId: string
): Promise<getTurnosResponse>
{
	const { data } = await apiClient.get(`/pacientes/${pacienteId}/turnos`);
	return data;
}

export async function cancelarTurnoMedico(
	medicoId: string,
	turnoId: string,
	motivo: string
): Promise<void>
{
	await apiClient.delete(`/medico/${medicoId}/turnos/${turnoId}`, { data: { motivo: motivo } });
}

export async function getTurnosDelMedico(
	medicoId: string
): Promise<getTurnosResponse>
{
	const { data } = await apiClient.get(`/medicos/${medicoId}/turnos`);
	return data;
}

export interface CriterioOption
{
	_id: string;
	nombre: string;
}
export async function getCriterios(tipo: string, pacienteId: string): Promise<CriterioOption[]>
{
	const { data } = await apiClient.get(`/pacientes/${pacienteId}/turnos/criterios`, {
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

export async function proponerFecha(pacienteId: string, turnoId: string, body: PropuestaPost)
{
	const { data } = await apiClient.post(`/pacientes/${pacienteId}/turnos/${turnoId}/propuestas`, body);

	return data;
}

export async function modificarFecha(pacienteId: string, turnoId: string, propuestaId: string, aceptado: boolean)
{
	const { data } = await apiClient.patch(`/pacientes/${pacienteId}/turnos/${turnoId}/propuestas/${propuestaId}`, {
		aceptado
	});

	return data;
}

export async function eliminarFecha(pacienteId: string, turnoId: string, propuestaId: string)
{
	const { data } = await apiClient.delete(`/pacientes/${pacienteId}/turnos/${turnoId}/propuestas/${propuestaId}`);

	return data;
}

export async function marcarTurnoRealizado(medicoId: string, turnoId: string)
{
	const { data } = await apiClient.patch(`/medicos/${medicoId}/turnos/${turnoId}/realizar`);

	return data;
}
