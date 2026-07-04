import { beforeAll, describe, expect, jest, test } from '@jest/globals';
import { Sede } from '../../models/establecimientos/Sede';
import { Especialidad } from '../../models/prestaciones/Especialidad';
import { Agenda } from '../../models/turnos/Agenda';
import { DiaSemana } from '../../models/turnos/DiaSemana';
import { DisponibilidadHoraria } from '../../models/turnos/DisponibilidadHoraria';
import { Medico } from '../../mongoose-schemas/usuarios/medicoSchema';
import { convertirAHoraMinutos, convertirAMinutos } from '../../utils/gestionHoraria';

describe('Generacion de turnos segun disponibilidad horaria', () =>
{
	/** @type { Agenda } */ let agenda;

	beforeAll(() =>
	{
		agenda = new Agenda({ proximaFecha: new Date(), ultimaFecha: new Date() });
	});

	test('Dado un día junto a la disponibilidad definida con una franja horaria se deben generar todos los turnos referentes a ese dia con la duracion correspondiente', () =>
	{
		const horaDesde = '01:00';
		const duracion = 100;

		const disponibilidadMock = {
			horaDesde: horaDesde,
			horaHasta: '23:00',
			especialidad: {
				costo: 20
			},
			obtenerDuracion: jest.fn().mockReturnValue(duracion)
		};

		const date = new Date();
		date.setHours(0, 0, 0, 0);

		const turnos = agenda.generarTurnoDelDia(new Date(date), disponibilidadMock, '');

		date.setMinutes(convertirAMinutos(horaDesde));

		turnos.forEach(turno =>
		{
			expect(turno.fechaHora.toDateString()).toBe(date.toDateString());
			date.setMinutes(date.getMinutes() + duracion);
		});
	});

	test(
		'Dado un medico con una disponibilidad todos los lunes y una fecha de corte el proximo mes se deben generar turnos para los proximos dias luneas hasta la fecha de corte',
		() =>
		{
			const date = new Date();
			date.setMonth(date.getMonth() + 1);

			const disponibilidadesMock = [
				{
					diaSemana: DiaSemana.LUNES,
					horaDesde: '01:00',
					horaHasta: '02:00',
					especialidad: {
						costo: 20
					},
					obtenerDuracion: jest.fn().mockReturnValue(60)
				}
			];

			const medicoMock = {
				disponibilidades: disponibilidadesMock
			};

			const ahora = new Date();
			const turnos = agenda.generarTurnosHasta(medicoMock, disponibilidadesMock, ahora, date);

			turnos.forEach(turno =>
			{
				expect(turno.fechaHora.getDay()).toBe(1);
				expect(turno.fechaHora.getTime()).toBeLessThan(date.getTime());
				expect(turno.fechaHora.getTime()).toBeGreaterThanOrEqual(ahora.getTime());
			});
		}
	);
});
