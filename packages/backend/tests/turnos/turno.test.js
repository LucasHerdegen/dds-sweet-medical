import { describe, expect, jest, test } from '@jest/globals';
import { Sede } from '../../models/establecimientos/Sede.js';
import { Especialidad } from '../../models/prestaciones/Especialidad.js';
import { Practica } from '../../models/prestaciones/Practica.js';
import { Turno } from '../../models/turnos/Turno.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { Paciente } from '../../models/usuarios/Paciente.js';

describe('cambiar estado', () =>
{
	test('cambiar estado de turno', () =>
	{
		const paciente = Object.create(Paciente.prototype);
		const medico = Object.create(Medico.prototype);
		const sede = Object.create(Sede.prototype);
		const practica = Object.create(Practica.prototype);
		const especialidad = Object.create(Especialidad.prototype);
		const turno = new Turno({
			medico,
			paciente,
			fechaHora: new Date(),
			sede,
			practica,
			especialidad
		});

		turno.actualizarEstado('cancelado', medico, 'juega river');

		expect(turno.estado).toBe('cancelado');
		expect(turno.historialEstados).toHaveLength(2);
		expect(turno.historialEstados[0]).toMatchObject({
			estado: 'disponible'
		});
	});
});
