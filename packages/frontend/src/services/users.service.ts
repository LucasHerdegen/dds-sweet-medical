import { apiClient } from '@/utils/clients/apiClient';

export const usersService = {
	login: async (data: Record<string, unknown>) =>
	{
		const response = await apiClient.post('/usuarios/login', data);
		return response.data;
	}
};
