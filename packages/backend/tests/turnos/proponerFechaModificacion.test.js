import { describe, expect, jest, test } from '@jest/globals';
import { ObraSocial } from '../../models/coberturas/ObraSocial.js';
import { Plan } from '../../models/coberturas/Plan.js';
import { Especialidad } from '../../models/prestaciones/Especialidad.js';
import { Turno } from '../../models/turnos/Turno.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { Paciente } from '../../models/usuarios/Paciente.js';
import { Usuario } from '../../models/usuarios/Usuario.js';
import { TurnoService } from '../../services/TurnoService.js';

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

console.log(paciente);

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
			const mockTurnoRepository = {
				getTurno: jest.fn()
			};

			mockTurnoRepository.getTurno.mockResolvedValue(turno);

			const service = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: null });

			const result = await service.crearCambioFecha('507f1f77bcf86cd799439012', turno.id, null);

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El turno con id ${turno.id} no fue encontrado.`);
		});

		test('Debería retornar NOT_FOUND si el paciente no fue encontrado', async () =>
		{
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

			const result = await service.crearCambioFecha(paciente.id, turno.id, {
				fechaPropuesta: '2026-05-25T14:30:00.000Z',
				usuario: user.id
			});

			expect(result.reason).toBe('NOT_FOUND');
			expect(result.message).toBe(`El usuario con id ${user.id} no fue encontrado.`);
		});

		test('Debería retornar SUCCESS si la propuesta se agregó con éxito', async () =>
		{
			const mockTurnoRepository = {
				getTurno: jest.fn(),
				guardarTurno: jest.fn()
			};

			const mockUserRepository = {
				getUser: jest.fn()
			};

			turno.paciente = paciente;

			mockTurnoRepository.getTurno.mockResolvedValue(turno);
			mockTurnoRepository.guardarTurno.mockResolvedValue(null);
			mockUserRepository.getUser.mockResolvedValue(paciente.usuario);

			const service = new TurnoService({
				turnoRepository: mockTurnoRepository,
				usuarioRepository: mockUserRepository
			});

			const result = await service.crearCambioFecha(paciente.id, turno.id, {
				fechaPropuesta: '2026-05-25T14:30:00.000Z',
				usuario: user.id
			});

			expect(result.success).toBe(true);
		});
	});
});
