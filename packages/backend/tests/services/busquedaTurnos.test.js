import { describe, expect, jest, test } from '@jest/globals';
import { Paciente } from '../../models/usuarios/Paciente.js';
import { TurnoService } from '../../services/TurnoService.js';

const idValido = '691372d32d79f11a9732809f';

describe('Busqueda de turnos por criterio ', () =>
{
	test('BAD_REQUEST en paginacion el numero de pagina debe ser mayor a 0', async () =>
	{
		const turnoService = new TurnoService();

		const resultado = turnoService.obtenerPorCriterio({
			numeroDePagina: -1,
			cantidadPorPagina: 10,
			criterios: { medico: 'mock' }
		});

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
	test('BAD_REQUEST en paginacion la cantidad de turnos por pagina debe ser mayor a 0', async () =>
	{
		const turnoService = new TurnoService();

		const resultado = turnoService.obtenerPorCriterio({
			numeroDePagina: 1,
			cantidadPorPagina: -1,
			criterios: { medico: 'mock' }
		});

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
	test('NOT_FOUND si no se encuentran turnos', async () =>
	{
		const mockTurnoRepository = {
			obtenerPorCriterio: jest.fn()
		};
		const turnoService = new TurnoService({ turnoRepository: mockTurnoRepository });

		mockTurnoRepository.obtenerPorCriterio.mockReturnValue({ turnos: [], totalTurnos: 0 });
		const resultado = turnoService.obtenerPorCriterio({
			numeroDePagina: 1,
			cantidadPorPagina: 10,
			criterios: { medico: idValido }
		});

		await expect(resultado).rejects.toMatchObject({ status: 404 });
	});
	test('al encontrar turnos debe devolverlos', async () =>
	{
		const mockTurnoRepository = {
			obtenerPorCriterio: jest.fn()
		};
		const mockPacienteRepository = {
			getById: jest.fn().mockResolvedValue({
				plan: {
					obtenerCobertura: jest.fn().mockReturnValue(100),
					calcularCostoFinal: jest.fn().mockReturnValue(100)
				}
			})
		};
		const turnoService = new TurnoService({ turnoRepository: mockTurnoRepository, pacienteRepository: mockPacienteRepository });

		mockTurnoRepository.obtenerPorCriterio.mockReturnValue({ turnos: [{ costoBase: 1000 }], totalTurnos: 10 });
		const resultado = await turnoService.obtenerPorCriterio({
			numeroDePagina: 1,
			cantidadPorPagina: 10,
			criterios: { medico: idValido }
		});

		expect(resultado.totalTurnos).toBe(10);
	});
});

describe('Creacion de turnos ', () =>
{
	test('BAD_REQUEST al no especificar medico', async () =>
	{
		const turnoService = new TurnoService();
		const turnoInvalido = {
			medico: undefined,
			paciente: idValido,
			sede: idValido,
			practica: idValido,
			especialidad: idValido,
			fechaHora: new Date()
		};

		const resultado = turnoService.crearTurno(turnoInvalido);

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
	test('BAD_REQUEST al no especificar paciente', async () =>
	{
		const turnoService = new TurnoService();
		const turnoInvalido = {
			medico: idValido,
			paciente: undefined,
			sede: idValido,
			practica: idValido,
			especialidad: idValido,
			fechaHora: new Date()
		};

		const resultado = turnoService.crearTurno(turnoInvalido);

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
	test('BAD_REQUEST al no especificar sede', async () =>
	{
		const turnoService = new TurnoService();
		const turnoInvalido = {
			medico: idValido,
			paciente: idValido,
			sede: undefined,
			practica: idValido,
			especialidad: idValido,
			fechaHora: new Date()
		};

		const resultado = turnoService.crearTurno(turnoInvalido);

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
	test('BAD_REQUEST al no especificar practica', async () =>
	{
		const turnoService = new TurnoService();
		const turnoInvalido = {
			medico: idValido,
			paciente: idValido,
			sede: idValido,
			practica: undefined,
			especialidad: undefined,
			fechaHora: new Date()
		};

		const resultado = turnoService.crearTurno(turnoInvalido);

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
	test('BAD_REQUEST al no especificar especialidad', async () =>
	{
		const turnoService = new TurnoService();
		const turnoInvalido = {
			medico: idValido,
			paciente: idValido,
			sede: idValido,
			practica: undefined,
			especialidad: undefined,
			fechaHora: new Date()
		};

		const resultado = turnoService.crearTurno(turnoInvalido);

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
});
describe('busqueda de turnos por fechas', () =>
{
	test('BAD_REQUEST si la fecha de inicio es mayor a la fecha de fin', async () =>
	{
		const turnoService = new TurnoService();
		const resultado = turnoService.obtenerPorRangoDeFechas(1, 10, new Date(Date.now() + 100000), new Date(Date.now()));

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
	test('BAD_REQUEST si una de las fechas no es valida', async () =>
	{
		const turnoService = new TurnoService();
		const resultado = turnoService.obtenerPorRangoDeFechas(1, 10, new Date(), '2026-05-11');

		await expect(resultado).rejects.toMatchObject({ status: 400 });
	});
});

describe('getTurnosPaciente', () =>
{
	const idValido = '507f1f77bcf86cd799439011';

	test('getTurnosPaciente should return NOT_FOUND as reason if paciente does not exist', async () =>
	{
		const mockPacienteRepository = {
			getById: jest.fn()
		};

		mockPacienteRepository.getById.mockResolvedValue(null);
		const service = new TurnoService({ pacienteRepository: mockPacienteRepository });

		const result = await service.getTurnosPaciente(idValido);

		expect(result.reason).toBe('NOT_FOUND');
	});

	test('getTurnosPaciente should return success if paciente exists', async () =>
	{
		const mockPacienteRepository = {
			getById: jest.fn()
		};

		const mockTurnoRepository = {
			obtenerPorPaciente: jest.fn()
		};

		mockPacienteRepository.getById.mockResolvedValue({ id: idValido });
		mockTurnoRepository.obtenerPorPaciente.mockResolvedValue([]);
		const service = new TurnoService({
			pacienteRepository: mockPacienteRepository,
			turnoRepository: mockTurnoRepository
		});

		const result = await service.getTurnosPaciente(idValido);

		expect(result.success).toBe(true);
	});
});
