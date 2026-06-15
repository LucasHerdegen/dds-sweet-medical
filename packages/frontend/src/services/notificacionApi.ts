import axiosClient from '../../services/axiosClient';
import { MarkAsReadResponse, NotificacionResponse } from '../../utils/notificacion';

export async function getNotifications(
	userId: string,
	leida?: boolean,
	page: number = 1,
	limit: number = 10,
	sort: string = 'desc'
): Promise<NotificacionResponse>
{
	const { data } = await axiosClient.get(`/usuarios/${userId}/notificaciones`, {
		params: { leida, page, limit, sort }
	});
	return data;
}

export async function markNotificationAsRead(
	notificacionId: string
): Promise<MarkAsReadResponse>
{
	const { data } = await axiosClient.patch(`/notificaciones/${notificacionId}`);
	return data;
}

export async function markAllNotificationsAsRead(
	userId: string
): Promise<{ success: boolean; }>
{
	const { data } = await axiosClient.patch(`/usuarios/${userId}/notificaciones`);
	return data;
}
