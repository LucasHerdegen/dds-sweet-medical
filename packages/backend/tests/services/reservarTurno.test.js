import { describe, expect, jest, test } from '@jest/globals';
import { ObraSocial } from '../../models/coberturas/ObraSocial.js';
import { Plan } from '../../models/coberturas/Plan.js';
import { Especialidad } from '../../models/prestaciones/Especialidad.js';
import { EstadoTurno } from '../../models/turnos/EstadoTurno.js';
import { Turno } from '../../models/turnos/Turno.js';
import { Medico } from '../../models/usuarios/Medico.js';
import { Paciente } from '../../models/usuarios/Paciente.js';
import { Usuario } from '../../models/usuarios/Usuario.js';
import { PacienteRepository } from '../../repositories/PacienteRepository.js';
import { TurnoService } from '../../services/TurnoService.js';

const idValido = '6a0134bf23bedb5191bdd419';
describe('El paciente quiere reservar un turno', () =>
{
	test('Deberia retornar NOT_FOUND como razon si el turno no se encuentra', async () =>
	{
		const mockTurnoRepository = {
			getTurno: jest.fn().mockResolvedValue(null)
		};

		const turnoServices = new TurnoService({ turnoRepository: mockTurnoRepository });

		const resultado = await turnoServices.reservarElTurno(idValido, idValido);

		expect(resultado.reason).toBe('NOT_FOUND');
	});

	test('Deberia retornar NOT_FOUND como razon si el paciente no se encuentra', async () =>
	{
		const mockPacienteRepository = {
			getById: jest.fn()
		};

		const mockTurnoRepository = {
			getTurno: jest.fn()
		};

		mockTurnoRepository.getTurno.mockResolvedValue(idValido);
		mockPacienteRepository.getById.mockResolvedValue(null);
		const turnoServices = new TurnoService({
			turnoRepository: mockTurnoRepository,
			pacienteRepository: mockPacienteRepository
		});

		const resultado = await turnoServices.reservarElTurno(idValido, idValido);

		expect(resultado.reason).toBe('NOT_FOUND');
	});

	test('Deberia retornar CONFLICT si el turno que quiere reservar ya fue reservado', async () =>
	{
		const turno = new Turno({
			medico: Object.create(Medico.prototype),
			paciente: Object.create(Paciente.prototype),
			fechaHora: new Date(),
			sede: 'mock',
			servicio: Object.create(Especialidad.prototype)
		});

		const mockPacienteRepository = {
			getById: jest.fn().mockResolvedValue(idValido)
		};

		const mockTurnoRepository = {
			getTurno: jest.fn().mockResolvedValue(turno)
		};

		turno.estado = EstadoTurno.RESERVADO;

		const turnoServices = new TurnoService({
			turnoRepository: mockTurnoRepository,
			pacienteRepository: mockPacienteRepository
		});

		const resultado = await turnoServices.reservarElTurno(idValido, idValido);

		expect(resultado.reason).toBe('CONFLICT');
	});

	test('Deberia retornar SUCCESS si el turno fue reservado exitosamente por el paciente', async () =>
	{
		const turno = new Turno({
			medico: Object.create(Medico.prototype),
			paciente: Object.create(Paciente.prototype),
			fechaHora: new Date(),
			sede: 'mock',
			servicio: Object.create(Especialidad.prototype)
		});

		turno.paciente = { nombreUsuario: 'Juan Perez', id: 'paciente123', usuario: { nombreUsuario: 'Juan Perez' } };
		turno.medico.nombreUsuario = 'Dr. Garcia';

		const mockPaciente = {
			id: idValido,
			usuario: { nombreUsuario: 'Juan Perez' },
			plan: {
				calcularCostoFinal: jest.fn().mockReturnValue(100),
				obtenerCobertura: jest.fn().mockReturnValue(100)
			}
		};
		const mockPacienteRepository = {
			getById: jest.fn().mockResolvedValue(mockPaciente)
		};

		const mockNotificacionRepository = {
			save: jest.fn().mockResolvedValue({})
		};

		const mockTurnoRepository = {
			getTurno: jest.fn().mockResolvedValue(turno),
			guardarTurno: jest.fn().mockResolvedValue({ ...turno, id: idValido }),
			obtenerPorPaciente: jest.fn().mockResolvedValue([])
		};

		const turnoServices = new TurnoService({
			turnoRepository: mockTurnoRepository,
			pacienteRepository: mockPacienteRepository,
			notificacionRepository: mockNotificacionRepository
		});

		const resultado = await turnoServices.reservarElTurno(idValido, idValido);

		expect(resultado.success).toBe(true);
		expect(mockTurnoRepository.guardarTurno).toHaveBeenCalledTimes(1);
	});
});

