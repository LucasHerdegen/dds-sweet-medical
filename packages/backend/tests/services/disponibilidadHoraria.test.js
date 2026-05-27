import { beforeAll, describe, expect, jest, test } from '@jest/globals';
import { DisponibilidadService } from '../../services/DisponibilidadService';

describe('Definir disponibilidad horaria tests', () =>
{
	/**@type {DisponibilidadService} */ let service;
	/**@type {string} */ let medicoId = '123456';
	/**@type {number} */ let sedes;

	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: [],
			agregarDisponibilidad: jest.fn(disponibilidad => medicoMock.disponibilidades.push(disponibilidad)),
			seSuperponeAlgunaDisponiblidad: jest.fn(disponibilidad =>
				disponibilidad.diaSemana == 'domingo' ? {} : undefined
			),
			obtenerPracticaPorNombre: jest.fn(nombre => nombre == 'Practica' ? {} : undefined),
			obtenerEspecialidadPorNombre: jest.fn(nombre => nombre == 'Especialidad' ? {} : undefined)
		};

		const medicoRepositoryMock = {
			getById: jest.fn(id => id === medicoId ? medicoMock : undefined),
			save: jest.fn(medico => medico)
		};

		sedes = [
			{
				nombre: 'Sanatorio Otamendi',
				direccion: 'Azcuénaga 870, CABA'
			},
			{
				nombre: 'Hospital Garrahan',
				direccion: 'Combate de los Pozos 1881, CABA'
			},
			{
				nombre: 'Hospital El Cruce',
				direccion: 'Av. Calchaquí 5401, Florencio Varela'
			},
			{
				nombre: 'Clínica Suizo Argentina',
				direccion: 'Av. Pueyrredón 1461, CABA'
			}
		];

		const sedeRepositoryMock = {
			getById: jest.fn(idSede => idSede < sedes.length ? sedes[idSede] : null)
		};

		service = new DisponibilidadService(medicoRepositoryMock, sedeRepositoryMock, null, null);
	});

	test('Si yo le paso un id de un medico existente con una lista de disponibilidades horarias validas entonces debe devolver al medico con las nuevas disponibilidades', async () =>
	{
		const disponibilidades = [
			{
				dia: 'lunes',
				desde: '08:00',
				hasta: '12:00',
				servicio: {
					nombre: 'Especialidad',
					tipo: 'especialidad'
				},
				sede: 0
			},
			{
				dia: 'miercoles',
				desde: '14:00',
				hasta: '18:00',
				servicio: {
					nombre: 'Practica',
					tipo: 'practica'
				},
				sede: 1
			},
			{
				dia: 'jueves',
				desde: '09:00',
				hasta: '13:00',
				servicio: {
					nombre: 'Especialidad',
					tipo: 'especialidad'
				},
				sede: 2
			},
			{
				dia: 'viernes',
				desde: '16:00',
				hasta: '20:00',
				servicio: {
					nombre: 'Practica',
					tipo: 'practica'
				},
				sede: 3
			}
		];

		const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidades);

		expect(estado.success).toBe(true);
		for (let i = 0; i < estado.disponibilidades.length; i++)
		{
			expect(estado.disponibilidades[i].diaSemana).toBe(disponibilidades[i].dia);
			expect(estado.disponibilidades[i].horaDesde).toBe(disponibilidades[i].desde);
			expect(estado.disponibilidades[i].horaHasta).toBe(disponibilidades[i].hasta);
			expect(estado.disponibilidades[i].sede).toBe(sedes[disponibilidades[i].sede]);
			expect(estado.disponibilidades[i].usado).toBe(false);
		}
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
			const disponibilidades = [
				{
					dia: 'lunes',
					desde: '08:00',
					hasta: '12:00',
					servicio: {
						nombre: 'asdadweiuroweiurkwjehfjkhukfsd',
						tipo: 'especialidad'
					},
					sede: 0
				}
			];

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidades);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('NOT_FOUND');
		}
	);

	test(
		'Si yo le paso una practica que no posee el medico me debe devolver un error diciendo que no se encontro la practica',
		async () =>
		{
			const disponibilidades = [
				{
					dia: 'lunes',
					desde: '08:00',
					hasta: '12:00',
					servicio: {
						nombre: 'asdadweiuroweiurkwjehfjkhukfsd',
						tipo: 'practica'
					},
					sede: 0
				}
			];

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidades);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('NOT_FOUND');
		}
	);

	test(
		'Si yo le paso una disponibilidad que se superpone con una disponibilidad ya planteada entonces me debe devolver que existe un conflicto',
		async () =>
		{
			const disponibilidades = [
				{
					dia: 'domingo',
					desde: '08:00',
					hasta: '12:00',
					servicio: {
						nombre: 'Especialidad',
						tipo: 'especialidad'
					},
					sede: 0
				}
			];

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidades);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('CONFLICT');
		}
	);

	test(
		'Si yo le paso una sede inexistente al definir disponibilidad me debe devolver un error diciendo que no se encontro la sede',
		async () =>
		{
			const disponibilidades = [
				{
					dia: 'lunes',
					desde: '08:00',
					hasta: '12:00',
					servicio: {
						nombre: 'Especialidad',
						tipo: 'especialidad'
					},
					sede: 99 // ID/Índice inexistente en el mock de sedes
				}
			];

			const estado = await service.definirDisponibilidadHoraria(medicoId, disponibilidades);

			expect(estado.success).toBe(false);
			expect(estado.reason).toBe('NOT_FOUND');
		}
	);
});

describe('Obtener disponibilidad horaria tests', () =>
{
	/** @type {string} */ const medicoId = '12345';
	/** @type {DisponibilidadService} */ let service;
	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: 'Estas son disponibilidades'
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
		expect(estado.disponibilidades).toBe('Estas son disponibilidades');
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
	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: 'Estas son disponibilidades',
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
		expect(estado.disponibilidades).toBe('Estas son disponibilidades');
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

	beforeAll(() =>
	{
		const medicoMock = {
			disponibilidades: [],
			obtenerPracticaPorNombre: jest.fn(nombre =>
				nombre == 'Practica' ? { tipo: 'practica', nombre: 'Practica' } : undefined
			),
			obtenerEspecialidadPorNombre: jest.fn(nombre =>
				nombre == 'Especialidad' ? { tipo: 'especialidad', nombre: 'Especialidad' } : undefined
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
		expect(dispModificada.diaSemana).toBe(nuevaDisponibilidad.dia);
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
		expect(estado.message.message).toBe('La disponibilidad modificada se superpone con una disponibilidad ya guardada');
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
