import { describe, expect, test } from '@jest/globals';
import { ObraSocial } from '../../models/coberturas/ObraSocial.js';
import { Plan } from '../../models/coberturas/Plan.js';
import { Especialidad } from '../../models/prestaciones/Especialidad.js';
import { EstadoTurno } from '../../models/turnos/EstadoTurno.js';
import { PropuestaFechaTurno } from '../../models/turnos/PropuestaFechaTurno.js';
import { Turno } from '../../models/turnos/Turno.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { Paciente } from '../../models/usuarios/Paciente.js';
import { Usuario } from '../../models/usuarios/Usuario.js';

function crearTurno()
{
	const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
	const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
	const especialidad = new Especialidad({ nombre: 'quiropraxia', duracionEnMins: 30, costoConsulta: 4000 });
	const obra = new ObraSocial({ nombre: 'Swiss Medical' });
	const plan = new Plan({ nombre: 'Gold' });
	const turno = new Turno(
		{
			medico: new Medico({ usuario: u1, matricula: '..', nombre: 'Gervasio' }),
			paciente: new Paciente({ id: '1', usuario: u2, dni: '..', nombre: 'Gervasio', obraSocial: obra, plan: plan }),
			fechaHora: new Date('2026-05-10'),
			sede: 'La rioja',
			servicio: especialidad
		}
	);
	return turno;
}

describe('Turno', () =>
{
	describe('proponerFechaModificacion', () =>
	{
		test('debe agregar a la lista de propuestas la nueva propuesta de fecha', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta = new PropuestaFechaTurno(new Date('2026-05-11'), u1, u2);
			const turno = crearTurno();
			turno.proponerFechaModificacion(propuesta);

			expect(turno.propuestasFecha).toHaveLength(1);
			expect(turno.estado).toBe(EstadoTurno.PENDIENTE);
		});

		test('debe devolver false si se propone una nueva fecha cuando hay propuestas pendientes del otro usuario', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta1 = new PropuestaFechaTurno(new Date('2026-05-11'), u1, u2);
			const propuesta2 = new PropuestaFechaTurno(new Date('2026-05-12'), u2, u1);
			const turno = crearTurno();
			turno.proponerFechaModificacion(propuesta1);

			const response = turno.proponerFechaModificacion(propuesta2);

			expect(response).toBe(false);
			expect(turno.propuestasFecha).toHaveLength(1);
		});
	});
	describe('eliminarPropuestaModificacion', () =>
	{
		test('debe eliminar la propuesta de la lista de propuestas', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta = new PropuestaFechaTurno(new Date('2026-05-11'), u1, u2);
			propuesta.id = '1';
			const turno = crearTurno();
			turno.proponerFechaModificacion(propuesta);

			turno.eliminarPropuestaModificacion('1');

			expect(turno.propuestasFecha).toHaveLength(0);
			expect(turno.estado).toBe(EstadoTurno.CONFIRMADO);
		});
	});
	describe('aceptarFechaModificacion', () =>
	{
		test('debe aceptar la propuesta y modificar el estado y la fecha', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta = new PropuestaFechaTurno(new Date('2026-05-11'), u1, u2);
			propuesta.id = '1';
			const turno = crearTurno();
			turno.proponerFechaModificacion(propuesta);

			turno.modificarPropuestaModificacion('1', true);

			expect(propuesta.aceptado).toBe(true);
			expect(turno.propuestasFecha.filter(p => p.pendiente)).toHaveLength(0);
			expect(turno.estado).toBe(EstadoTurno.CONFIRMADO);
			expect(turno.fechaHora).toStrictEqual(new Date('2026-05-11'));
		});
	});
	describe('rechazarFechaModificacion', () =>
	{
		test('debe rechazar la propuesta', () =>
		{
			const u1 = new Usuario({ id: '1', nombreUsuario: 'Gervasio', password: 'pass' });
			const u2 = new Usuario({ id: '2', nombreUsuario: 'Roberto', password: 'pass' });
			const propuesta = new PropuestaFechaTurno(new Date('2026-05-11'), u1, u2);
			propuesta.id = '1';
			const turno = crearTurno();
			turno.proponerFechaModificacion(propuesta);

			turno.modificarPropuestaModificacion('1', false);

			expect(propuesta.aceptado).toBe(false);
		});
	});
});
