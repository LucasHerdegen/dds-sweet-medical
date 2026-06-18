import { ServiceData } from '@/custom-hooks/useServiceForm';
import { apiClient } from '@/utils/clients/apiClient';

export const servicesService = {
	getServices: async (medicoId: string) =>
	{
		const response = await apiClient.get(`/medicos/${medicoId}/services`);
		return response.data;
	},
	addService: async (medicoId: string, data: ServiceData) =>
	{
		const response = await apiClient.post(`/medicos/${medicoId}/services`, data);
		return response.data;
	},
	deleteService: async (medicoId: string, serviceId: string, tipo: 'especialidad' | 'practica') =>
	{
		const response = await apiClient.delete(`/medicos/${medicoId}/services/${serviceId}?tipo=${tipo}`);
		return response.data;
	}
};
