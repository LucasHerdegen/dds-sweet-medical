import { apiClient } from '@/utils/clients/apiClient';
import { Medico } from '@/utils/types/Medico';

export interface MedicoApiResponse
{
	success: boolean;
	reason?: string;
	data?: Medico;
}

export const medicosService = {
	register: async (data: Record<string, unknown>) =>
	{
		const response = await apiClient.post('/medicos/register', data);
		return response.data;
	},
	getById: async (id: string) =>
	{
		const response = await apiClient.get<MedicoApiResponse>(`/medicos/${id}`);
		return response.data;
	}
};
