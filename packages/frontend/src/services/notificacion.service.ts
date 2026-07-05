import { apiClient } from '@/utils/clients/apiClient';
import { MarkAsReadResponse, NotificacionResponse } from '../utils/types/notificacion';

export async function getNotifications(
	leida?: boolean,
	page: number = 1,
	limit: number = 10,
	sort: string = 'desc',
	search: string = ''
): Promise<NotificacionResponse>
{
	const { data } = await apiClient.get('/usuarios/me/notificaciones', {
		params: { leida, page, limit, sort, search }
	});
	return data;
}

export async function markNotificationAsRead(
	notificacionId: string
): Promise<MarkAsReadResponse>
{
	const { data } = await apiClient.patch(`/notificaciones/${notificacionId}`);
	return data;
}

export async function markAllNotificationsAsRead(): Promise<{ success: boolean; }>
{
	const { data } = await apiClient.patch('/usuarios/me/notificaciones');
	return data;
}
