import { describe, expect, jest, test } from '@jest/globals';
import { NotificacionService } from '../../services/NotificacionService.js';

const idDestinatario = '650f1a2b3c4d5e6f7a8b9c01';
const idRemitente = '650f1a2b3c4d5e6f7a8b9c10';
const idNotificacionUno = '6646a7c3b2d1e5f8a9c01122';
const idNotificacionDos = '6646a7e5b2d1e5f8a9c03344';

describe('Capa de Service: Notificacion', () =>
{
	describe('getUnreadNotifications', () =>
	{
		test('Debe devolver notificaciones no leidas con paginacion correcta', async () =>
		{
			const mockNotificacionesMedicas = [
				{
					_id: idNotificacionUno,
					destinatario: idDestinatario,
					remitente: idRemitente,
					mensaje:
						'Su turno para la especialidad de Cardiologia en la sede San Miguel ha sido confirmado para el 24/05/2026 a las 09:00 hs.',
					leida: false,
					createdAt: new Date('2026-05-16T14:30:00.000Z'),
					fechaHoraLeida: null
				},
				{
					_id: idNotificacionDos,
					destinatario: idDestinatario,
					remitente: idRemitente,
					mensaje: 'Recordatorio: Consulta para kinesiologia.',
					leida: false,
					createdAt: new Date('2026-05-17T08:00:00.000Z'),
					fechaHoraLeida: null
				}
			];

			const mockRepo = {
				getUnreadByUserId: jest.fn().mockResolvedValue({
					notificaciones: mockNotificacionesMedicas,
					totalNotificaciones: 2
				})
			};

			const service = new NotificacionService(mockRepo);

			const resultado = await service.getUnreadNotifications(idDestinatario, 1, 10);

			expect(resultado.success).toBe(true);
			expect(resultado.data).toHaveLength(2);
			expect(resultado.data[0]._id).toBe(idNotificacionUno);
			expect(resultado.data[0].leida).toBe(false);
			expect(resultado.data[0].mensaje).toContain('Cardiologia');
			expect(resultado.paginacion.totalItems).toBe(2);
			expect(resultado.paginacion.totalPaginas).toBe(1);
			expect(resultado.paginacion.paginaActual).toBe(1);
			expect(resultado.paginacion.limitePorPagina).toBe(10);
			expect(mockRepo.getUnreadByUserId).toHaveBeenCalledWith(idDestinatario, 1, 10, 'desc');
		});

		test('Debe devolver NOT_FOUND si no hay notificaciones no leidas', async () =>
		{
			const mockRepo = {
				getUnreadByUserId: jest.fn().mockResolvedValue({
					notificaciones: [],
					totalNotificaciones: 0
				})
			};

			const service = new NotificacionService(mockRepo);

			const resultado = await service.getUnreadNotifications(idDestinatario, 1, 10);

			expect(resultado.success).toBe(false);
			expect(resultado.reason).toBe('NOT_FOUND');
			expect(resultado.message).toContain(idDestinatario);
		});
	});

	describe('getReadNotifications', () =>
	{
		test('Debe devolver notificaciones leidas con paginacion correcta', async () =>
		{
			const mockNotificacionesLeidas = [
				{
					_id: idNotificacionUno,
					destinatario: idDestinatario,
					remitente: idRemitente,
					mensaje: 'El Dr. Kenso Tenma cancelo el turno de neurologia.',
					leida: true,
					createdAt: new Date('2026-05-10T10:15:00.000Z'),
					fechaHoraLeida: new Date('2026-05-10T12:00:00.000Z')
				}
			];

			const mockRepo = {
				getReadByUserId: jest.fn().mockResolvedValue({
					notificaciones: mockNotificacionesLeidas,
					totalNotificaciones: 1
				})
			};

			const service = new NotificacionService(mockRepo);
			const resultado = await service.getReadNotifications(idDestinatario, 1, 10);

			expect(resultado.success).toBe(true);
			expect(resultado.data).toHaveLength(1);
			expect(resultado.data[0].leida).toBe(true);
			expect(resultado.data[0].fechaHoraLeida).toBeInstanceOf(Date);
			expect(resultado.paginacion.totalItems).toBe(1);
			expect(resultado.paginacion.totalPaginas).toBe(1);
			expect(resultado.paginacion.paginaActual).toBe(1);
			expect(resultado.paginacion.limitePorPagina).toBe(10);
			expect(mockRepo.getReadByUserId).toHaveBeenCalledWith(idDestinatario, 1, 10, 'desc');
		});

		test('Debe devolver NOT_FOUND si no hay notificaciones leidas', async () =>
		{
			const mockRepo = {
				getReadByUserId: jest.fn().mockResolvedValue({
					notificaciones: [],
					totalNotificaciones: 0
				})
			};

			const service = new NotificacionService(mockRepo);

			const resultado = await service.getReadNotifications(idDestinatario, 1, 10);

			expect(resultado.success).toBe(false);
			expect(resultado.reason).toBe('NOT_FOUND');
			expect(resultado.message).toContain(idDestinatario);
		});
	});

	describe('markNotificationAsRead', () =>
	{
		test('Debe marcar la notificacion como leida exitosamente', async () =>
		{
			const mockNotificacionModificada = {
				_id: idNotificacionUno,
				destinatario: idDestinatario,
				remitente: idRemitente,
				mensaje: 'Se solicita que se presente mañana en la sede de Nuñez.',
				leida: true,
				createdAt: new Date('2026-05-15T09:00:00.000Z'),
				fechaHoraLeida: new Date()
			};

			const mockRepo = {
				markAsReadIt: jest.fn().mockResolvedValue(mockNotificacionModificada)
			};

			const service = new NotificacionService(mockRepo);

			const resultado = await service.markNotificationAsRead(idNotificacionUno);

			expect(resultado.success).toBe(true);
			expect(resultado.data.leida).toBe(true);
			expect(resultado.data._id).toBe(idNotificacionUno);
			expect(mockRepo.markAsReadIt).toHaveBeenCalledWith(idNotificacionUno);
		});

		test('Debe devolver NOT_FOUND si la notificacion no existe', async () =>
		{
			const mockRepo = {
				markAsReadIt: jest.fn().mockResolvedValue(null)
			};

			const service = new NotificacionService(mockRepo);

			const resultado = await service.markNotificationAsRead(idNotificacionUno);

			expect(resultado.success).toBe(false);
			expect(resultado.reason).toBe('NOT_FOUND');
			expect(resultado.message).toContain(idNotificacionUno);
		});
	});
});
