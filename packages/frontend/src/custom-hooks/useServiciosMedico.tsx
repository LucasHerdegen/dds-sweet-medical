import { useUser } from '@/custom-hooks/useUser';
import { mockMedicoData } from '@/mock/medicoMockData';
import { apiClient } from '@/utils/apiClient';
import { Medico } from '@/utils/Medico';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { ServiceData } from './useServiceForm';

interface ApiResponse
{
	success: boolean;
	reason?: string;
	data?: Medico;
}

export const useServiciosMedico = () =>
{
	const { user, isLoaded } = useUser();
	const [medico, setMedico] = useState<Medico | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const router = useRouter();

	const fetchMedico = useCallback(async () =>
	{
		if (!user.logged || !user.id) return;

		setLoading(true);
		setError(null);

		try
		{
			if (user.username === 'simulacion123')
			{
				setTimeout(() =>
				{
					setMedico(mockMedicoData);
					setLoading(false);
				}, 500);

				return;
			}

			const response = await apiClient.get<ApiResponse>(`/medicos/${user.id}`);
			if (!response.data.success)
			{
				setError(response.data.reason || 'Error al obtener datos del médico');
				return;
			}
			setMedico(response.data.data || null);
		} catch (err: unknown)
		{
			console.error(err);
			const reason = (err as { response?: { data?: { reason?: string; }; }; })?.response?.data?.reason;
			setError(reason ? `Error: ${reason}` : 'Error de red al cargar servicios');
		} finally
		{
			if (user.username !== 'simulacion123')
			{
				setLoading(false);
			}
		}
	}, [user.id, user.logged, user.username]);

	useEffect(() =>
	{
		if (isLoaded)
		{
			if (!user.logged)
			{
				setLoading(false);
				return;
			}
			fetchMedico();
		}
	}, [isLoaded, user.logged, fetchMedico]);

	useEffect(() =>
	{
		if (isLoaded && !user.logged)
			router.push('/login');
	}, [isLoaded, user.logged, router]);

	const addService = async (data: ServiceData) =>
	{
		if (user.username === 'simulacion123')
		{
			return new Promise<{ success: boolean; reason?: string; }>(resolve =>
			{
				setTimeout(() =>
				{
					console.log('Mock addService', data);
					resolve({ success: true });
				}, 500);
			});
		}

		try
		{
			await apiClient.post(`/medicos/${user.id}/services`, data);
			await fetchMedico();
			return { success: true };
		} catch (err)
		{
			console.error(err);
			const reason = (err as { response?: { data?: { reason?: string; }; }; })?.response?.data?.reason;
			return { success: false, reason: reason || 'Error al crear servicio' };
		}
	};

	const deleteService = async (serviceId: string, tipo: 'especialidad' | 'practica') =>
	{
		if (user.username === 'simulacion123')
		{
			return new Promise<{ success: boolean; reason?: string; }>(resolve =>
			{
				setTimeout(() =>
				{
					console.log('Mock deleteService', serviceId, tipo);
					resolve({ success: true });
				}, 500);
			});
		}

		try
		{
			await apiClient.delete(`/medicos/${user.id}/services/${serviceId}?tipo=${tipo}`);
			await fetchMedico();
			return { success: true };
		} catch (err: unknown)
		{
			console.error(err);
			const reason = (err as { response?: { data?: { reason?: string; }; }; })?.response?.data?.reason;
			return { success: false, reason: reason || 'Error al eliminar servicio' };
		}
	};

	return {
		medico,
		loading,
		error,
		isUserLoaded: isLoaded,
		userLogged: user.logged,
		fetchMedico,
		addService,
		deleteService
	};
};
