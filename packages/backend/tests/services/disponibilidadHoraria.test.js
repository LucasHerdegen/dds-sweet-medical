import { beforeAll, describe, expect, jest, test } from '@jest/globals';
import { DisponibilidadService } from '../../services/DisponibilidadService';
import { Especialidad } from '../../models/prestaciones/Especialidad';
import { Practica } from '../../models/prestaciones/Practica';

describe('Definir disponibilidad horaria tests', () =>
{
	/**@type {DisponibilidadService} */ let service;
	/**@type {string} */ let medicoId = '123456';
	/**@type {number} */ let sedes;

	const especialidadMock = new Especialidad({ nombre: 'Especialidad', duracionEnMins: 30, costoConsulta: 100 });
	especialidadMock.id = 'especialidad-id';

	const practicaMock = new Practica({ codigo: '123', nombre: 'Practica', duracionEnMins: 30, costoConsulta: 100 });
	practicaMock.id = 'practica-id';

	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: [],
			agregarDisponibilidad: jest.fn(disponibilidad => medicoMock.disponibilidades.push(disponibilidad)),
			seSuperponeAlgunaDisponiblidad: jest.fn(disponibilidad =>
				disponibilidad.diaSemana == 'domingo' ? {} : undefined
			),
			obtenerPracticaPorNombre: jest.fn(nombre => nombre == 'Practica' ? practicaMock : undefined),
			obtenerEspecialidadPorNombre: jest.fn(nombre => nombre == 'Especialidad' ? especialidadMock : undefined)
		};

		const medicoRepositoryMock = {
			getById: jest.fn(id => id === medicoId ? medicoMock : undefined),
			save: jest.fn(medico => medico)
		};

		sedes = [
			{
				id: '0',
				nombre: 'Sanatorio Otamendi',
				direccion: 'Azcuénaga 870, CABA'
			},
			{
				id: '1',
				nombre: 'Hospital Garrahan',
				direccion: 'Combate de los Pozos 1881, CABA'
			},
			{
				id: '2',
				nombre: 'Hospital El Cruce',
				direccion: 'Av. Calchaquí 5401, Florencio Varela'
			},
			{
				id: '3',
				nombre: 'Clínica Suizo Argentina',
				direccion: 'Av. Pueyrredón 1461, CABA'
			}
		];

		const sedeRepositoryMock = {
			getById: jest.fn(idSede => idSede < sedes.length ? sedes[idSede] : null)
		};

		service = new DisponibilidadService(medicoRepositoryMock, sedeRepositoryMock, null, null);
	});

	test('Si yo le paso un id de un medico existente con una disponibilidad horaria valida entonces debe devolver al medico con la nueva disponibilidad', async () =>
	{
		const disponibilidad = {
			dia: 'lunes',
			desde: '08:00',
			hasta: '12:00',
			servicio: {
				nombre: 'Especialidad',
				tipo: 'especialidad'
			},
			sede: 0
		};

		const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidad);

		expect(estado.success).toBe(true);
		expect(estado.disponibilidades.length).toBe(1);
		expect(estado.disponibilidades[0].dia).toBe(disponibilidad.dia);
		expect(estado.disponibilidades[0].horaDesde).toBe(disponibilidad.desde);
		expect(estado.disponibilidades[0].horaHasta).toBe(disponibilidad.hasta);
		expect(estado.disponibilidades[0].sede).toBe(sedes[disponibilidad.sede]);
	});

	test('Si yo le paso el id de un medico inexistente me debe devolver un error diciendo que no se encontro el medico', async () =>
	{
		const idMedicoInexistente = '33248209024534';

		const estado = await service.definirDisponibilidadHoraria(idMedicoInexistente, null);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});

	test(
		'Si yo le paso una especialidad que no posee el medico me debe devolver un error diciendo que no se encontro la especialidad',
		async () =>
		{
			const disponibilidad = {
				dia: 'lunes',
				desde: '08:00',
				hasta: '12:00',
				servicio: {
					nombre: 'asdadweiuroweiurkwjehfjkhukfsd',
					tipo: 'especialidad'
				},
				sede: 0
			};

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidad);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('NOT_FOUND');
		}
	);

	test(
		'Si yo le paso una practica que no posee el medico me debe devolver un error diciendo que no se encontro la practica',
		async () =>
		{
			const disponibilidad = {
				dia: 'lunes',
				desde: '08:00',
				hasta: '12:00',
				servicio: {
					nombre: 'asdadweiuroweiurkwjehfjkhukfsd',
					tipo: 'practica'
				},
				sede: 0
			};

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidad);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('NOT_FOUND');
		}
	);

	test(
		'Si yo le paso una disponibilidad que se superpone con una disponibilidad ya planteada entonces me debe devolver que existe un conflicto',
		async () =>
		{
			const disponibilidad = {
				dia: 'domingo',
				desde: '08:00',
				hasta: '12:00',
				servicio: {
					nombre: 'Especialidad',
					tipo: 'especialidad'
				},
				sede: 0
			};

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidad);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('CONFLICT');
		}
	);

	test(
		'Si yo le paso una sede inexistente al definir disponibilidad me debe devolver un error diciendo que no se encontro la sede',
		async () =>
		{
			const disponibilidad = {
				dia: 'lunes',
				desde: '08:00',
				hasta: '12:00',
				servicio: {
					nombre: 'Especialidad',
					tipo: 'especialidad'
				},
				sede: 99 // ID/Índice inexistente en el mock de sedes
			};

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidad);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('NOT_FOUND');
		}
	);
});

