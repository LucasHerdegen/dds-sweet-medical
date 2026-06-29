'use client';
import { AppError } from '@/errors/base.errors';
import { SolapamientoError } from '@/errors/solapamiento.errors';
import { apiClient } from '@/utils/clients/apiClient';
import { DisponibilidadHoraria } from '@/utils/types/DisponibilidadHoraria';
import { toRequestDisponibilidad } from '@/utils/types/RequestDisponibilidadHoraria';

export async function obtenerDisponibilidades(medicoId: string | undefined): Promise<DisponibilidadHoraria[]>
{
	const request = await apiClient.get(`/medicos/${medicoId}/disponibilidades`);
	return request.data.disponibilidades;
}

export async function definirDisponibilidad(
	medicoId: string | undefined,
	disponibildiadHoraria: DisponibilidadHoraria
): Promise<DisponibilidadHoraria[]>
{
	try {
		const request = await apiClient.post(
			`/medicos/${medicoId}/disponibilidades`,
			toRequestDisponibilidad(disponibildiadHoraria)
		);
		return request.data.disponibilidades;
	} catch (error: any) {
		if (error.response?.status === 409) {
			throw new SolapamientoError(409, 'CONFLICT', error.response.data?.message || 'Ya existe una disponibilidad en este horario');
		}
		throw error;
	}
}

export async function modificarDisponibilidad(
	medicoId: string | undefined,
	disponibildiadHoraria: DisponibilidadHoraria
): Promise<DisponibilidadHoraria[]>
{
	try {
		const request = await apiClient.patch(
			`/medicos/${medicoId}/disponibilidades/${disponibildiadHoraria.id}`,
			toRequestDisponibilidad(disponibildiadHoraria)
		);
		return request.data.disponibilidades;
	} catch (error: any) {
		if (error.response?.status === 409) {
			throw new SolapamientoError(409, 'CONFLICT', error.response.data?.message || 'Ya existe una disponibilidad en este horario');
		}
		throw error;
	}
}

export async function eliminarDisponibilidad(
	medicoId: string | undefined,
	disponibildiadHoraria: DisponibilidadHoraria
): Promise<DisponibilidadHoraria[]>
{
	const request = await apiClient.delete(
		`/medicos/${medicoId}/disponibilidades/${disponibildiadHoraria.id}`
	);

	return request.data.disponibilidades;
}
