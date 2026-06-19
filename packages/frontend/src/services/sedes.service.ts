import { Sede } from '@/utils/types/Sede';
import { apiClient } from '@/utils/clients/apiClient';

export async function obtenerSedes(): Promise<Sede[]>
{
	const sedes = await apiClient.get('/sedes');

	return sedes.data.sedes;
}