describe('Obtener disponibilidad horaria tests', () =>
{
	/** @type {string} */ const medicoId = '12345';
	/** @type {DisponibilidadService} */ let service;

	const especialidadMock = new Especialidad({ nombre: 'Especialidad', duracionEnMins: 30, costoConsulta: 100 });
	especialidadMock.id = 'especialidad-id';

	const dummySede = { id: 'sede-id', nombre: 'Sanatorio', direccion: 'Azcuenaga' };

	const dispMock = {
		id: 'disp-id',
		diaSemana: 'lunes',
		horaDesde: '08:00',
		horaHasta: '12:00',
		sede: dummySede,
		especialidad: especialidadMock,
		practica: undefined,
		usado: false
	};

	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: [dispMock]
		};

		const medicoRepositoryMock = {
			getById: jest.fn(id => id === medicoId ? medicoMock : undefined),
			save: jest.fn(medico => medico)
		};

		const sedeRepositoryMock = {
			findOrCreate: jest.fn(sede => sede)
		};

		service = new DisponibilidadService(medicoRepositoryMock, sedeRepositoryMock, null, null);
	});

	test('Si yo le paso un medico con un id valido entonces debo obtener todas sus disponibilidades horarias', async () =>
	{
		const estado = await service.obtenerDisponibilidadHoraria(medicoId);

		expect(estado.success).toBe(true);
		expect(estado.disponibilidades.length).toBe(1);
		expect(estado.disponibilidades[0].id).toBe('disp-id');
		expect(estado.disponibilidades[0].dia).toBe('lunes');
	});

	test('Si yo le paso un medico con un id invalido entonces debido obtener un error diciendo que no se encontro el medico', async () =>
	{
		const medicoIdInexistente = '19852095983275125092544';
		const estado = await service.obtenerDisponibilidadHoraria(medicoIdInexistente);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});
});

