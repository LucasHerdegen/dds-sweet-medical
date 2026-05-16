import { describe, expect, test } from '@jest/globals';
import { PropuestaFechaTurno } from '../../models/turnos/PropuestaFechaTurno.js';
import { Usuario } from '../../models/usuarios/Usuario.js';

describe('Propuesta Fecha Turno', () =>
{
	describe('constructor', () =>
	{
		test('debe crear una propuesta fecha turno correctamente con datos válidos', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta = new PropuestaFechaTurno('2026-05-10', u1, u2);

			expect(propuesta.aceptado).toBe(false);
			expect(propuesta.pendiente).toBe(true);
			expect(propuesta.propuestoPor).toBe(u1);
			expect(propuesta.confirmador).toBe(u2);
		});
	});

	describe('cerrar', () =>
	{
		test('debe setear correctamente aceptado y cerrado cuando se acepta la propuesta', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta = new PropuestaFechaTurno('2026-05-10', u1, u2);

			propuesta.cerrar(true);

			expect(propuesta.aceptado).toBe(true);
			expect(propuesta.pendiente).toBe(false);
		});
		test('debe setear correctamente aceptado y cerrado cuando se rechaza la propuesta', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta = new PropuestaFechaTurno('2026-05-10', u1, u2);

			propuesta.cerrar(false);

			expect(propuesta.aceptado).toBe(false);
			expect(propuesta.pendiente).toBe(false);
		});
	});
});
