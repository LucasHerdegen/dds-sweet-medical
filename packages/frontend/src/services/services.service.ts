import { ServiceData } from '@/custom-hooks/useServiceForm';
import { apiClient } from '@/utils/clients/apiClient';

export const servicesService = {
	getServices: async () =>
	{
		const response = await apiClient.get(`/medicos/me/services`);
		return response.data;
	},
	addService: async (data: ServiceData) =>
	{
		const response = await apiClient.post(`/medicos/me/services`, data);
		return response.data;
	},
	deleteService: async (serviceId: string, tipo: 'especialidad' | 'practica') =>
	{
		const response = await apiClient.delete(`/medicos/me/services/${serviceId}?tipo=${tipo}`);
		return response.data;
	}
};
