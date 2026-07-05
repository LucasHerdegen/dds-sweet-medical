import { describe, expect, test } from '@jest/globals';
import { Notificacion } from '../../models/notificaciones/Notificacion.js';

const idDestinatario = '650f1a2b3c4d5e6f7a8b9c01';
const idRemitente = '650f1a2b3c4d5e6f7a8b9c10';

describe('Capa de Dominio: Notificacion', () =>
{
	describe('Constructor y Validaciones', () =>
	{
		test('Debe crear una instancia valida de notificacion no leida con todos sus campos', () =>
		{
			const data = {
				destinatario: idDestinatario,
				remitente: idRemitente,
				mensaje: 'Su turno para la especialidad de Cardiologia en la sede San Miguel ha sido confirmado.'
			};

			const noti = new Notificacion(data);

			expect(noti.destinatario).toBe(idDestinatario);
			expect(noti.remitente).toBe(idRemitente);
			expect(noti.mensaje).toBe(
				'Su turno para la especialidad de Cardiologia en la sede San Miguel ha sido confirmado.'
			);
			expect(noti.leida).toBe(false);
			expect(noti.fechaHoraCreacion).toBeInstanceOf(Date);
			expect(noti.fechaHoraLeida).toBeNull();
		});

		test('Debe inicializar leida en true si se construye con una fechaHoraLeida previa', () =>
		{
			const fechaPasada = new Date('2026-05-10T12:00:00.000Z');
			const data = {
				destinatario: idDestinatario,
				remitente: idRemitente,
				mensaje: 'Recordatorio: Consulta para kinesiologia.',
				fechaHoraLeida: fechaPasada
			};

			const noti = new Notificacion(data);

			expect(noti.leida).toBe(true);
			expect(noti.fechaHoraLeida).toEqual(fechaPasada);
		});

		test('Debe lanzar error si falta el destinatario', () =>
		{
			const data = {
				remitente: idRemitente,
				mensaje: 'Turno confirmado'
			};

			expect(() => new Notificacion(data)).toThrow('Parametros faltantes a la hora de construir Notificacion');
		});

		test('Debe lanzar error si falta el remitente', () =>
		{
			const data = {
				destinatario: idDestinatario,
				mensaje: 'Turno confirmado'
			};

			expect(() => new Notificacion(data)).toThrow('Parametros faltantes a la hora de construir Notificacion');
		});

		test('Debe lanzar error si falta el mensaje', () =>
		{
			const data = {
				destinatario: idDestinatario,
				remitente: idRemitente
			};

			expect(() => new Notificacion(data)).toThrow('Parametros faltantes a la hora de construir Notificacion');
		});
	});

	describe('Metodos de Comportamiento', () =>
	{
		test('Debe mutar el estado a leida y registrar la fecha actual al ejecutar marcarComoLeida', () =>
		{
			const data = {
				destinatario: idDestinatario,
				remitente: idRemitente,
				mensaje: 'El Dr. Kenso Tenma cancelo el turno de neurologia.'
			};
			const noti = new Notificacion(data);

			noti.marcarComoLeida();

			expect(noti.leida).toBe(true);
			expect(noti.fechaHoraLeida).toBeInstanceOf(Date);
		});
	});
});