describe('Eliminar disponibilidad horaria tests', () =>
{
	/** @type {string} */ const medicoId = '12345';
	/** @type {string} */ const disponibilidadId = '2134234';
	/** @type {DisponibilidadService} */ let service;

	const especialidadMock = new Especialidad({ nombre: 'Especialidad', duracionEnMins: 30, costoConsulta: 100 });
	especialidadMock.id = 'especialidad-id';

	const dummySede = { id: 'sede-id', nombre: 'Sanatorio', direccion: 'Azcuenaga' };

	const dispMock = {
		id: 'disp-id',
		diaSemana: 'lunes',
		horaDesde: '08:00',
		horaHasta: '12:00',
		sede: dummySede,
		especialidad: especialidadMock,
		practica: undefined,
		usado: false
	};

	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: [dispMock],
			tieneDisponiblidadHoraria: jest.fn(disponibilidad => disponibilidad == disponibilidadId ? true : false),
			removerDisponibilidadHoraria: jest.fn()
		};

		const medicoRepositoryMock = {
			getById: jest.fn(id => id === medicoId ? medicoMock : undefined),
			save: jest.fn(medico => medico)
		};

		const sedeRepositoryMock = {
			findOrCreate: jest.fn(sede => sede)
		};

		service = new DisponibilidadService(medicoRepositoryMock, sedeRepositoryMock, null, null);
	});

	test('Si yo le paso un medico con un id valido y una disponibilidad con id valido entonces debo poder eliminar la disponibilidad', async () =>
	{
		const estado = await service.eliminarDisponibilidadHoraria(medicoId, disponibilidadId);

		expect(estado.success).toBe(true);
		expect(estado.disponibilidades.length).toBe(1);
		expect(estado.disponibilidades[0].id).toBe('disp-id');
	});

	test('Si yo le paso un medico con un id invalido entonces debo obtener un error diciendo que no encotro el medico', async () =>
	{
		const medicoIdInexistente = '19852095983275125092544';
		const estado = await service.eliminarDisponibilidadHoraria(medicoIdInexistente, disponibilidadId);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});

	test('Si yo le paso una disponibilidad con un id invalido entonces debo obtener un error diciendo que no encotro la disponibilidad', async () =>
	{
		const disponibilidadInexistente = '19852095983275125092544';
		const estado = await service.eliminarDisponibilidadHoraria(medicoId, disponibilidadInexistente);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});
});

