import { describe, expect, jest, test } from '@jest/globals';
import { ObraSocial } from '../../models/coberturas/ObraSocial.js';
import { Plan } from '../../models/coberturas/Plan.js';
import { Especialidad } from '../../models/prestaciones/Especialidad.js';
import { CambioEstadoTurno } from '../../models/turnos/CambioEstadoTurno.js';
import { EstadoTurno } from '../../models/turnos/EstadoTurno.js';
import { Turno } from '../../models/turnos/Turno.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { Paciente } from '../../models/usuarios/Paciente.js';
import { Usuario } from '../../models/usuarios/Usuario.js';
import { TurnoService } from '../../services/TurnoService.js';

describe('Proponer fecha modificacion - Service', () =>
{
	describe('El paciente quiere proponer una fecha de modificacion', () =>
	{
		test('Debería retornar NOT_FOUND si el turno no existe', async () =>
		{
			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(null);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const result = await service.crearCambioFecha('507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012', null);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id 507f1f77bcf86cd799439012 no fue encontrado.`);
		});

		test('Debería retornar NOT_FOUND si el paciente no tiene asignado ese turno', async () =>
		{
			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(turno);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const user = { rol: 'PACIENTE' };

			const result = await service.crearCambioFecha('507f1f77bcf86cd799439012', turno.id, null, user);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id ${turno.id} no fue encontrado.`);
		});

		test('Debería retornar NOT_FOUND si el paciente no fue encontrado', async () =>
		{
			const user = new Usuario({
				id: '6a0134bf23bedb5191bdd418',
				nombreUsuario: 'a',
				password: '1234'
			});

			const paciente = new Paciente({
				id: '6a0134bf23bedb5191bdd418',
				usuario: user,
				dni: 'dijsoe',
				nombre: 'Juan',
				obraSocial: Object.create(ObraSocial.prototype),
				plan: Object.create(Plan.prototype)
			});

			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			const mockUserRepository = {
				getUser: jest.fn()
			};

			turno.paciente = paciente;

			mockTurnoRepository.getTurno.mockResolvedValue(turno);
			mockUserRepository.getUser.mockResolvedValue(null);

			const service = new TurnoService({
				turnoRepository: mockTurnoRepository,
				usuarioRepository: mockUserRepository
			});

			const userReq = { rol: 'PACIENTE', id: user.id };

			const result = await service.crearCambioFecha(paciente.id, turno.id, {
				fechaPropuesta: '2026-05-25T14:30:00.000Z'
			}, userReq);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El usuario con id ${user.id} no fue encontrado.`);
		});

		test('Debería retornar SUCCESS si la propuesta se agregó con éxito', async () =>
		{
			const user = new Usuario({
				id: '6a0134bf23bedb5191bdd418',
				nombreUsuario: 'a',
				password: '1234'
			});

			const user2 = new Usuario({
				id: '6a0134bf23bedb5191bdd419',
				nombreUsuario: 'a',
				password: '1234'
			});

			const paciente = new Paciente({
				id: '6a0134bf23bedb5191bdd418',
				usuario: user,
				dni: 'dijsoe',
				nombre: 'Juan',
				obraSocial: Object.create(ObraSocial.prototype),
				plan: Object.create(Plan.prototype)
			});

			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			const userReq = { rol: 'PACIENTE', id: user.id };

			const mockTurnoRepository = {
				getTurno: jest.fn(),
				guardarTurno: jest.fn()
			};

			const mockUserRepository = {
				getUser: jest.fn()
			};

			const mockNotificacionRepository = {
				save: jest.fn()
			};

			turno.paciente = paciente;
			turno.paciente.nombreUsuario = 'Paciente';
			turno.medico.usuario = user2;
			turno.medico.nombreUsuario = 'Medico';

			mockTurnoRepository.getTurno.mockResolvedValue(turno);
			mockTurnoRepository.guardarTurno.mockResolvedValue(null);
			mockUserRepository.getUser.mockResolvedValue(paciente.usuario);
			mockNotificacionRepository.save.mockResolvedValue(null);

			const service = new TurnoService({
				turnoRepository: mockTurnoRepository,
				usuarioRepository: mockUserRepository,
				notificacionRepository: mockNotificacionRepository
			});

			const result = await service.crearCambioFecha(paciente.id, turno.id, {
				fechaPropuesta: '2026-05-25T14:30:00.000Z'
			}, userReq);

			expect(result.success).toBe(true);
		});
	});

	describe('El paciente quiere eliminar una propuesta de modificacion de fecha', () =>
	{
		test('Debería retornar NOT_FOUND si el turno no existe', async () =>
		{
			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(null);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const user = { rol: 'PACIENTE' };

			const result = await service.eliminarPropuestaFecha(
				'507f1f77bcf86cd799439011',
				'507f1f77bcf86cd799439012',
				null,
				user
			);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id 507f1f77bcf86cd799439012 no fue encontrado.`);
		});

		test('Debería retornar NOT_FOUND si el paciente no tiene asignado ese turno', async () =>
		{
			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(turno);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const user = { rol: 'PACIENTE' };

			const result = await service.eliminarPropuestaFecha('507f1f77bcf86cd799439012', turno.id, null, user);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id ${turno.id} no fue encontrado.`);
		});

		test('Debería retornar SUCCESS si la propuesta se eliminó con éxito', async () =>
		{
			const user = new Usuario({
				id: '6a0134bf23bedb5191bdd418',
				nombreUsuario: 'a',
				password: '1234'
			});

			const user2 = new Usuario({
				id: '6a0134bf23bedb5191bdd419',
				nombreUsuario: 'a',
				password: '1234'
			});

			const paciente = new Paciente({
				id: '6a0134bf23bedb5191bdd418',
				usuario: user,
				dni: 'dijsoe',
				nombre: 'Juan',
				obraSocial: Object.create(ObraSocial.prototype),
				plan: Object.create(Plan.prototype)
			});

			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			const mockTurnoRepository = {
				getTurno: jest.fn(),
				guardarTurno: jest.fn()
			};

			const mockUserRepository = {
				getUser: jest.fn()
			};

			const mockNotificacionRepository = {
				save: jest.fn()
			};

			turno.paciente = paciente;
			turno.medico.usuario = user2;

			mockTurnoRepository.getTurno.mockResolvedValue(turno);
			mockTurnoRepository.guardarTurno.mockResolvedValue(null);
			mockUserRepository.getUser.mockResolvedValue(paciente.usuario);

			const service = new TurnoService({
				turnoRepository: mockTurnoRepository,
				usuarioRepository: mockUserRepository,
				notificacionRepository: mockNotificacionRepository
			});

			const userReq = { rol: 'PACIENTE', id: paciente.id };

			await service.crearCambioFecha(paciente.id, turno.id, {
				fechaPropuesta: '2026-05-25T14:30:00.000Z'
			}, userReq);

			const result = await service.eliminarPropuestaFecha(
				paciente.id,
				turno.id,
				turno.propuestasFecha[0]._id,
				userReq
			);

			expect(result.success).toBe(true);
			expect(turno.propuestasFecha).toHaveLength(0);
		});
	});

	describe('El paciente quiere modificar una propuesta de modificacion de fecha', () =>
	{
		test('Debería retornar NOT_FOUND si el turno no existe', async () =>
		{
			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(null);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const result = await service.modificarCambioFecha(
				'507f1f77bcf86cd799439011',
				'507f1f77bcf86cd799439012',
				null,
				{ rol: 'PACIENTE' }
			);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id 507f1f77bcf86cd799439012 no fue encontrado.`);
		});

		test('Debería retornar NOT_FOUND si el paciente no tiene asignado ese turno', async () =>
		{
			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(turno);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const result = await service.modificarCambioFecha('507f1f77bcf86cd799439012', turno.id, null, null, {
				rol: 'PACIENTE'
			});

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id ${turno.id} no fue encontrado.`);
		});

		test('Debería retornar SUCCESS si la propuesta se aceptó con éxito', async () =>
		{
			const user = new Usuario({
				id: '6a0134bf23bedb5191bdd418',
				nombreUsuario: 'a',
				password: '1234'
			});

			const user2 = new Usuario({
				id: '6a0134bf23bedb5191bdd419',
				nombreUsuario: 'a',
				password: '1234'
			});

			const paciente = new Paciente({
				id: '6a0134bf23bedb5191bdd418',
				usuario: user,
				dni: 'dijsoe',
				nombre: 'Juan',
				obraSocial: Object.create(ObraSocial.prototype),
				plan: Object.create(Plan.prototype)
			});

			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			const mockTurnoRepository = {
				getTurno: jest.fn(),
				guardarTurno: jest.fn()
			};

			const mockUserRepository = {
				getUser: jest.fn()
			};

			const mockNotificacionRepository = {
				save: jest.fn()
			};

			turno.paciente = paciente;
			turno.medico.usuario = user2;

			mockTurnoRepository.getTurno.mockResolvedValue(turno);
			mockTurnoRepository.guardarTurno.mockResolvedValue(null);
			mockUserRepository.getUser.mockResolvedValue(paciente.usuario);

			const service = new TurnoService({
				turnoRepository: mockTurnoRepository,
				usuarioRepository: mockUserRepository,
				notificacionRepository: mockNotificacionRepository
			});

			await service.crearCambioFecha(paciente.id, turno.id, {
				fechaPropuesta: '2026-05-25T14:30:00.000Z',
				usuario: user.id
			}, { rol: 'PACIENTE', id: user.id });

			turno.medico.id = '6a0134bf23bedb5191bdd419';

			const result = await service.modificarCambioFecha(
				'6a0134bf23bedb5191bdd419',
				turno.id,
				turno.propuestasFecha[0]._id,
				{
					aceptado: true
				},
				{ rol: 'MEDICO', id: user2.id }
			);

			expect(result.success).toBe(true);
			expect(turno.propuestasFecha[0].aceptado).toBe(true);
			expect(turno.propuestasFecha[0].pendiente).toBe(false);
		});

		test('Debería retornar SUCCESS si la propuesta se rechazó con éxito', async () =>
		{
			const user = new Usuario({
				id: '6a0134bf23bedb5191bdd418',
				nombreUsuario: 'a',
				password: '1234'
			});

			const user2 = new Usuario({
				id: '6a0134bf23bedb5191bdd419',
				nombreUsuario: 'a',
				password: '1234'
			});

			const paciente = new Paciente({
				id: '6a0134bf23bedb5191bdd418',
				usuario: user,
				dni: 'dijsoe',
				nombre: 'Juan',
				obraSocial: Object.create(ObraSocial.prototype),
				plan: Object.create(Plan.prototype)
			});

			const turno = new Turno({
				medico: Object.create(Medico.prototype),
				fechaHora: new Date(),
				sede: 'mock'
			});

			turno.medico.id = '6a0134bf23bedb5191bdd419';

			const mockTurnoRepository = {
				getTurno: jest.fn(),
				guardarTurno: jest.fn()
			};

			const mockUserRepository = {
				getUser: jest.fn()
			};

			const mockNotificacionRepository = {
				save: jest.fn()
			};

			turno.paciente = paciente;
			turno.medico.usuario = user2;

			mockTurnoRepository.getTurno.mockResolvedValue(turno);
			mockTurnoRepository.guardarTurno.mockResolvedValue(null);
			mockUserRepository.getUser.mockResolvedValue(paciente.usuario);

			const service = new TurnoService({
				turnoRepository: mockTurnoRepository,
				usuarioRepository: mockUserRepository,
				notificacionRepository: mockNotificacionRepository
			});

			await service.crearCambioFecha(paciente.id, turno.id, {
				fechaPropuesta: '2026-05-25T14:30:00.000Z',
				usuario: user.id
			}, { rol: 'PACIENTE', id: user.id });

			const result = await service.modificarCambioFecha(
				'6a0134bf23bedb5191bdd419',
				turno.id,
				turno.propuestasFecha[0]._id,
				{
					aceptado: false
				},
				{ rol: 'MEDICO', id: user2.id }
			);

			expect(result.success).toBe(true);
			expect(turno.propuestasFecha[0].aceptado).toBe(false);
			expect(turno.propuestasFecha[0].pendiente).toBe(false);
		});
	});
});
