import { apiClient } from '@/utils/clients/apiClient';

export const pacientesService = {
	register: async (data: Record<string, unknown>) =>
	{
		const response = await apiClient.post('/pacientes/registro', data);
		return response.data;
	}
};
