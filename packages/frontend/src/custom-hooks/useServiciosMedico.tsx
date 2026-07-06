import { useUser } from '@/custom-hooks/useUser';
import { mockMedicoData } from '@/mock/medicoMockData';
import { medicosService } from '@/services/medicos.service';
import { servicesService } from '@/services/services.service';
import { Medico } from '@/utils/types/Medico';
import { useCallback, useEffect, useState } from 'react';
import { ServiceData } from './useServiceForm';

export const useServiciosMedico = () =>
{
	const { user, isLoaded } = useUser();
	const [medico, setMedico] = useState<Medico | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	const fetchMedico = useCallback(async () =>
	{
		if (!user.logged || !user.rolId) return;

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

			const responseData = await medicosService.getById(user.rolId);
			if (!responseData.success)
			{
				setError(responseData.reason || 'Error al obtener datos del médico');
				return;
			}
			setMedico(responseData.data || null);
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
	}, [user.rolId, user.logged, user.username]);

	useEffect(() =>
	{
		if (isLoaded)
		{
			if (!user.logged)
			{
				// eslint-disable-next-line react-hooks/set-state-in-effect
				setLoading(false);
				return;
			}
			fetchMedico();
		}
	}, [isLoaded, user.logged, fetchMedico]);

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
			await servicesService.addService(data);
			await fetchMedico();
			return { success: true };
		} catch (err)
		{
			console.error(err);
			let reason = (err as { response?: { data?: { reason?: string; }; }; })?.response?.data?.reason;
			if (reason === 'CONFLICT')
			{
				reason = 'Ya tienes un servicio registrado con este nombre o código.';
			}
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
			await servicesService.deleteService(serviceId, tipo);
			await fetchMedico();
			return { success: true };
		} catch (err: unknown)
		{
			console.error(err);
			let reason = (err as { response?: { data?: { reason?: string; }; }; })?.response?.data?.reason;
			if (reason === 'CONFLICT')
			{
				reason = 'No se puede eliminar el servicio porque ya está en uso (ej. turnos asociados).';
			}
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
