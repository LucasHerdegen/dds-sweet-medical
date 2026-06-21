import { apiClient } from '@/utils/clients/apiClient';

export interface PlanOption
{
	id: string;
	nombre: string;
}

export interface ObraSocialOption
{
	id: string;
	nombre: string;
	planes: PlanOption[];
}

export const obrasSocialesService = {
	getAll: async (): Promise<ObraSocialOption[]> =>
	{
		const response = await apiClient.get('/obras-sociales');
		return response.data.data;
	}
};
