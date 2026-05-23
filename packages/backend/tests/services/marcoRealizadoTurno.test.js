import { describe, expect, jest, test } from '@jest/globals';
import { ObraSocial } from '../../models/coberturas/ObraSocial.js';
import { Plan } from '../../models/coberturas/Plan.js';
import { Especialidad } from '../../models/prestaciones/Especialidad.js';
import { EstadoTurno } from '../../models/turnos/EstadoTurno.js';
import { Turno } from '../../models/turnos/Turno.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { Paciente } from '../../models/usuarios/Paciente.js';
import { Usuario } from '../../models/usuarios/Usuario.js';
import { TurnoService } from '../../services/TurnoService.js';

describe('Marcar turno como realizado - Service', () =>
{
	describe('El medico quiere marcar un turno como realizado', () =>
	{
		test('Debería retornar NOT_FOUND si el turno no existe', async () =>
		{
			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(null);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const result = await service.marcarRealizadoTurno('507f1f77bcf86cd799439011', '507f1f77bcf86cd799439012', null);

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

			const result = await service.marcarRealizadoTurno('507f1f77bcf86cd799439012', turno.id, null);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id ${turno.id} no fue encontrado.`);
		});

		test('Debería retornar NOT_FOUND si el medico no tiene asignado ese turno', async () =>
		{
			const userPaciente = new Usuario({
				id: '6a0134bf23bedb5191bdd418',
				nombreUsuario: 'a',
				password: '1234'
			});

			const userMedico = new Usuario({
				id: '6a0134bf23bedb5191bdd417',
				nombreUsuario: 'a',
				password: '1234'
			});

			const paciente = new Paciente({
				id: '6a0134bf23bedb5191bdd418',
				usuario: userPaciente,
				dni: 'dijsoe',
				nombre: 'Juan',
				obraSocial: Object.create(ObraSocial.prototype),
				plan: Object.create(Plan.prototype)
			});

			const medico = new Medico({
				usuario: userMedico,
				matricula: 'EKR-321',
				nombre: 'Tamariz Carrizo'
			});

			const turno = new Turno({
				medico: medico,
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

			const result = await service.marcarRealizadoTurno(paciente.id, turno.id, '6a0134bf23zedb5191bdd417');

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id ${turno.id} no fue encontrado.`);
		});

		test('Debería retornar SUCCESS si la el turno fue marcado con éxito', async () =>
		{
			const userPaciente = new Usuario({
				id: '6a0134bf23bedb5191bdd418',
				nombreUsuario: 'a',
				password: '1234'
			});

			const userMedico = new Usuario({
				id: '6a0134bf23bedb5191bdd417',
				nombreUsuario: 'a',
				password: '1234'
			});

			const paciente = new Paciente({
				id: '6a0134bf23bedb5191bdd418',
				usuario: userPaciente,
				dni: 'dijsoe',
				nombre: 'Juan',
				obraSocial: Object.create(ObraSocial.prototype),
				plan: Object.create(Plan.prototype)
			});

			const medico = new Medico({
				usuario: userMedico,
				matricula: 'EKR-321',
				nombre: 'Tamariz Carrizo'
			});

			medico.id = '6a0134bf23bfdb5191bdd417';

			const turno = new Turno({
				medico: medico,
				fechaHora: new Date(),
				sede: 'mock'
			});

			const mockTurnoRepository = {
				getTurno: jest.fn(),
				guardarTurno: jest.fn()
			};

			const mockNotificacionRepository = {
				save: jest.fn()
			};

			turno.paciente = paciente;

			mockTurnoRepository.getTurno.mockResolvedValue(turno);
			mockTurnoRepository.guardarTurno.mockResolvedValue(turno);

			const service = new TurnoService({
				turnoRepository: mockTurnoRepository,
				notificacionRepository: mockNotificacionRepository
			});

			const result = await service.marcarRealizadoTurno(paciente.id, turno.id, medico.id);

			expect(result.success).toBe(true);
			expect(result.data.estado).toBe(EstadoTurno.REALIZADO);
			expect(result.data.historialEstados).toHaveLength(2);
		});
	});
});