describe('El paciente quiere cancelar un turno', () =>
{
	test('Deberia retornar CONFLICT si el turno a cancelar ya fue cancelado', async () =>
	{
		const mockTurnoRepository = {
			getTurno: jest.fn()
		};

		const mockPacienteRepository = {
			getById: jest.fn()
		};

		const turno = {
			id: '6a0134bf23bedb5191bdd419',
			medico: { nombreUsuario: 'Dr. Garcia' },
			paciente: { nombreUsuario: 'Juan Perez', id: '6a0134bf23bedb5191bdd418' },
			fechaHora: new Date(),
			sede: { nombre: 'Sede Centro' },
			servicio: { nombre: 'Cardiologia' },
			estado: EstadoTurno.CANCELADO,
			historialEstados: []
		};

		const paciente = {
			id: '6a0134bf23bedb5191bdd418',
			usuario: { nombreUsuario: 'Juan Perez' }
		};

		mockTurnoRepository.getTurno.mockResolvedValue(turno);
		mockPacienteRepository.getById.mockResolvedValue(paciente);

		const turnoServices = new TurnoService({
			turnoRepository: mockTurnoRepository,
			pacienteRepository: mockPacienteRepository
		});

		const resultado = await turnoServices.cancelarElTurno(turno.id, turno.paciente.id, 'NO PUEDO, TENGO FULBO');

		expect(resultado.reason).toBe('CONFLICT');
	});
	test('Deberia retornar CONFLICT si el turno a cancelar fue sobre la hora', async () =>
	{
		const mockTurnoRepository = {
			getTurno: jest.fn()
		};

		const mockPacienteRepository = {
			getById: jest.fn()
		};

		const mockNotificacionRepository = {
			save: jest.fn().mockResolvedValue({})
		};

		const turno = {
			id: '6a0134bf23bedb5191bdd419',
			medico: { nombreUsuario: 'Dr. Garcia' },
			paciente: { nombreUsuario: 'Juan Perez', id: '6a0134bf23bedb5191bdd418' },
			fechaHora: new Date(),
			sede: { nombre: 'Sede Centro' },
			servicio: { nombre: 'Cardiologia' },
			estado: EstadoTurno.DISPONIBLE,
			historialEstados: [],
			verificarCondicionParaCancelar: jest.fn().mockReturnValue(true),
			actualizarEstado: jest.fn()
		};

		const paciente = {
			id: '6a0134bf23bedb5191bdd418',
			usuario: { nombreUsuario: 'Juan Perez' }
		};

		mockTurnoRepository.getTurno.mockResolvedValue(turno);
		mockPacienteRepository.getById.mockResolvedValue(paciente);

		const turnoServices = new TurnoService({
			turnoRepository: mockTurnoRepository,
			pacienteRepository: mockPacienteRepository,
			notificacionRepository: mockNotificacionRepository
		});

		const resultado = await turnoServices.cancelarElTurno(turno.id, turno.paciente.id, 'NO PUEDO, TENGO FULBO');

		expect(resultado.reason).toBe('LATE_CANCELLATION');
	});

	test('Deberia retornar SUCCESS si el paciente pudo cancelar de manera exitosa el tuurno', async () =>
	{
		const mockTurnoRepository = {
			getTurno: jest.fn(),
			guardarTurno: jest.fn()
		};

		const mockPacienteRepository = {
			getById: jest.fn()
		};

		const mockNotificacionRepository = {
			save: jest.fn().mockResolvedValue({})
		};

		const turno = {
			id: '6a0134bf23bedb5191bdd419',
			medico: { nombreUsuario: 'Dr. Garcia' },
			paciente: { nombreUsuario: 'Juan Perez', id: '6a0134bf23bedb5191bdd418' },
			fechaHora: new Date(Date.now() + 24 * 60 * 60 * 1000),
			sede: { nombre: 'Sede Centro' },
			servicio: { nombre: 'Cardiologia' },
			estado: EstadoTurno.DISPONIBLE,
			historialEstados: [],
			verificarCondicionParaCancelar: jest.fn().mockReturnValue(false),
			actualizarEstado: jest.fn()
		};

		const paciente = {
			id: '6a0134bf23bedb5191bdd418',
			usuario: { nombreUsuario: 'Juan Perez' }
		};

		mockTurnoRepository.getTurno.mockResolvedValue(turno);
		mockTurnoRepository.guardarTurno.mockResolvedValue({ ...turno, id: idValido });
		mockPacienteRepository.getById.mockResolvedValue(paciente);

		const turnoServices = new TurnoService({
			turnoRepository: mockTurnoRepository,
			pacienteRepository: mockPacienteRepository,
			notificacionRepository: mockNotificacionRepository
		});

		const resultado = await turnoServices.cancelarElTurno(turno.id, turno.paciente.id, 'NO PUEDO, TENGO FULBO');

		expect(resultado.success).toBe(true);
	});
});

describe('EL paciente quiere consultar por el historial de un turno', () =>
{
	test('Deberia retornar retornar el historial de estados si el turno existe', async () =>
	{
		const turno = new Turno({
			medico: Object.create(Medico.prototype),
			paciente: Object.create(Paciente.prototype),
			fechaHora: new Date(),
			sede: 'mock',
			servicio: Object.create(Especialidad.prototype)
		});

		const paciente = new Paciente({
			id: '6a0134bf23bedb5191bdd418',
			usuario: Object.create(Usuario.prototype),
			dni: 'dijsoe',
			nombre: 'Juan',
			obraSocial: Object.create(ObraSocial.prototype),
			plan: Object.create(Plan.prototype)
		});

		paciente.plan.obtenerCobertura = jest.fn().mockReturnValue(100);

		turno.actualizarEstado(EstadoTurno.RESERVADO, idValido, 'Reserva de prueba');

		const mockTurnoRepository = {
			getTurno: jest.fn().mockResolvedValue(turno)
		};

		const mockPacienteRepository = {
			getById: jest.fn().mockResolvedValue(paciente)
		};

		const turnoServices = new TurnoService({
			turnoRepository: mockTurnoRepository,
			pacienteRepository: mockPacienteRepository
		});

		const resultado = await turnoServices.consultarElTurno(turno.paciente, turno.id);

		expect(resultado.success).toBe(true);
		expect(resultado.data.historialEstados).toHaveLength(2);
		expect(resultado.data.historialEstados[0].estado).toBe(EstadoTurno.DISPONIBLE);
		expect(resultado.data.historialEstados[1].estado).toBe(EstadoTurno.RESERVADO);
	});
});