describe('Modificar disponibilidad horaria tests', () =>
{
	/**@type {DisponibilidadService} */ let service;
	/**@type {string} */ let medicoId = '123456';
	/**@type {string} */ let disponibilidadIdValida = '43534852359874598345';
	/**@type {number} */ let sedes;

	const especialidadMock = new Especialidad({ nombre: 'Especialidad', duracionEnMins: 30, costoConsulta: 100 });
	especialidadMock.id = 'especialidad-id';

	const practicaMock = new Practica({ codigo: '123', nombre: 'Practica', duracionEnMins: 30, costoConsulta: 100 });
	practicaMock.id = 'practica-id';

	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: [],
			obtenerPracticaPorNombre: jest.fn(nombre =>
				nombre == 'Practica' ? practicaMock : undefined
			),
			obtenerEspecialidadPorNombre: jest.fn(nombre =>
				nombre == 'Especialidad' ? especialidadMock : undefined
			),

			tieneDisponiblidadHoraria: jest.fn(id => id === disponibilidadIdValida),
			seSuperponeAlgunaDisponiblidad: jest.fn(disponibilidad =>
				disponibilidad.diaSemana == 'domingo' ? { id: 'disp-conflictiva' } : undefined
			),
			modificarDisponibilidad: jest.fn(disponibilidad =>
			{
				medicoMock.disponibilidades = [disponibilidad];
			})
		};

		const medicoRepositoryMock = {
			getById: jest.fn(id => id === medicoId ? medicoMock : undefined),
			save: jest.fn(medico => medico)
		};

		sedes = [
			{
				id: '0',
				nombre: 'El San De Atorio',
				direccion: 'Asdaksjdasd'
			}
		];

		const sedeRepositoryMock = {
			getById: jest.fn(sedeId => sedeId < sedes.length ? sedes[sedeId] : null)
		};

		service = new DisponibilidadService(medicoRepositoryMock, sedeRepositoryMock, null, null);
	});

	test('Si paso datos válidos de un médico y disponibilidad existentes sin superposición, debe modificarla y retornar el médico actualizado', async () =>
	{
		const nuevaDisponibilidad = {
			dia: 'lunes',
			desde: '08:00',
			hasta: '12:00',
			servicio: {
				nombre: 'Especialidad',
				tipo: 'especialidad'
			},
			sede: 0
		};

		const estado = await service.modificarDisponibilidadHoraria(medicoId, disponibilidadIdValida, nuevaDisponibilidad);

		expect(estado.success).toBe(true);
		expect(estado.disponibilidades.length).toBe(1);

		const dispModificada = estado.disponibilidades[0];
		expect(dispModificada.dia).toBe(nuevaDisponibilidad.dia);
		expect(dispModificada.horaDesde).toBe(nuevaDisponibilidad.desde);
		expect(dispModificada.horaHasta).toBe(nuevaDisponibilidad.hasta);
		expect(dispModificada.sede).toBe(sedes[nuevaDisponibilidad.sede]);
		expect(dispModificada.id).toBe(disponibilidadIdValida);
	});

	test('Si paso el id de un médico inexistente, debe devolver un error diciendo que no se encontró el médico', async () =>
	{
		const idMedicoInexistente = '65765876765';

		const estado = await service.modificarDisponibilidadHoraria(idMedicoInexistente, disponibilidadIdValida, {});

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});

	test('Si la especialidad indicada en la modificación no pertenece al médico, debe devolver un error de servicio no encontrado', async () =>
	{
		const nuevaDisponibilidad = {
			dia: 'lunes',
			desde: '08:00',
			hasta: '12:00',
			servicio: {
				nombre: 'EspecialidadLoca',
				tipo: 'especialidad'
			},
			sede: 0
		};

		const estado = await service.modificarDisponibilidadHoraria(medicoId, disponibilidadIdValida, nuevaDisponibilidad);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});

	test('Si la práctica indicada en la modificación no pertenece al médico, debe devolver un error de servicio no encontrado', async () =>
	{
		const nuevaDisponibilidad = {
			dia: 'lunes',
			desde: '08:00',
			hasta: '12:00',
			servicio: {
				nombre: 'PracticaLoca',
				tipo: 'practica'
			},
			sede: 0
		};

		const estado = await service.modificarDisponibilidadHoraria(medicoId, disponibilidadIdValida, nuevaDisponibilidad);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});

	test('Si el ID de la disponibilidad a modificar no existe dentro del médico, debe devolver un error de no encontrado', async () =>
	{
		const disponibilidadIdInexistente = 'disp-inventada-123';
		const nuevaDisponibilidad = {
			dia: 'lunes',
			desde: '08:00',
			hasta: '12:00',
			servicio: {
				nombre: 'Especialidad',
				tipo: 'especialidad'
			},
			sede: 0
		};

		const estado = await service.modificarDisponibilidadHoraria(
			medicoId,
			disponibilidadIdInexistente,
			nuevaDisponibilidad
		);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
		expect(estado.message).toContain(disponibilidadIdInexistente);
	});

	test('Si la nueva franja horaria se superpone con otra disponibilidad existente, debe devolver un error de conflicto', async () =>
	{
		const nuevaDisponibilidad = {
			dia: 'domingo',
			desde: '08:00',
			hasta: '12:00',
			servicio: {
				nombre: 'Especialidad',
				tipo: 'especialidad'
			},
			sede: 0
		};

		const estado = await service.modificarDisponibilidadHoraria(medicoId, disponibilidadIdValida, nuevaDisponibilidad);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('CONFLICT');
		expect(estado.message.message).toBe('La disponibilidad nueva se superpone con una disponibilidad ya guardada');
		expect(estado.message.disponibilidadSuperpuesta).toBeDefined();
	});

	test('Si la sede indicada en la modificación no existe, debe devolver un error de no encontrado', async () =>
	{
		const nuevaDisponibilidad = {
			dia: 'lunes',
			desde: '08:00',
			hasta: '12:00',
			servicio: {
				nombre: 'Especialidad',
				tipo: 'especialidad'
			},
			sede: 99 // ID/Índice inexistente en el mock de sedes
		};

		const estado = await service.modificarDisponibilidadHoraria(medicoId, disponibilidadIdValida, nuevaDisponibilidad);

		expect(estado.success).toBe(false);
		expect(estado.reason).toBe('NOT_FOUND');
	});
});
